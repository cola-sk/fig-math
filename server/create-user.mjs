import { randomInt } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const dataDir = path.join(projectRoot, "data");
const dbPath =
  process.env.FIGMATH_DB_PATH ?? path.join(dataDir, "auth.db");

const rawArgs = process.argv.slice(2);
const positionalArgs = rawArgs[0] === "--" ? rawArgs.slice(1) : rawArgs;
const username = positionalArgs[0]?.trim();

if (positionalArgs.length !== 1 || !username || username.length < 3 || username.length > 64 || /\s/.test(username)) {
  console.error("用法: pnpm user:add -- <用户名>");
  console.error("用户名需 3–64 个字符，且不能包含空白字符。");
  process.exit(1);
}

const passwordCharset =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
const generatedPassword = Array.from({ length: 8 }, () =>
  passwordCharset[randomInt(0, passwordCharset.length)],
).join("");

mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );
`);

const existingUser = db
  .prepare("SELECT id FROM users WHERE username = ?")
  .get(username);

if (existingUser) {
  console.error(`用户已存在: ${username}`);
  console.error("如需重置密码，请更新 server/.env 中的管理员密码，或稍后再添加专门的重置命令。");
  process.exit(1);
}

db.prepare(`
  INSERT INTO users (username, password_hash, created_at)
  VALUES (?, ?, ?)
`).run(username, await bcrypt.hash(generatedPassword, 12), Date.now());

console.log(`已创建用户: ${username}`);
console.log(`初始密码: ${generatedPassword}`);
console.log("请立即保存；数据库中只保存 bcrypt 哈希，无法找回原文密码。");

db.close();
