export interface AuthUser {
  id: number;
  username: string;
  expiresAt?: string | null;
}

export type AuthStatus = "loading" | "anonymous" | "authenticated";
