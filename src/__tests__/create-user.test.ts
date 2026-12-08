import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import Database from "better-sqlite3";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DAY_MS,
  DEFAULT_TRIAL_DAYS,
  computeExpiresAtMs,
  createUser,
  isValidPostgresUrl,
  parseCreateUserArgs,
  resolvePostgresUrl,
} from "../../server/create-user.mjs";

describe("create-user CLI parsing and trial persistence", () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop();
      if (dir) rmSync(dir, { recursive: true, force: true });
    }
  });

  function makeTempDir(): string {
    const dir = mkdtempSync(path.join(os.tmpdir(), "figmath-create-user-"));
    tempDirs.push(dir);
    return dir;
  }

  function makeTempDbPath(): string {
    return path.join(makeTempDir(), "auth.db");
  }

  it("validates postgres connection strings and resolves env files while skipping [SENSITIVE]", () => {
    expect(isValidPostgresUrl("postgresql://user:pass@host/db")).toBe(true);
    expect(isValidPostgresUrl("postgres://user:pass@host/db")).toBe(true);
    expect(isValidPostgresUrl('"[SENSITIVE]"')).toBe(false);
    expect(isValidPostgresUrl("")).toBe(false);

    const cwd = makeTempDir();
    writeFileSync(path.join(cwd, ".env.vercel"), 'DATABASE_URL="[SENSITIVE]"\n');

    const redactedOnly = resolvePostgresUrl({ env: {}, cwd });
    expect(redactedOnly).toEqual({
      url: "",
      source: null,
      redactedSources: [".env.vercel (DATABASE_URL)"],
    });

    mkdirSync(path.join(cwd, "server"), { recursive: true });
    writeFileSync(
      path.join(cwd, "server", ".env"),
      'DATABASE_URL="postgresql://neondb_owner:secret@ep-demo.neon.tech/neondb?sslmode=require"\n',
    );
    const fromServerEnv = resolvePostgresUrl({ env: {}, cwd });
    expect(fromServerEnv).toEqual({
      url: "postgresql://neondb_owner:secret@ep-demo.neon.tech/neondb?sslmode=require",
      source: "server/.env (DATABASE_URL)",
      redactedSources: [],
    });
  });

  it("parses default 3-day trial, custom --days/--trial, --permanent, --sqlite, and --database-url flags", () => {
    expect(parseCreateUserArgs(["alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: DEFAULT_TRIAL_DAYS,
      forceSqlite: false,
      databaseUrl: "",
    });

    expect(parseCreateUserArgs(["--", "alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 3,
      forceSqlite: false,
      databaseUrl: "",
    });

    expect(parseCreateUserArgs(["alice", "--days", "7"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 7,
      forceSqlite: false,
      databaseUrl: "",
    });

    expect(parseCreateUserArgs(["--days=14", "alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 14,
      forceSqlite: false,
      databaseUrl: "",
    });

    expect(parseCreateUserArgs(["alice", "--trial", "30", "--sqlite"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 30,
      forceSqlite: true,
      databaseUrl: "",
    });

    expect(
      parseCreateUserArgs([
        "alice",
        "--permanent",
        "--database-url=postgresql://u:p@h/db",
      ]),
    ).toEqual({
      help: false,
      username: "alice",
      trialDays: null,
      forceSqlite: false,
      databaseUrl: "postgresql://u:p@h/db",
    });

    expect(parseCreateUserArgs(["--forever", "alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: null,
      forceSqlite: false,
      databaseUrl: "",
    });

    expect(parseCreateUserArgs(["alice", "--trial=permanent"])).toEqual({
      help: false,
      username: "alice",
      trialDays: null,
      forceSqlite: false,
      databaseUrl: "",
    });

    expect(parseCreateUserArgs(["--help"])).toEqual({ help: true });
  });

  it("rejects conflicting or invalid arguments", () => {
    expect(() =>
      parseCreateUserArgs(["alice", "--permanent", "--days", "5"]),
    ).toThrow(/不能与/);
    expect(() => parseCreateUserArgs(["alice", "--days", "0"])).toThrow();
    expect(() => parseCreateUserArgs(["alice", "--days", "-2"])).toThrow();
    expect(() => parseCreateUserArgs(["alice", "--days", "abc"])).toThrow();
    expect(() => parseCreateUserArgs(["alice", "--unknown"])).toThrow(/未知参数/);
    expect(() => parseCreateUserArgs(["ab"])).toThrow(/用户名/);
  });

  it("computes expiration timestamps accurately", () => {
    const now = 1_700_000_000_000;
    expect(computeExpiresAtMs(3, now)).toBe(now + 3 * DAY_MS);
    expect(computeExpiresAtMs(null, now)).toBeNull();
  });

  it("refuses silent SQLite fallback when DATABASE_URL is missing or masked as [SENSITIVE]", async () => {
    const cwd = makeTempDir();
    const dbPath = path.join(cwd, "auth.db");
    writeFileSync(path.join(cwd, ".env.vercel"), 'DATABASE_URL="[SENSITIVE]"\n');

    await expect(
      createUser({
        username: "online_user",
        dbPath,
        env: {},
        cwd,
      }),
    ).rejects.toThrow(/\[SENSITIVE\]/);
    expect(existsSync(dbPath)).toBe(false);

    const emptyCwd = makeTempDir();
    await expect(
      createUser({
        username: "online_user",
        dbPath,
        env: {},
        cwd: emptyCwd,
      }),
    ).rejects.toThrow(/--sqlite/);
    expect(existsSync(dbPath)).toBe(false);
  });

  it("writes to Postgres by default when DATABASE_URL is available", async () => {
    const baseTime = Date.UTC(2026, 0, 1, 0, 0, 0);
    const query = vi
      .fn()
      .mockResolvedValueOnce({ rows: [], rowCount: 0 }) // DDL
      .mockResolvedValueOnce({ rows: [], rowCount: 0 }) // duplicate check
      .mockResolvedValueOnce({ rows: [], rowCount: 1 }); // INSERT
    const end = vi.fn().mockResolvedValue(undefined);
    const createPool = vi.fn(() => ({ query, end }));

    const result = await createUser({
      username: "neon_kid",
      trialDays: 3,
      databaseUrl: "postgresql://neondb_owner:secret@ep-demo.neon.tech/neondb",
      nowMs: baseTime,
      createPool,
    });

    expect(createPool).toHaveBeenCalledWith(
      "postgresql://neondb_owner:secret@ep-demo.neon.tech/neondb",
    );
    expect(result.storage).toBe("postgres");
    expect(result.source).toBe("--database-url");
    expect(result.expiresAt).toBe(
      new Date(baseTime + 3 * DAY_MS).toISOString(),
    );
    expect(query).toHaveBeenCalledTimes(3);
    expect(String(query.mock.calls[2]?.[0])).toContain(
      "INSERT INTO users (username, password_hash, expires_at)",
    );
    expect(end).toHaveBeenCalledTimes(1);
  });

  it("creates default 3-day, custom-day, and permanent users in SQLite when --sqlite is passed", async () => {
    const dbPath = makeTempDbPath();
    const baseTime = Date.UTC(2026, 0, 1, 0, 0, 0);

    // Seed a legacy users table without expires_at column
    const legacyDb = new Database(dbPath);
    legacyDb.exec(`
      CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );
    `);
    legacyDb.close();

    const defaultUser = await createUser({
      username: "trial3",
      forceSqlite: true,
      dbPath,
      nowMs: baseTime,
    });
    expect(defaultUser.trialDays).toBe(3);
    expect(defaultUser.expiresAt).toBe(
      new Date(baseTime + 3 * DAY_MS).toISOString(),
    );
    expect(defaultUser.password).toHaveLength(8);
    expect(defaultUser.storage).toBe("sqlite");

    const customUser = await createUser({
      username: "trial7",
      trialDays: 7,
      forceSqlite: true,
      dbPath,
      nowMs: baseTime,
    });
    expect(customUser.trialDays).toBe(7);
    expect(customUser.expiresAt).toBe(
      new Date(baseTime + 7 * DAY_MS).toISOString(),
    );

    const permanentUser = await createUser({
      username: "vipuser",
      trialDays: null,
      forceSqlite: true,
      dbPath,
      nowMs: baseTime,
    });
    expect(permanentUser.trialDays).toBeNull();
    expect(permanentUser.expiresAt).toBeNull();

    await expect(
      createUser({
        username: "trial3",
        forceSqlite: true,
        dbPath,
        nowMs: baseTime,
      }),
    ).rejects.toThrow(/用户已存在/);

    const verifyDb = new Database(dbPath, { readonly: true });
    const rows = verifyDb
      .prepare("SELECT username, expires_at FROM users ORDER BY id")
      .all() as Array<{ username: string; expires_at: number | null }>;
    verifyDb.close();

    expect(rows).toEqual([
      { username: "trial3", expires_at: baseTime + 3 * DAY_MS },
      { username: "trial7", expires_at: baseTime + 7 * DAY_MS },
      { username: "vipuser", expires_at: null },
    ]);
  });
});
