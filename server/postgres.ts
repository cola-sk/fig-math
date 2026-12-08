import { Pool } from "pg";

const connectionString =
  process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? "";

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured");
}

const globalForPg = globalThis as unknown as { figmathPgPool?: Pool };

export const pool =
  globalForPg.figmathPgPool ??
  new Pool({
    connectionString,
    max: 1,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

globalForPg.figmathPgPool = pool;
