import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { getPool } from "./postgres.js";

export interface AuthUser {
  id: number;
  username: string;
  expiresAt: string | null;
}

export interface LoginResult {
  user: AuthUser;
  setCookie: string;
}

export interface RequestSession {
  user: AuthUser;
  tokenHash: string;
}

export type SessionLookupResult =
  | { status: "ok"; session: RequestSession }
  | { status: "expired"; error: string; clearCookie: string }
  | { status: "invalid" };

export const SESSION_COOKIE = "figmath_session";
export const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
export const ACCOUNT_EXPIRED_ERROR =
  "账号试用期已过期，请联系管理员续期或升级为永久账号";
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 10;
const DUMMY_HASH =
  "$2b$12$YlY6O0hKWkm0Gep7CFtYm.oAaDNTGf3z2S4dA9WcFvA6/QQjT0ZV.";

let schemaPromise: Promise<void> | null = null;
let initialUserPromise: Promise<void> | null = null;

export function resetAuthServiceCachesForTests(): void {
  schemaPromise = null;
  initialUserPromise = null;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function shouldUseSecureCookie(request?: Request): boolean {
  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    return true;
  }
  const forwardedProto = request?.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  if (forwardedProto === "https") {
    return true;
  }
  return Boolean(request?.url.startsWith("https://"));
}

function serializeSessionCookie(
  token: string,
  request?: Request,
  maxAgeMs = SESSION_MS,
): string {
  const effectiveMs = Math.max(1000, maxAgeMs);
  const expires = new Date(Date.now() + effectiveMs);
  const parts = [
    `${SESSION_COOKIE}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    ...(shouldUseSecureCookie(request) ? ["Secure"] : []),
    `Expires=${expires.toUTCString()}`,
    `Max-Age=${Math.floor(effectiveMs / 1000)}`,
  ];
  return parts.join("; ");
}

export function clearSessionCookie(request?: Request): string {
  const parts = [
    `${SESSION_COOKIE}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    ...(shouldUseSecureCookie(request) ? ["Secure"] : []),
    "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    "Max-Age=0",
  ];
  return parts.join("; ");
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

export function hasSessionCookie(request: Request): boolean {
  return Boolean(readCookie(request, SESSION_COOKIE));
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

async function ensureSchema(): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = getPool()
      .query(`
        CREATE TABLE IF NOT EXISTS users (
          id BIGSERIAL PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          expires_at TIMESTAMPTZ NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );

        ALTER TABLE users ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ NULL;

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
      `)
      .then(() => undefined)
      .catch((error: unknown) => {
        schemaPromise = null;
        throw error;
      });
  }

  return schemaPromise;
}

async function ensureInitialUser(): Promise<void> {
  const username = process.env.FIGMATH_ADMIN_USERNAME?.trim();
  const password = process.env.FIGMATH_ADMIN_PASSWORD;

  if (!username || !password) return;

  if (!initialUserPromise) {
    initialUserPromise = (async () => {
      const pool = getPool();
      const existing = await pool.query(
        "SELECT 1 FROM users WHERE username = $1 LIMIT 1",
        [username],
      );
      if ((existing.rowCount ?? existing.rows.length) > 0) return;

      const passwordHash = await bcrypt.hash(password, 12);
      await pool.query(
        `
        INSERT INTO users (username, password_hash)
        VALUES ($1, $2)
        ON CONFLICT (username) DO NOTHING
      `,
        [username, passwordHash],
      );
    })().catch((error: unknown) => {
      initialUserPromise = null;
      throw error;
    });
  }

  return initialUserPromise;
}

function isRateLimited(
  windowStartedAt: Date | null,
  attemptCount: number,
): boolean {
  if (!windowStartedAt) return false;
  return (
    attemptCount >= MAX_LOGIN_ATTEMPTS &&
    Date.now() - windowStartedAt.getTime() < ATTEMPT_WINDOW_MS
  );
}

