import { act, render, screen, waitFor } from "@testing-library/react";
import { createAgent } from "@ui-sdk/react/agent";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../App";
import {
  SESSION_CHECK_INTERVAL_MS,
  SESSION_CHECK_MIN_GAP_MS,
} from "../auth/AuthContext";

const agent = createAgent();
const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

const user = { id: 1, username: "teacher" };

function mockAuthFetch() {
  return vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const path = new URL(input.toString(), "http://localhost").pathname;

    if (path === "/api/me") {
      return jsonResponse({ error: "请先登录" }, 401);
    }

    if (path === "/api/login" && init?.method === "POST") {
      const body = JSON.parse(String(init.body)) as {
        username: string;
        password: string;
      };
      expect(body).toEqual({ username: "teacher", password: "secret123" });
      return jsonResponse({ user });
    }

    if (path === "/api/logout" && init?.method === "POST") {
      return jsonResponse({ ok: true });
    }

    throw new Error(`Unexpected request: ${init?.method ?? "GET"} ${path}`);
  });
}

describe("login and single-session UI flow", () => {
  let fetchMock: ReturnType<typeof mockAuthFetch>;

  beforeEach(() => {
    window.history.replaceState(null, "", "#/queue-overlap/example/1");
    localStorage.clear();
    fetchMock = mockAuthFetch();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      value: "visible",
    });
  });

  it("logs in and logs out through agent.act()", async () => {
    render(<App />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );

    const controls = agent
      .snapshot()
      .filter((entry) => !entry.offPage && entry.component !== "more");
    const labels = controls.map((entry) => entry.label);
    expect(labels).toEqual(["用户名", "密码", "登录", "进入注册"]);

    const setUsername = await act(() =>
      agent.act({ steps: [{ ref: "用户名", action: "setValue", args: ["teacher"] }] }),
    );
    expect(setUsername.ok, setUsername.error?.message).toBe(true);

    const setPassword = await act(() =>
      agent.act({ steps: [{ ref: "密码", action: "setValue", args: ["secret123"] }] }),
    );
    expect(setPassword.ok, setPassword.error?.message).toBe(true);

    const login = await act(() =>
      agent.act({ steps: [{ ref: "登录", action: "press" }] }),
    );
    expect(login.ok, login.error?.message).toBe(true);

    await waitFor(() =>
      expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
        "排队与方阵问题",
      ),
    );
    expect(screen.getByText("teacher")).toBeTruthy();
    expect(screen.queryByText(/试用期/)).toBeNull();

    const logout = await act(() =>
      agent.act({ steps: [{ ref: "退出登录", action: "press" }] }),
    );
    expect(logout.ok, logout.error?.message).toBe(true);
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );
    expect(screen.getByText("已退出登录")).toBeTruthy();
    expect(fetchMock.mock.calls.map(([path]) => String(path))).toEqual([
      "/api/me",
      "/api/login",
      "/api/logout",
    ]);
  });

  it("shows a non-breaking message when the saved session is absent", async () => {
    render(<App />);

    await waitFor(() =>
      expect(screen.getByText("请先登录")).toBeTruthy(),
    );
    expect(screen.queryByText("排队与方阵问题")).toBeNull();
  });

  it("logs out automatically on the 60s foreground heartbeat when another device logs in", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let meCallCount = 0;
    fetchMock.mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const path = new URL(input.toString(), "http://localhost").pathname;
      if (path === "/api/me") {
        meCallCount += 1;
        if (meCallCount === 1) {
          return jsonResponse({ error: "请先登录" }, 401);
        }
        return jsonResponse(
          { error: "登录已失效，可能账号已在其他设备登录" },
          401,
        );
      }
      if (path === "/api/login" && init?.method === "POST") {
        return jsonResponse({ user });
      }
      throw new Error(`Unexpected request: ${init?.method ?? "GET"} ${path}`);
    });

    render(<App />);
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );

    await act(() =>
      agent.act({
        steps: [
          { ref: "用户名", action: "setValue", args: ["teacher"] },
          { ref: "密码", action: "setValue", args: ["secret123"] },
          { ref: "登录", action: "press" },
        ],
      }),
    );

    await waitFor(() => expect(screen.getByText("teacher")).toBeTruthy());
    expect(meCallCount).toBe(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(SESSION_CHECK_INTERVAL_MS);
    });

    expect(meCallCount).toBe(2);
    expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy();
    expect(
      screen.getByText("登录已失效，可能账号已在其他设备登录"),
    ).toBeTruthy();
  });

  it("keeps the user signed in if the 60s heartbeat hits a transient 500 error", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let meCallCount = 0;
    fetchMock.mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const path = new URL(input.toString(), "http://localhost").pathname;
      if (path === "/api/me") {
        meCallCount += 1;
        if (meCallCount === 1) {
          return jsonResponse({ error: "请先登录" }, 401);
        }
        return jsonResponse({ error: "读取登录状态失败" }, 500);
      }
      if (path === "/api/login" && init?.method === "POST") {
        return jsonResponse({ user });
      }
      throw new Error(`Unexpected request: ${init?.method ?? "GET"} ${path}`);
    });

    render(<App />);
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );

    await act(() =>
      agent.act({
        steps: [
          { ref: "用户名", action: "setValue", args: ["teacher"] },
          { ref: "密码", action: "setValue", args: ["secret123"] },
          { ref: "登录", action: "press" },
        ],
      }),
    );

    await waitFor(() => expect(screen.getByText("teacher")).toBeTruthy());

    await act(async () => {
      await vi.advanceTimersByTimeAsync(SESSION_CHECK_INTERVAL_MS);
    });

    expect(meCallCount).toBe(2);
    expect(screen.getByText("teacher")).toBeTruthy();
    expect(screen.queryByText(/试用期/)).toBeNull();
    expect(screen.queryByRole("heading", { name: "登录图数实验室" })).toBeNull();
  });

  it("pauses heartbeat while tab is hidden and checks immediately on return", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let meCallCount = 0;
    let shouldKick = false;
    fetchMock.mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const path = new URL(input.toString(), "http://localhost").pathname;
      if (path === "/api/me") {
        meCallCount += 1;
        if (meCallCount === 1) {
          return jsonResponse({ error: "请先登录" }, 401);
        }
        if (shouldKick) {
          return jsonResponse(
            { error: "登录已失效，可能账号已在其他设备登录" },
            401,
          );
        }
        return jsonResponse({ user });
      }
      if (path === "/api/login" && init?.method === "POST") {
        return jsonResponse({ user });
      }
      throw new Error(`Unexpected request: ${init?.method ?? "GET"} ${path}`);
    });

    render(<App />);
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );

    await act(() =>
      agent.act({
        steps: [
          { ref: "用户名", action: "setValue", args: ["teacher"] },
          { ref: "密码", action: "setValue", args: ["secret123"] },
          { ref: "登录", action: "press" },
        ],
      }),
    );

    await waitFor(() => expect(screen.getByText("teacher")).toBeTruthy());
    expect(meCallCount).toBe(1);

    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      value: "hidden",
    });
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      await vi.advanceTimersByTimeAsync(SESSION_CHECK_INTERVAL_MS * 2);
    });

    expect(meCallCount).toBe(1);

    shouldKick = true;
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      value: "visible",
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(SESSION_CHECK_MIN_GAP_MS);
      document.dispatchEvent(new Event("visibilitychange"));
    });

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );
    expect(meCallCount).toBe(2);
    expect(
      screen.getByText("登录已失效，可能账号已在其他设备登录"),
    ).toBeTruthy();
  });

  it("shows remaining trial days in top bar and kicks out when trial expires on heartbeat", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let meCallCount = 0;
    const threeDaysFromNow = new Date(
      Date.now() + 3 * 24 * 60 * 60 * 1000,
    ).toISOString();
    const expiredNotice =
      "账号试用期已过期，请联系管理员续期或升级为永久账号";

    fetchMock.mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const path = new URL(input.toString(), "http://localhost").pathname;
      if (path === "/api/me") {
        meCallCount += 1;
        if (meCallCount === 1) {
          return jsonResponse({ error: "请先登录" }, 401);
        }
        return jsonResponse({ error: expiredNotice }, 401);
      }
      if (path === "/api/login" && init?.method === "POST") {
        return jsonResponse({
          user: { id: 2, username: "trial_kid", expiresAt: threeDaysFromNow },
        });
      }
      throw new Error(`Unexpected request: ${init?.method ?? "GET"} ${path}`);
    });

    render(<App />);
    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );

    await act(() =>
      agent.act({
        steps: [
          { ref: "用户名", action: "setValue", args: ["trial_kid"] },
          { ref: "密码", action: "setValue", args: ["secret123"] },
          { ref: "登录", action: "press" },
        ],
      }),
    );

    await waitFor(() => expect(screen.getByText("trial_kid")).toBeTruthy());
    expect(screen.getByText("试用期剩 3 天")).toBeTruthy();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(SESSION_CHECK_INTERVAL_MS);
    });

    expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy();
    expect(screen.getByText(expiredNotice)).toBeTruthy();
  });

  it("opens the 1元试用3天 registration dialog from the login page", async () => {
    render(<App />);

    await waitFor(() =>
      expect(screen.getByRole("heading", { name: "登录图数实验室" })).toBeTruthy(),
    );

    const openDialog = await act(() =>
      agent.act({ steps: [{ ref: "进入注册", action: "press" }] }),
    );
    expect(openDialog.ok, openDialog.error?.message).toBe(true);

    const dialog = await screen.findByRole("dialog", { name: "1元试用3天" });
    expect(dialog).toBeTruthy();
    expect(screen.getByAltText("1元试用3天二维码")).toBeTruthy();

    const closeDialog = await act(() =>
      agent.act({ steps: [{ ref: "1元试用3天", action: "close" }] }),
    );
    expect(closeDialog.ok, closeDialog.error?.message).toBe(true);

    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "1元试用3天" })).toBeNull(),
    );
  });
});
