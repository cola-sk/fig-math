import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ApiError, authApi } from "./api";
import type { AuthStatus, AuthUser } from "./types";

interface AuthContextValue {
  status: AuthStatus;
  user: AuthUser | null;
  notice: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  initialUser?: AuthUser;
}

export function AuthProvider({ children, initialUser }: AuthProviderProps) {
  const [status, setStatus] = useState<AuthStatus>(
    initialUser ? "authenticated" : "loading",
  );
  const [user, setUser] = useState<AuthUser | null>(initialUser ?? null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialUser) return;

    let cancelled = false;
    authApi
      .me()
      .then((result) => {
        if (cancelled) return;
        setUser(result.user);
        setStatus("authenticated");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setUser(null);
        setStatus("anonymous");
        setNotice(error instanceof ApiError ? error.message : null);
      });

    return () => {
      cancelled = true;
    };
  }, [initialUser]);

  const login = useCallback(async (username: string, password: string) => {
    const result = await authApi.login(username, password);
    setNotice(null);
    setUser(result.user);
    setStatus("authenticated");
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
      setNotice("已退出登录");
    } finally {
      setUser(null);
      setStatus("anonymous");
    }
  }, []);

  const value = useMemo(
    () => ({ status, user, notice, login, logout }),
    [status, user, notice, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
