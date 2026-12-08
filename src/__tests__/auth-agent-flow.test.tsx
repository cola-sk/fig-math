import { act, render, screen, waitFor } from "@testing-library/react";
import { createAgent } from "@ui-sdk/react/agent";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../App";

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
    vi.unstubAllGlobals();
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
    expect(labels).toEqual(["用户名", "密码", "登录"]);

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
});