async function recordFailedAttempt(attemptKey: string): Promise<void> {
  await getPool().query(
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
  if (
    !username ||
    !password ||
    username.length > 64 ||
    password.length > 200
  ) {
    return { status: 400, error: "请输入用户名和密码" };
  }

  await ensureSchema();
  await ensureInitialUser();

  const pool = getPool();
  const attemptKey = `${clientIp(request)}:${username}`;
  const [attempt, user] = await Promise.all([
    pool.query<{
      attempt_count: number;
      window_started_at: Date | null;
    }>(
      "SELECT attempt_count, window_started_at FROM login_attempts WHERE attempt_key = $1",
      [attemptKey],
    ),
    pool.query<{
      id: string;
      username: string;
      password_hash: string;
      expires_at: Date | string | null;
    }>(
      "SELECT id, username, password_hash, expires_at FROM users WHERE username = $1",
      [username],
    ),
  ]);

  const attemptRow = attempt.rows[0];
  if (
    attemptRow &&
    isRateLimited(attemptRow.window_started_at, attemptRow.attempt_count)
  ) {
    return { status: 429, error: "尝试次数过多，请 15 分钟后再试" };
  }

  const userRow = user.rows[0];
  const passwordMatches = userRow
    ? await bcrypt.compare(password, userRow.password_hash)
    : await bcrypt.compare(password, DUMMY_HASH);

  if (!userRow || !passwordMatches) {
    await recordFailedAttempt(attemptKey);
    return { status: 401, error: "用户名或密码不正确" };
  }

  const userExpiresAt = userRow.expires_at ? new Date(userRow.expires_at) : null;
  const now = new Date();
  if (userExpiresAt && userExpiresAt.getTime() <= now.getTime()) {
    await pool.query("DELETE FROM active_sessions WHERE user_id = $1", [
      userRow.id,
    ]);
    return { status: 403, error: ACCOUNT_EXPIRED_ERROR };
  }

  const token = randomBytes(32).toString("base64url");
  const sessionExpiresMs = userExpiresAt
    ? Math.min(now.getTime() + SESSION_MS, userExpiresAt.getTime())
    : now.getTime() + SESSION_MS;
  const expires = new Date(sessionExpiresMs);

  const sessionWrite = pool.query(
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

  if (attemptRow) {
    await Promise.all([
      sessionWrite,
      pool.query("DELETE FROM login_attempts WHERE attempt_key = $1", [
        attemptKey,
      ]),
    ]);
  } else {
    await sessionWrite;
  }

  return {
    user: {
      id: Number(userRow.id),
      username: userRow.username,
      expiresAt: userExpiresAt ? userExpiresAt.toISOString() : null,
    },
    setCookie: serializeSessionCookie(
      token,
      request,
      sessionExpiresMs - now.getTime(),
    ),
  };
}

export async function getRequestSession(
  request: Request,
): Promise<SessionLookupResult> {
  const token = readCookie(request, SESSION_COOKIE);
  if (!token) return { status: "invalid" };

  await ensureSchema();

  const tokenHash = hashToken(token);
  const result = await getPool().query<{
    user_id: string;
    username: string;
    user_expires_at: Date | string | null;
    account_expired: boolean;
    session_valid: boolean;
  }>(
    `
    WITH matched AS (
      SELECT
        active_sessions.user_id,
        users.username,
        users.expires_at AS user_expires_at,
        active_sessions.expires_at AS session_expires_at
      FROM active_sessions
      JOIN users ON users.id = active_sessions.user_id
      WHERE active_sessions.token_hash = $1
    ),
    deleted AS (
      DELETE FROM active_sessions
      WHERE token_hash = $1
        AND EXISTS (
          SELECT 1 FROM matched
          WHERE matched.session_expires_at <= now()
             OR (matched.user_expires_at IS NOT NULL AND matched.user_expires_at <= now())
        )
    ),
    updated AS (
      UPDATE active_sessions
      SET last_seen_at = now()
      WHERE token_hash = $1
        AND EXISTS (
          SELECT 1 FROM matched
          WHERE matched.session_expires_at > now()
            AND (matched.user_expires_at IS NULL OR matched.user_expires_at > now())
        )
      RETURNING user_id
    )
    SELECT
      matched.user_id,
      matched.username,
      matched.user_expires_at,
      (matched.user_expires_at IS NOT NULL AND matched.user_expires_at <= now()) AS account_expired,
      EXISTS (SELECT 1 FROM updated) AS session_valid
    FROM matched
  `,
    [tokenHash],
  );

  const row = result.rows[0];
  if (!row) return { status: "invalid" };

  if (row.account_expired) {
    return {
      status: "expired",
      error: ACCOUNT_EXPIRED_ERROR,
      clearCookie: clearSessionCookie(request),
    };
  }

  if (!row.session_valid) {
    return { status: "invalid" };
  }

  return {
    status: "ok",
    session: {
      tokenHash,
      user: {
        id: Number(row.user_id),
        username: row.username,
        expiresAt: row.user_expires_at
          ? new Date(row.user_expires_at).toISOString()
          : null,
      },
    },
  };
}

export async function logout(request: Request): Promise<string> {
  const token = readCookie(request, SESSION_COOKIE);
  if (!token) {
    return clearSessionCookie(request);
  }

  await ensureSchema();
  await getPool().query("DELETE FROM active_sessions WHERE token_hash = $1", [
    hashToken(token),
  ]);

  return clearSessionCookie(request);
}
