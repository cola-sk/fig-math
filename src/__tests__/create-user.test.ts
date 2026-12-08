import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import Database from "better-sqlite3";
import { afterEach, describe, expect, it } from "vitest";
import {
  DAY_MS,
  DEFAULT_TRIAL_DAYS,
  computeExpiresAtMs,
  createUser,
  parseCreateUserArgs,
} from "../../server/create-user.mjs";

describe("create-user CLI parsing and trial persistence", () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop();
      if (dir) rmSync(dir, { recursive: true, force: true });
    }
  });

  function makeTempDbPath(): string {
    const dir = mkdtempSync(path.join(os.tmpdir(), "figmath-create-user-"));
    tempDirs.push(dir);
    return path.join(dir, "auth.db");
  }

  it("parses default 3-day trial, custom --days/--trial, and --permanent flags", () => {
    expect(parseCreateUserArgs(["alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: DEFAULT_TRIAL_DAYS,
      forceSqlite: false,
    });

    expect(parseCreateUserArgs(["--", "alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 3,
      forceSqlite: false,
    });

    expect(parseCreateUserArgs(["alice", "--days", "7"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 7,
      forceSqlite: false,
    });

    expect(parseCreateUserArgs(["--days=14", "alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 14,
      forceSqlite: false,
    });

    expect(parseCreateUserArgs(["alice", "--trial", "30", "--sqlite"])).toEqual({
      help: false,
      username: "alice",
      trialDays: 30,
      forceSqlite: true,
    });

    expect(parseCreateUserArgs(["alice", "--permanent"])).toEqual({
      help: false,
      username: "alice",
      trialDays: null,
      forceSqlite: false,
    });

    expect(parseCreateUserArgs(["--forever", "alice"])).toEqual({
      help: false,
      username: "alice",
      trialDays: null,
      forceSqlite: false,
    });

    expect(parseCreateUserArgs(["alice", "--trial=permanent"])).toEqual({
      help: false,
      username: "alice",
      trialDays: null,
      forceSqlite: false,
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

  it("creates default 3-day, custom-day, and permanent users in SQLite and migrates legacy tables", async () => {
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
      dbPath,
      databaseUrl: "",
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
      dbPath,
      databaseUrl: "",
      nowMs: baseTime,
    });
    expect(customUser.trialDays).toBe(7);
    expect(customUser.expiresAt).toBe(
      new Date(baseTime + 7 * DAY_MS).toISOString(),
    );

    const permanentUser = await createUser({
      username: "vipuser",
      trialDays: null,
      dbPath,
      databaseUrl: "",
      nowMs: baseTime,
    });
    expect(permanentUser.trialDays).toBeNull();
    expect(permanentUser.expiresAt).toBeNull();

    await expect(
      createUser({
        username: "trial3",
        dbPath,
        databaseUrl: "",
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
