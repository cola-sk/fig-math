import { randomInt } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import { Pool } from "pg";

export const DEFAULT_TRIAL_DAYS = 3;
export const MAX_TRIAL_DAYS = 3650;
export const DAY_MS = 24 * 60 * 60 * 1000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const defaultDbPath = path.join(projectRoot, "data", "auth.db");

export const CREATE_USER_USAGE = [
  "用法: pnpm user:add -- <用户名> [--days <天数> | --permanent] [--sqlite]",
  "",
  "选项:",
  `  --days <天数>, --trial <天数>  指定试用期天数（默认 ${DEFAULT_TRIAL_DAYS} 天，最大 ${MAX_TRIAL_DAYS} 天）`,
  "  --permanent, --forever         创建永久有效账号",
  "  --sqlite                       强制写入本地 SQLite（即使配置了 DATABASE_URL）",
  "  -h, --help                     显示帮助信息",
  "",
  "示例:",
  "  pnpm user:add -- alice                  # 默认 3 天试用期",
  "  pnpm user:add -- alice --days 7         # 7 天试用期",
  "  pnpm user:add -- alice --permanent      # 永久账号",
].join("\n");

function parseTrialDaysValue(rawValue) {
  const normalized = rawValue.trim().toLowerCase();
  if (normalized === "permanent" || normalized === "forever") {
    return null;
  }
  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed) || parsed <= 0 || parsed > MAX_TRIAL_DAYS) {
    throw new Error(
      `试用期天数需为 1–${MAX_TRIAL_DAYS} 之间的正数（收到: ${rawValue}）。`,
    );
  }
  return parsed;
}

export function parseCreateUserArgs(rawArgs) {
  const args = rawArgs[0] === "--" ? rawArgs.slice(1) : [...rawArgs];
  let username = "";
  let trialDays = DEFAULT_TRIAL_DAYS;
  let sawPermanent = false;
  let sawDays = false;
  let forceSqlite = false;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];

    if (arg === "-h" || arg === "--help") {
      return { help: true };
    }

    if (arg === "--permanent" || arg === "--forever") {
      if (sawDays) {
        throw new Error("--permanent 不能与 --days / --trial 同时使用。");
      }
      sawPermanent = true;
      trialDays = null;
      continue;
    }

    if (arg === "--sqlite") {
      forceSqlite = true;
      continue;
    }

    if (arg === "--days" || arg === "--trial") {
      const nextValue = args[i + 1];
      if (!nextValue || nextValue.startsWith("-")) {
        throw new Error(`${arg} 后需要提供天数，例如 ${arg} 7。`);
      }
      i += 1;
      const parsed = parseTrialDaysValue(nextValue);
      if (parsed === null) {
        if (sawDays) {
          throw new Error("不能重复同时指定试用期天数与永久有效。");
        }
        sawPermanent = true;
        trialDays = null;
      } else {
        if (sawPermanent) {
          throw new Error("--permanent 不能与 --days / --trial 同时使用。");
        }
        sawDays = true;
        trialDays = parsed;
      }
      continue;
    }

    if (arg.startsWith("--days=") || arg.startsWith("--trial=")) {
      const [, rawValue = ""] = arg.split("=", 2);
      const parsed = parseTrialDaysValue(rawValue);
      if (parsed === null) {
        if (sawDays) {
          throw new Error("不能重复同时指定试用期天数与永久有效。");
        }
        sawPermanent = true;
        trialDays = null;
      } else {
        if (sawPermanent) {
          throw new Error("--permanent 不能与 --days / --trial 同时使用。");
        }
        sawDays = true;
        trialDays = parsed;
      }
      continue;
    }

    if (arg.startsWith("-")) {
      throw new Error(`未知参数: ${arg}`);
    }

    if (username) {
      throw new Error(`仅支持一次创建一个用户名，多余参数: ${arg}`);
    }
    username = arg.trim();
  }

  if (
    !username ||
    username.length < 3 ||
    username.length > 64 ||
    /\s/.test(username)
  ) {
    throw new Error("用户名需 3–64 个字符，且不能包含空白字符。");
  }

  return {
    help: false,
    username,
    trialDays,
    forceSqlite,
  };
}

