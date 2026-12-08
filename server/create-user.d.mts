export const DEFAULT_TRIAL_DAYS: number;
export const MAX_TRIAL_DAYS: number;
export const DAY_MS: number;
export const CREATE_USER_USAGE: string;

export type ParsedCreateUserArgs =
  | { help: true }
  | {
      help: false;
      username: string;
      trialDays: number | null;
      forceSqlite: boolean;
      databaseUrl: string;
    };

export interface ResolvePostgresUrlOptions {
  env?: Record<string, string | undefined>;
  cwd?: string;
  explicitUrl?: string;
}

export interface ResolvePostgresUrlResult {
  url: string;
  source: string | null;
  redactedSources: string[];
}

export interface PoolLike {
  query: (
    sql: string,
    params?: unknown[],
  ) => Promise<{ rows: unknown[]; rowCount?: number | null }>;
  end: () => Promise<void>;
  on?: (event: string, listener: (error: unknown) => void) => void;
}

export interface CreateUserOptions {
  username: string;
  trialDays?: number | null;
  forceSqlite?: boolean;
  dbPath?: string;
  databaseUrl?: string;
  env?: Record<string, string | undefined>;
  cwd?: string;
  nowMs?: number;
  createPool?: (connectionString: string) => PoolLike;
}

export interface CreateUserResult {
  username: string;
  password: string;
  trialDays: number | null;
  expiresAt: string | null;
  storage: "postgres" | "sqlite";
  source: string | null;
}

export function isValidPostgresUrl(value: string): boolean;
export function resolvePostgresUrl(
  options?: ResolvePostgresUrlOptions,
): ResolvePostgresUrlResult;
export function parseCreateUserArgs(rawArgs: string[]): ParsedCreateUserArgs;
export function computeExpiresAtMs(
  trialDays: number | null | undefined,
  nowMs?: number,
): number | null;
export function createUser(
  options: CreateUserOptions,
): Promise<CreateUserResult>;
