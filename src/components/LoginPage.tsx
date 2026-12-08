import { useState, type FormEvent } from "react";
import { Button } from "@ui-sdk/react/button";
import { Field, FieldError, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";
import { GraduationCap, LogIn } from "lucide-react";
import { useAuth } from "../auth/AuthContext";

export function LoginPage() {
  const { notice, login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError(null);
    setPending(true);
    try {
      await login(username, password);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "登录失败，请稍后重试",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--bg-page)] px-4 py-10">
      <div className="fig-card w-full max-w-md p-7 sm:p-9">
        <div className="mb-7 flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1e1e1e]">
            <GraduationCap className="h-6 w-6 text-white" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--ink-primary)]">
              登录图数实验室
            </h1>
            <p className="mt-1 text-xs font-semibold text-[var(--ink-muted)]">
              同一账号同一时间只保留一个活跃设备
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <Field name="username" invalid={error ? true : undefined}>
            <FieldLabel className="mb-1.5 block text-xs font-bold text-[var(--ink-secondary)]">
              用户名
            </FieldLabel>
            <Input
              value={username}
              onValueChange={setUsername}
              autoComplete="username"
              autoFocus
              required
              className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] px-3.5 text-sm text-[var(--ink-primary)] outline-none transition focus:border-[var(--accent-coral)] focus-visible:ring-2 focus-visible:ring-[var(--accent-coral)]/25"
            />
            <FieldError match="valueMissing">请输入用户名</FieldError>
          </Field>

          <Field name="password" invalid={error ? true : undefined}>
            <FieldLabel className="mb-1.5 block text-xs font-bold text-[var(--ink-secondary)]">
              密码
            </FieldLabel>
            <Input
              type="password"
              value={password}
              onValueChange={setPassword}
              autoComplete="current-password"
              required
              className="h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] px-3.5 text-sm text-[var(--ink-primary)] outline-none transition focus:border-[var(--accent-coral)] focus-visible:ring-2 focus-visible:ring-[var(--accent-coral)]/25"
            />
            <FieldError match="valueMissing">请输入密码</FieldError>
            <FieldError>{error}</FieldError>
          </Field>

          {notice && !error && (
            <p role="status" className="rounded-xl bg-[var(--accent-amber-soft)] px-3 py-2 text-xs font-semibold text-[var(--accent-amber)]">
              {notice}
            </p>
          )}

          <Button
            type="submit"
            disabled={pending}
            pendingAnnouncement="正在登录"
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-coral)] px-4 text-sm font-extrabold text-white shadow-xs transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>{pending ? "正在登录…" : "登录"}</span>
          </Button>
        </form>
      </div>
    </main>
  );
}
