import type { AuthUser } from "./types";

interface ApiErrorBody {
  error?: string;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: "same-origin",
    headers: init?.body
      ? { "Content-Type": "application/json", ...init?.headers }
      : init?.headers,
  });

  if (!response.ok) {
    let message = "请求失败，请稍后重试";
    try {
      const body = (await response.json()) as ApiErrorBody;
      if (body.error) message = body.error;
    } catch {
      // Keep the fallback message when the server returns a non-JSON body.
    }
    throw new ApiError(message, response.status);
  }

  return (await response.json()) as T;
}

export const authApi = {
  me: () => requestJson<{ user: AuthUser }>("/api/me"),
  login: (username: string, password: string) =>
    requestJson<{ user: AuthUser }>("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  logout: () => requestJson<{ ok: true }>("/api/logout", { method: "POST" }),
};
