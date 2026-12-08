import bcrypt from "bcryptjs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { queryMock, getPoolMock } = vi.hoisted(() => {
  const queryMock = vi.fn();
  const getPoolMock = vi.fn(() => ({ query: queryMock }));
  return { queryMock, getPoolMock };
});

vi.mock("../../server/postgres.js", () => ({
  getPool: getPoolMock,
}));

import * as healthRoute from "../../api/health";
import * as loginRoute from "../../api/login";
import * as logoutRoute from "../../api/logout";
import * as meRoute from "../../api/me";
import {
  ACCOUNT_EXPIRED_ERROR,
  SESSION_COOKIE,
  resetAuthServiceCachesForTests,
} from "../../server/authService";

describe("Vercel auth API handlers", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    resetAuthServiceCachesForTests();
    queryMock.mockReset();
    getPoolMock.mockClear();
    process.env = { ...originalEnv };
    delete process.env.FIGMATH_ADMIN_USERNAME;
    delete process.env.FIGMATH_ADMIN_PASSWORD;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    process.env = originalEnv;
  });

  it("uses named Web Standard HTTP exports without legacy default handlers", () => {
    expect(typeof healthRoute.GET).toBe("function");
    expect("default" in healthRoute).toBe(false);

    expect(typeof meRoute.GET).toBe("function");
    expect("default" in meRoute).toBe(false);

    expect(typeof loginRoute.POST).toBe("function");
    expect("default" in loginRoute).toBe(false);

    expect(typeof logoutRoute.POST).toBe("function");
    expect("default" in logoutRoute).toBe(false);
  });

  it("GET /api/health returns ok with no-store header", async () => {
    const response = healthRoute.GET();
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({ ok: true });
  });

  it("GET /api/me returns 401 with zero DB queries when no cookie is present", async () => {
    const response = await meRoute.GET(new Request("https://example.com/api/me"));
    expect(response.status).toBe(401);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({ error: "请先登录" });
    expect(getPoolMock).not.toHaveBeenCalled();
    expect(queryMock).not.toHaveBeenCalled();
  });

  it("GET /api/me validates session in a single CTE query after schema setup", async () => {
    queryMock
      .mockResolvedValueOnce({ rows: [], rowCount: 0 }) // ensureSchema DDL
      .mockResolvedValueOnce({
        rows: [
          {
            user_id: "7",
            username: "teacher",
            user_expires_at: null,
            account_expired: false,
            session_valid: true,
          },
        ],
        rowCount: 1,
      });

    const first = await meRoute.GET(
      new Request("https://example.com/api/me", {
        headers: { cookie: `${SESSION_COOKIE}=valid-token` },
      }),
    );
    expect(first.status).toBe(200);
    expect(first.headers.get("cache-control")).toBe("no-store");
    expect(await first.json()).toEqual({
      user: { id: 7, username: "teacher", expiresAt: null },
    });
    expect(queryMock).toHaveBeenCalledTimes(2);
    expect(String(queryMock.mock.calls[1]?.[0])).toContain("WITH matched AS");

    // Second call reuses cached schemaPromise and returns 401 when session is invalid/replaced
    queryMock.mockResolvedValueOnce({ rows: [], rowCount: 0 });
    const second = await meRoute.GET(
      new Request("https://example.com/api/me", {
        headers: { cookie: `${SESSION_COOKIE}=stale-token` },
      }),
    );
    expect(second.status).toBe(401);
    expect(await second.json()).toEqual({
      error: "登录已失效，可能账号已在其他设备登录",
    });
    expect(queryMock).toHaveBeenCalledTimes(3);
  });

  it("GET /api/me returns 401 and clears cookie when trial account is expired", async () => {
    queryMock
      .mockResolvedValueOnce({ rows: [], rowCount: 0 }) // ensureSchema DDL
      .mockResolvedValueOnce({
        rows: [
          {
            user_id: "8",
            username: "trial-user",
            user_expires_at: new Date(Date.now() - 60_000).toISOString(),
            account_expired: true,
            session_valid: false,
          },
        ],
        rowCount: 1,
      });

    const response = await meRoute.GET(
      new Request("https://example.com/api/me", {
        headers: { cookie: `${SESSION_COOKIE}=expired-trial-token` },
      }),
    );
    expect(response.status).toBe(401);
    expect(response.headers.get("set-cookie")).toContain(`${SESSION_COOKIE}=;`);
    expect(response.headers.get("set-cookie")).toContain("Max-Age=0");
    expect(await response.json()).toEqual({ error: ACCOUNT_EXPIRED_ERROR });
  });

  it("POST /api/login rejects malformed JSON and empty credentials with zero DB calls", async () => {
    const badJson = await loginRoute.POST(
      new Request("https://example.com/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: "{bad-json",
      }),
    );
    expect(badJson.status).toBe(400);
    expect(badJson.headers.get("cache-control")).toBe("no-store");
    expect(await badJson.json()).toEqual({ error: "请求格式不正确" });

    const emptyCreds = await loginRoute.POST(
      new Request("https://example.com/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username: "  ", password: "" }),
      }),
    );
    expect(emptyCreds.status).toBe(400);
    expect(await emptyCreds.json()).toEqual({ error: "请输入用户名和密码" });
    expect(getPoolMock).not.toHaveBeenCalled();
    expect(queryMock).not.toHaveBeenCalled();
  });

  it("POST /api/login skips bcrypt.hash when admin exists and sets HttpOnly cookie", async () => {
    process.env.FIGMATH_ADMIN_USERNAME = "teacher";
    process.env.FIGMATH_ADMIN_PASSWORD = "secret123";
    const storedHash = bcrypt.hashSync("secret123", 4);
    const hashSpy = vi.spyOn(bcrypt, "hash");

    queryMock.mockImplementation(async (sql: string) => {
      if (sql.includes("CREATE TABLE IF NOT EXISTS")) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes("SELECT 1 FROM users WHERE username")) {
        return { rows: [{ "?column?": 1 }], rowCount: 1 };
      }
      if (sql.includes("FROM login_attempts")) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes("SELECT id, username, password_hash, expires_at FROM users")) {
        return {
          rows: [
            {
              id: "1",
              username: "teacher",
              password_hash: storedHash,
              expires_at: null,
            },
          ],
          rowCount: 1,
        };
      }
      if (sql.includes("INSERT INTO active_sessions")) {
        return { rows: [], rowCount: 1 };
      }
      throw new Error(`Unexpected SQL: ${sql}`);
    });

    const response = await loginRoute.POST(
      new Request("https://example.com/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username: "teacher", password: "secret123" }),
      }),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const cookie = response.headers.get("set-cookie") ?? "";
    expect(cookie).toContain(`${SESSION_COOKIE}=`);
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("SameSite=Lax");
    expect(cookie).toContain("Secure");
    expect(await response.json()).toEqual({
      user: { id: 1, username: "teacher", expiresAt: null },
    });
    expect(hashSpy).not.toHaveBeenCalled();
  });

  it("POST /api/login rejects expired trial accounts with 403 and deletes active session", async () => {
    const storedHash = bcrypt.hashSync("secret123", 4);
    const pastDate = new Date(Date.now() - 60_000).toISOString();

    queryMock.mockImplementation(async (sql: string) => {
      if (sql.includes("CREATE TABLE IF NOT EXISTS")) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes("FROM login_attempts")) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes("SELECT id, username, password_hash, expires_at FROM users")) {
        return {
          rows: [
            {
              id: "12",
              username: "trial-user",
              password_hash: storedHash,
              expires_at: pastDate,
            },
          ],
          rowCount: 1,
        };
      }
      if (sql.includes("DELETE FROM active_sessions WHERE user_id")) {
        return { rows: [], rowCount: 1 };
      }
      throw new Error(`Unexpected SQL: ${sql}`);
    });

    const response = await loginRoute.POST(
      new Request("https://example.com/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username: "trial-user", password: "secret123" }),
      }),
    );

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({ error: ACCOUNT_EXPIRED_ERROR });
    expect(
      queryMock.mock.calls.some(([sql]) =>
        String(sql).includes("DELETE FROM active_sessions WHERE user_id"),
      ),
    ).toBe(true);
  });

  it("POST /api/login caps session cookie Max-Age to remaining trial time", async () => {
    const storedHash = bcrypt.hashSync("secret123", 4);
    const twoDaysMs = 2 * 24 * 60 * 60 * 1000;
    const trialExpiresAt = new Date(Date.now() + twoDaysMs).toISOString();

    queryMock.mockImplementation(async (sql: string) => {
      if (sql.includes("CREATE TABLE IF NOT EXISTS")) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes("FROM login_attempts")) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes("SELECT id, username, password_hash, expires_at FROM users")) {
        return {
          rows: [
            {
              id: "15",
              username: "trial-user",
              password_hash: storedHash,
              expires_at: trialExpiresAt,
            },
          ],
          rowCount: 1,
        };
      }
      if (sql.includes("INSERT INTO active_sessions")) {
        return { rows: [], rowCount: 1 };
      }
      throw new Error(`Unexpected SQL: ${sql}`);
    });

    const response = await loginRoute.POST(
      new Request("https://example.com/api/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username: "trial-user", password: "secret123" }),
      }),
    );

    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      user: { id: number; username: string; expiresAt: string | null };
    };
    expect(body.user).toEqual({
      id: 15,
      username: "trial-user",
      expiresAt: trialExpiresAt,
    });
    const setCookie = response.headers.get("set-cookie") ?? "";
    const maxAgeMatch = /Max-Age=(\d+)/.exec(setCookie);
    expect(maxAgeMatch).toBeTruthy();
    const maxAgeSeconds = Number(maxAgeMatch?.[1]);
    expect(maxAgeSeconds).toBeGreaterThan(0);
    expect(maxAgeSeconds).toBeLessThanOrEqual(Math.ceil(twoDaysMs / 1000));
  });

  it("POST /api/logout skips DB when cookie is absent and deletes session when present", async () => {
    const anonResponse = await logoutRoute.POST(
      new Request("https://example.com/api/logout", { method: "POST" }),
    );
    expect(anonResponse.status).toBe(200);
    expect(anonResponse.headers.get("cache-control")).toBe("no-store");
    expect(anonResponse.headers.get("set-cookie")).toContain(`${SESSION_COOKIE}=;`);
    expect(anonResponse.headers.get("set-cookie")).toContain("Max-Age=0");
    expect(await anonResponse.json()).toEqual({ ok: true });
    expect(getPoolMock).not.toHaveBeenCalled();
    expect(queryMock).not.toHaveBeenCalled();

    queryMock
      .mockResolvedValueOnce({ rows: [], rowCount: 0 }) // ensureSchema DDL
      .mockResolvedValueOnce({ rows: [], rowCount: 1 }); // DELETE active_sessions

    const authedResponse = await logoutRoute.POST(
      new Request("https://example.com/api/logout", {
        method: "POST",
        headers: { cookie: `${SESSION_COOKIE}=active-token` },
      }),
    );
    expect(authedResponse.status).toBe(200);
    expect(authedResponse.headers.get("set-cookie")).toContain("Max-Age=0");
    expect(await authedResponse.json()).toEqual({ ok: true });
    expect(queryMock).toHaveBeenCalledTimes(2);
    expect(String(queryMock.mock.calls[1]?.[0])).toContain(
      "DELETE FROM active_sessions",
    );
  });
});
