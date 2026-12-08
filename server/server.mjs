import { randomBytes, createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import express from "express";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const dataDir = path.join(projectRoot, "data");
mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "auth.db"));
db.pragma("journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS active_sessions (
    user_id INTEGER PRIMARY KEY,
    token_hash TEXT NOT NULL UNIQUE,
    issued_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    last_seen_at INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

const seedUsername = process.env.FIGMATH_ADMIN_USERNAME?.trim() || "admin";
const seedPassword = process.env.FIGMATH_ADMIN_PASSWORD;
const initialUser = db
  .prepare("SELECT id, password_hash FROM users WHERE username = ?")
  .get(seedUsername);

if (!initialUser && !seedPassword) {
  console.error(
    `No user exists and FIGMATH_ADMIN_PASSWORD is not set. Copy server/.env.example to server/.env, set a strong password for ${seedUsername}, then restart.`,
  );
  process.exit(1);
}

if (seedPassword) {
  if (!initialUser) {
    db.prepare(
      "INSERT INTO users (username, password_hash, created_at) VALUES (?, ?, ?)",
    ).run(seedUsername, await bcrypt.hash(seedPassword, 12), Date.now());
    console.log(`Created initial user: ${seedUsername}`);
  } else if (!bcrypt.compareSync(seedPassword, initialUser.password_hash)) {
    db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(
      await bcrypt.hash(seedPassword, 12),
      initialUser.id,
    );
    db.prepare("DELETE FROM active_sessions WHERE user_id = ?").run(
      initialUser.id,
    );
    console.log(`Updated password for user: ${seedUsername}`);
  }
}

const SESSION_COOKIE = "figmath_session";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const PORT = Number(process.env.PORT ?? 9174);
const loginAttempts = new Map();

function jsonError(res, status, error) {
  res.status(status).json({ error });
}

function readSessionCookie(req) {
  const header = req.headers.cookie;
  if (!header) return null;

  for (const part of header.split(";")) {
    const [name, ...value] = part.trim().split("=");
    if (name === SESSION_COOKIE) return value.join("=");
  }
  return null;
}

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function tooManyAttempts(key) {
  const now = Date.now();
  const windowStart = now - 15 * 60 * 1000;
  const attempts = (loginAttempts.get(key) ?? []).filter(
    (time) => time > windowStart,
  );

  if (attempts.length >= 10) {
    loginAttempts.set(key, attempts);
    return true;
  }

  attempts.push(now);
  loginAttempts.set(key, attempts);
  return false;
}

function requireSession(req, res, next) {
  const token = readSessionCookie(req);
  if (!token) return jsonError(res, 401, "请先登录");

  const now = Date.now();
  const session = db
    .prepare(`
      SELECT active_sessions.user_id, active_sessions.expires_at, users.username
      FROM active_sessions
      JOIN users ON users.id = active_sessions.user_id
      WHERE active_sessions.token_hash = ?
    `)
    .get(hashToken(token));

  if (!session || session.expires_at <= now) {
    if (session?.expires_at <= now) {
      db.prepare("DELETE FROM active_sessions WHERE user_id = ?").run(
        session.user_id,
      );
    }
    return jsonError(res, 401, "登录已失效，可能账号已在其他设备登录");
  }

  db.prepare(
    "UPDATE active_sessions SET last_seen_at = ? WHERE user_id = ?",
  ).run(now, session.user_id);
  req.auth = { userId: session.user_id, username: session.username };
  next();
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.get("/api/me", requireSession, (req, res) =>
  res.json({
    user: {
      id: req.auth.userId,
      username: req.auth.username,
    },
  }),
);

app.post("/api/login", (req, res) => {
  const username = typeof req.body?.username === "string" ? req.body.username.trim() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (!username || !password || username.length > 64 || password.length > 200) {
    return jsonError(res, 400, "请输入用户名和密码");
  }

  const attemptKey = `${req.ip ?? "unknown"}:${username}`;
  if (tooManyAttempts(attemptKey)) {
    return jsonError(res, 429, "尝试次数过多，请 15 分钟后再试");
  }

  const user = db
    .prepare("SELECT id, password_hash FROM users WHERE username = ?")
    .get(username);

  const passwordMatches = user
    ? bcrypt.compareSync(password, user.password_hash)
    : false;
  if (!user || !passwordMatches) {
    return jsonError(res, 401, "用户名或密码不正确");
  }

  const token = randomBytes(32).toString("base64url");
  const now = Date.now();
  db.prepare(`
    INSERT INTO active_sessions (user_id, token_hash, issued_at, expires_at, last_seen_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      token_hash = excluded.token_hash,
      issued_at = excluded.issued_at,
      expires_at = excluded.expires_at,
      last_seen_at = excluded.last_seen_at
  `).run(user.id, hashToken(token), now, now + SESSION_MS, now);

  loginAttempts.delete(attemptKey);
  res.cookie(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.FIGMATH_SECURE_COOKIES === "true",
    maxAge: SESSION_MS,
    path: "/",
  });
  return res.json({ user: { id: user.id, username } });
});

app.post("/api/logout", requireSession, (req, res) => {
  db.prepare("DELETE FROM active_sessions WHERE user_id = ?").run(
    req.auth.userId,
  );
  res.clearCookie(SESSION_COOKIE, { path: "/" });
  return res.json({ ok: true });
});

app.use(express.static(path.join(projectRoot, "dist")));
app.use((_req, res) => jsonError(res, 404, "接口不存在"));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (res.headersSent) return;
  return jsonError(res, 500, "服务器内部错误");
});

app.listen(PORT, () => {
  console.log(`FigMath auth server listening on http://localhost:${PORT}`);
});
