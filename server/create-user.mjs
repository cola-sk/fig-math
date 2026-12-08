import { randomInt } from "node:crypto";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import { Pool } from "pg";

export const DEFAULT_TRIAL_DAYS = 3;
export const MAX_TRIAL_DAYS = 3650;
export const DAY_MS = 24 * 60 * 60 * 1000;

const POSTGRES_URL_KEYS = [
  "DATABASE_URL",
  "POSTGRES_URL",
  "DATABASE_URL_UNPOOLED",
  "POSTGRES_URL_NON_POOLING",
];

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const defaultDbPath = path.join(projectRoot, "data", "auth.db");

export const CREATE_USER_USAGE = [
  "用法: pnpm user:add -- <用户名> [--days <天数> | --permanent] [--database-url <URL>] [--sqlite]",
  "",
  "默认写入 Vercel 线上 Neon PostgreSQL（自动从环境变量、.env.local 或 server/.env 读取 DATABASE_URL）。",
  "仅当显式传入 --sqlite 时才写入本地 data/auth.db。",
  "",
  "选项:",
  `  --days <天数>, --trial <天数>  指定试用期天数（默认 ${DEFAULT_TRIAL_DAYS} 天，最大 ${MAX_TRIAL_DAYS} 天）`,
  "  --permanent, --forever         创建永久有效账号",
  "  --database-url <URL>           显式指定线上 PostgreSQL 连接串",
  "  --sqlite                       显式写入本地 SQLite（data/auth.db）",
  "  -h, --help                     显示帮助信息",
  "",
  "示例:",
  "  pnpm user:add -- alice                  # 写入线上库，默认 3 天试用期",
  "  pnpm user:add -- alice --days 7         # 写入线上库，7 天试用期",
  "  pnpm user:add -- alice --permanent      # 写入线上库，永久账号",
  "  pnpm user:add -- alice --sqlite         # 写入本地 SQLite",
].join("\n");

export function isValidPostgresUrl(value) {
  return /^postgres(ql)?:\/\//i.test(String(value ?? "").trim());
}

function stripMatchingQuotes(value) {
  const trimmed = value.trim();
  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function parseEnvFile(filePath) {
  if (!existsSync(filePath)) return {};

  const parsed = {};
  const content = readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const normalized = line.startsWith("export ")
      ? line.slice("export ".length).trim()
      : line;
    const eqIndex = normalized.indexOf("=");
    if (eqIndex <= 0) continue;

    const key = normalized.slice(0, eqIndex).trim();
    const rawValue = normalized.slice(eqIndex + 1);
    parsed[key] = stripMatchingQuotes(rawValue);
  }
  return parsed;
}

export function resolvePostgresUrl({
  env = process.env,
  cwd = projectRoot,
  explicitUrl = "",
} = {}) {
  const redactedSources = [];
  const candidates = [];

  if (explicitUrl) {
    candidates.push({ source: "--database-url", value: explicitUrl });
  }

  for (const key of POSTGRES_URL_KEYS) {
    if (env[key]) {
      candidates.push({ source: `环境变量 ${key}`, value: env[key] });
    }
  }

  const envFiles = [
    { label: ".env.local", filePath: path.join(cwd, ".env.local") },
    { label: "server/.env", filePath: path.join(cwd, "server", ".env") },
    { label: ".env.vercel", filePath: path.join(cwd, ".env.vercel") },
    { label: ".env", filePath: path.join(cwd, ".env") },
  ];

  for (const envFile of envFiles) {
    const values = parseEnvFile(envFile.filePath);
    for (const key of POSTGRES_URL_KEYS) {
      if (values[key]) {
        candidates.push({
          source: `${envFile.label} (${key})`,
          value: values[key],
        });
      }
    }
  }

  for (const candidate of candidates) {
    const trimmed = stripMatchingQuotes(candidate.value);
    if (!trimmed) continue;
    if (trimmed === "[SENSITIVE]") {
      redactedSources.push(candidate.source);
      continue;
    }
    if (isValidPostgresUrl(trimmed)) {
      return {
        url: trimmed,
        source: candidate.source,
        redactedSources,
      };
    }
  }

  return {
    url: "",
    source: null,
    redactedSources,
  };
}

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
  let databaseUrl = "";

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

    if (arg === "--database-url") {
      const nextValue = args[i + 1];
      if (!nextValue || nextValue.startsWith("-")) {
        throw new Error("--database-url 后需要提供 PostgreSQL 连接串。");
      }
      i += 1;
      databaseUrl = nextValue.trim();
      continue;
    }

    if (arg.startsWith("--database-url=")) {
      const [, rawValue = ""] = arg.split("=", 2);
      databaseUrl = rawValue.trim();
      if (!databaseUrl) {
        throw new Error("--database-url= 后需要提供 PostgreSQL 连接串。");
      }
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
    databaseUrl,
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
  databaseUrl = "",
  env = process.env,
  cwd = projectRoot,
  nowMs = Date.now(),
  createPool,
}) {
  const password = generatePassword();
  const passwordHash = await bcrypt.hash(password, 12);
  const expiresAtMs = computeExpiresAtMs(trialDays, nowMs);
  const expiresAtIso =
    expiresAtMs === null ? null : new Date(expiresAtMs).toISOString();

  if (!forceSqlite) {
    const resolved = resolvePostgresUrl({
      env,
      cwd,
      explicitUrl: databaseUrl,
    });

    if (!resolved.url) {
      if (resolved.redactedSources.length > 0) {
        throw new Error(
          [
            `未找到可用的线上 PostgreSQL 连接串（${resolved.redactedSources.join("、")} 中的值被 Vercel 脱敏为 "[SENSITIVE]"）。`,
            "请从 Vercel Dashboard（Storage → Neon）或 Neon 控制台复制真实 DATABASE_URL：",
            "  1) 写入 .env.local 或 server/.env：DATABASE_URL=postgresql://...",
            '  2) 或临时传参运行：DATABASE_URL="postgresql://..." pnpm user:add -- <用户名>',
            "  3) 如只需创建本地 SQLite 测试账号，请显式加参数：pnpm user:add -- <用户名> --sqlite",
          ].join("\n"),
        );
      }

      throw new Error(
        [
          "未找到线上 PostgreSQL 连接串（DATABASE_URL）。",
          "请先在 .env.local 或 server/.env 中配置 DATABASE_URL=postgresql://...，或传参：",
          '  DATABASE_URL="postgresql://..." pnpm user:add -- <用户名>',
          "如只需创建本地 SQLite 测试账号，请显式加参数：pnpm user:add -- <用户名> --sqlite",
        ].join("\n"),
      );
    }

    const pool = createPool
      ? createPool(resolved.url)
      : new Pool({
          connectionString: resolved.url,
          max: 1,
          connectionTimeoutMillis: 15_000,
          query_timeout: 15_000,
        });

    if (typeof pool.on === "function") {
      pool.on("error", (error) => {
        console.error("Unexpected Postgres pool error", error);
      });
    }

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
        source: resolved.source,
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
      source: dbPath,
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
      result.storage === "postgres"
        ? `Vercel 线上 PostgreSQL (${result.source ?? "DATABASE_URL"})`
        : `本地 SQLite (${result.source ?? defaultDbPath})`;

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
