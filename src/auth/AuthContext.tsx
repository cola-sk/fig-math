import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ApiError, authApi } from "./api";
import type { AuthStatus, AuthUser } from "./types";

export const SESSION_CHECK_INTERVAL_MS = 60_000;
export const SESSION_CHECK_MIN_GAP_MS = 5_000;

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
  const lastCheckAtRef = useRef(0);

  useEffect(() => {
    if (initialUser) return;

    let cancelled = false;
    authApi
      .me()
      .then((result) => {
        if (cancelled) return;
        lastCheckAtRef.current = Date.now();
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

  useEffect(() => {
    if (initialUser || status !== "authenticated") return;

    let cancelled = false;
    let inFlight = false;
    let timerId: ReturnType<typeof setInterval> | null = null;

    const runCheck = async (force = false) => {
      if (cancelled || inFlight || document.visibilityState === "hidden") {
        return;
      }
      if (!force && Date.now() - lastCheckAtRef.current < SESSION_CHECK_MIN_GAP_MS) {
        return;
      }

      inFlight = true;
      lastCheckAtRef.current = Date.now();
      try {
        const result = await authApi.me();
        if (cancelled) return;
        setUser((prev) =>
          prev &&
          prev.id === result.user.id &&
          prev.username === result.user.username
            ? prev
            : result.user,
        );
      } catch (error: unknown) {
        if (cancelled) return;
        if (error instanceof ApiError && error.status === 401) {
          setUser(null);
          setStatus("anonymous");
          setNotice(error.message || "登录已失效，可能账号已在其他设备登录");
        }
      } finally {
        inFlight = false;
      }
    };

    const stopTimer = () => {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    const startTimer = () => {
      if (document.visibilityState === "hidden") return;
      stopTimer();
      timerId = setInterval(() => {
        void runCheck(true);
      }, SESSION_CHECK_INTERVAL_MS);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopTimer();
      } else {
        startTimer();
        void runCheck(false);
      }
    };

    const handleFocus = () => {
      if (document.visibilityState !== "hidden") {
        void runCheck(false);
      }
    };

    startTimer();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      cancelled = true;
      stopTimer();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, [initialUser, status]);

  const login = useCallback(async (username: string, password: string) => {
    const result = await authApi.login(username, password);
    lastCheckAtRef.current = Date.now();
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
