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
    };

export interface CreateUserOptions {
  username: string;
  trialDays?: number | null;
  forceSqlite?: boolean;
  dbPath?: string;
  databaseUrl?: string;
  nowMs?: number;
}

export interface CreateUserResult {
  username: string;
  password: string;
  trialDays: number | null;
  expiresAt: string | null;
  storage: "postgres" | "sqlite";
}

export function parseCreateUserArgs(rawArgs: string[]): ParsedCreateUserArgs;
export function computeExpiresAtMs(
  trialDays: number | null | undefined,
  nowMs?: number,
): number | null;
export function createUser(
  options: CreateUserOptions,
): Promise<CreateUserResult>;
