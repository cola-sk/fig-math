import { login } from "../server/authService.js";

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ error: "仅支持 POST 请求" }, { status: 405 });
  }

  try {
    const body = (await request.json()) as {
      username?: unknown;
      password?: unknown;
    };
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    const result = await login(request, username, password);
    if ("status" in result) {
      return Response.json({ error: result.error }, { status: result.status });
    }

    return Response.json(
      { user: result.user },
      { headers: { "set-cookie": result.setCookie } },
    );
  } catch (error) {
    console.error("login failed", error);
    return Response.json({ error: "登录失败，请稍后重试" }, { status: 500 });
  }
}