export function computeExpiresAtMs(trialDays, nowMs = Date.now()) {
  if (trialDays === null || trialDays === undefined) {
    return null;
  }
  return nowMs + Math.round(trialDays * DAY_MS);
}

function generatePassword() {
  const passwordCharset =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  return Array.from({ length: 8 }, () =>
    passwordCharset[randomInt(0, passwordCharset.length)],
  ).join("");
}

export async function createUser({
  username,
  trialDays = DEFAULT_TRIAL_DAYS,
  forceSqlite = false,
  dbPath = process.env.FIGMATH_DB_PATH ?? defaultDbPath,
  databaseUrl = process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    "",
  nowMs = Date.now(),
}) {
  const password = generatePassword();
  const passwordHash = await bcrypt.hash(password, 12);
  const expiresAtMs = computeExpiresAtMs(trialDays, nowMs);
  const expiresAtIso =
    expiresAtMs === null ? null : new Date(expiresAtMs).toISOString();

  if (!forceSqlite && databaseUrl) {
    const pool = new Pool({
      connectionString: databaseUrl,
      max: 1,
      connectionTimeoutMillis: 10_000,
    });

    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id BIGSERIAL PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          expires_at TIMESTAMPTZ NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );

        ALTER TABLE users ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ NULL;
      `);

      const existingUser = await pool.query(
        "SELECT id FROM users WHERE username = $1 LIMIT 1",
        [username],
      );
      if ((existingUser.rowCount ?? existingUser.rows.length) > 0) {
        throw new Error(`用户已存在: ${username}`);
      }

      await pool.query(
        `
        INSERT INTO users (username, password_hash, expires_at)
        VALUES ($1, $2, $3)
      `,
        [
          username,
          passwordHash,
          expiresAtMs === null ? null : new Date(expiresAtMs),
        ],
      );

      return {
        username,
        password,
        trialDays,
        expiresAt: expiresAtIso,
        storage: "postgres",
      };
    } finally {
      await pool.end();
    }
  }

  mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new Database(dbPath);

  try {
    db.pragma("journal_mode = WAL");
    db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        expires_at INTEGER,
        created_at INTEGER NOT NULL
      );
    `);

    const userColumns = db.prepare("PRAGMA table_info(users)").all();
    if (!userColumns.some((col) => col.name === "expires_at")) {
      db.exec("ALTER TABLE users ADD COLUMN expires_at INTEGER;");
    }

    const existingUser = db
      .prepare("SELECT id FROM users WHERE username = ?")
      .get(username);
    if (existingUser) {
      throw new Error(`用户已存在: ${username}`);
    }

    db.prepare(
      `
      INSERT INTO users (username, password_hash, expires_at, created_at)
      VALUES (?, ?, ?, ?)
    `,
    ).run(username, passwordHash, expiresAtMs, nowMs);

    return {
      username,
      password,
      trialDays,
      expiresAt: expiresAtIso,
      storage: "sqlite",
    };
  } finally {
    db.close();
  }
}

async function main() {
  let parsed;
  try {
    parsed = parseCreateUserArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error("");
    console.error(CREATE_USER_USAGE);
    process.exit(1);
  }

  if (parsed.help) {
    console.log(CREATE_USER_USAGE);
    return;
  }

  try {
    const result = await createUser(parsed);
    const validityLabel =
      result.trialDays === null
        ? "永久有效"
        : `试用 ${result.trialDays} 天（到期时间: ${result.expiresAt}）`;
    const storageLabel =
      result.storage === "postgres" ? "PostgreSQL (DATABASE_URL)" : "SQLite";

    console.log(`已创建用户: ${result.username}`);
    console.log(`初始密码: ${result.password}`);
    console.log(`有效期: ${validityLabel}`);
    console.log(`存储位置: ${storageLabel}`);
    console.log("请立即保存；数据库中只保存 bcrypt 哈希，无法找回原文密码。");
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

const isMain =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  await main();
}
