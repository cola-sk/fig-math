import { Pool } from "pg";

const globalForPg = globalThis as unknown as { figmathPgPool?: Pool };

export function getPool(): Pool {
  if (globalForPg.figmathPgPool) {
    return globalForPg.figmathPgPool;
  }

  const connectionString =
    process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim() || "";

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  const pool = new Pool({
    connectionString,
    max: 3,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 8_000,
    query_timeout: 8_000,
    allowExitOnIdle: true,
  });

  pool.on("error", (error) => {
    console.error("Unexpected Postgres pool error", error);
  });

  globalForPg.figmathPgPool = pool;
  return pool;
}
