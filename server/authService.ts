import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { pool } from "./postgres.js";

export interface AuthUser {
  id: number;
  username: string;
}

export interface LoginResult {
  user: AuthUser;
  setCookie: string;
}

export interface RequestSession {
  user: AuthUser;
  tokenHash: string;
}

export const SESSION_COOKIE = "figmath_session";
export const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;
const DUMMY_HASH =
  "$2b$12$YlY6O0hKWkm0Gep7CFtYm.oAaDNTGf3z2S4dA9WcFvA6/QQjT0ZV.";

const schemaReady = { done: false };

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function serializeSessionCookie(token: string): string {
  const expires = new Date(Date.now() + SESSION_MS);
  return [
    `${SESSION_COOKIE}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Secure",
    `Expires=${expires.toUTCString()}`,
    `Max-Age=${Math.floor(SESSION_MS / 1000)}`,
  ].join("; ");
}

export function clearSessionCookie(): string {
  return [
    `${SESSION_COOKIE}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Secure",
    "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    "Max-Age=0",
  ].join("; ");
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;

  for (const part of header.split(";")) {
    const [cookieName, ...value] = part.trim().split("=");
    if (cookieName === name) return value.join("=");
  }
  return null;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

async function ensureSchema(): Promise<void> {
  if (schemaReady.done) return;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGSERIAL PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS active_sessions (
      user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL UNIQUE,
      issued_at TIMESTAMPTZ NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL,
      last_seen_at TIMESTAMPTZ NOT NULL
    );

    CREATE TABLE IF NOT EXISTS login_attempts (
      attempt_key TEXT PRIMARY KEY,
      attempt_count INTEGER NOT NULL,
      window_started_at TIMESTAMPTZ NOT NULL
    );
  `);

  schemaReady.done = true;
}

async function ensureInitialUser(): Promise<void> {
  const username = process.env.FIGMATH_ADMIN_USERNAME?.trim();
  const password = process.env.FIGMATH_ADMIN_PASSWORD;

  if (!username || !password) return;

  const passwordHash = await bcrypt.hash(password, 12);
  await pool.query(
    `
    INSERT INTO users (username, password_hash)
    VALUES ($1, $2)
    ON CONFLICT (username) DO NOTHING
  `,
    [username, passwordHash],
  );
}

function isRateLimited(windowStartedAt: Date | null, attemptCount: number): boolean {
  if (!windowStartedAt) return false;
  return (
    attemptCount >= MAX_LOGIN_ATTEMPTS &&
    Date.now() - windowStartedAt.getTime() < ATTEMPT_WINDOW_MS
  );
}

async function recordFailedAttempt(attemptKey: string): Promise<void> {
  await pool.query(
    `
    INSERT INTO login_attempts (attempt_key, attempt_count, window_started_at)
    VALUES ($1, 1, now())
    ON CONFLICT (attempt_key) DO UPDATE SET
      attempt_count = CASE
        WHEN login_attempts.window_started_at < now() - interval '15 minutes' THEN 1
        ELSE login_attempts.attempt_count + 1
      END,
      window_started_at = CASE
        WHEN login_attempts.window_started_at < now() - interval '15 minutes' THEN now()
        ELSE login_attempts.window_started_at
      END
  `,
    [attemptKey],
  );
}

export async function login(
  request: Request,
  username: string,
  password: string,
): Promise<LoginResult | { status: number; error: string }> {
  await ensureSchema();
  await ensureInitialUser();

  if (
    !username ||
    !password ||
    username.length > 64 ||
    password.length > 200
  ) {
    return { status: 400, error: "请输入用户名和密码" };
  }

  const attemptKey = `${clientIp(request)}:${username}`;
  const attempt = await pool.query<{
    attempt_count: number;
    window_started_at: Date | null;
  }>(
    "SELECT attempt_count, window_started_at FROM login_attempts WHERE attempt_key = $1",
    [attemptKey],
  );
  const attemptRow = attempt.rows[0];

  if (
    attemptRow &&
    isRateLimited(attemptRow.window_started_at, attemptRow.attempt_count)
  ) {
    return { status: 429, error: "尝试次数过多，请 15 分钟后再试" };
  }

  const user = await pool.query<{ id: string; username: string; password_hash: string }>(
    "SELECT id, username, password_hash FROM users WHERE username = $1",
    [username],
  );
  const userRow = user.rows[0];
  const passwordMatches = userRow
    ? await bcrypt.compare(password, userRow.password_hash)
    : await bcrypt.compare(password, DUMMY_HASH);

  if (!userRow || !passwordMatches) {
    await recordFailedAttempt(attemptKey);
    return { status: 401, error: "用户名或密码不正确" };
  }

  const token = randomBytes(32).toString("base64url");
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_MS);

  await pool.query(
    `
    INSERT INTO active_sessions (user_id, token_hash, issued_at, expires_at, last_seen_at)
    VALUES ($1, $2, $3, $4, $3)
    ON CONFLICT (user_id) DO UPDATE SET
      token_hash = excluded.token_hash,
      issued_at = excluded.issued_at,
      expires_at = excluded.expires_at,
      last_seen_at = excluded.last_seen_at
  `,
    [userRow.id, hashToken(token), now, expires],
  );

  await pool.query("DELETE FROM login_attempts WHERE attempt_key = $1", [
    attemptKey,
  ]);

  return {
    user: {
      id: Number(userRow.id),
      username: userRow.username,
    },
    setCookie: serializeSessionCookie(token),
  };
}

export async function getRequestSession(
  request: Request,
): Promise<RequestSession | null> {
  await ensureSchema();

  const token = readCookie(request, SESSION_COOKIE);
  if (!token) return null;

  const tokenHash = hashToken(token);
  const result = await pool.query<{
    user_id: string;
    username: string;
    expires_at: Date;
  }>(
    `
    SELECT active_sessions.user_id, users.username, active_sessions.expires_at
    FROM active_sessions
    JOIN users ON users.id = active_sessions.user_id
    WHERE active_sessions.token_hash = $1
  `,
    [tokenHash],
  );
  const session = result.rows[0];
  if (!session) return null;

  if (session.expires_at.getTime() <= Date.now()) {
    await pool.query(
      "DELETE FROM active_sessions WHERE token_hash = $1",
      [tokenHash],
    );
    return null;
  }

  await pool.query(
    "UPDATE active_sessions SET last_seen_at = now() WHERE token_hash = $1",
    [tokenHash],
  );

  return {
    tokenHash,
    user: {
      id: Number(session.user_id),
      username: session.username,
    },
  };
}

export async function logout(request: Request): Promise<string> {
  await ensureSchema();

  const token = readCookie(request, SESSION_COOKIE);
  if (token) {
    await pool.query("DELETE FROM active_sessions WHERE token_hash = $1", [
      hashToken(token),
    ]);
  }

  return clearSessionCookie();
}
