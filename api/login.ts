import { login } from "../server/authService.js";

const NO_STORE = { "cache-control": "no-store" } as const;

export async function POST(request: Request): Promise<Response> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      { error: "请求格式不正确" },
      { status: 400, headers: NO_STORE },
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return Response.json(
      { error: "请输入用户名和密码" },
      { status: 400, headers: NO_STORE },
    );
  }

  const body = rawBody as { username?: unknown; password?: unknown };
  const username = typeof body.username === "string" ? body.username.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  try {
    const result = await login(request, username, password);
    if ("status" in result) {
      return Response.json(
        { error: result.error },
        { status: result.status, headers: NO_STORE },
      );
    }

    return Response.json(
      { user: result.user },
      { headers: { "set-cookie": result.setCookie, ...NO_STORE } },
    );
  } catch (error) {
    console.error("login failed", error);
    return Response.json(
      { error: "登录失败，请稍后重试" },
      { status: 500, headers: NO_STORE },
    );
  }
}
