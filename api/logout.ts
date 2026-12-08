import { logout } from "../server/authService.js";

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ error: "仅支持 POST 请求" }, { status: 405 });
  }

  try {
    const setCookie = await logout(request);
    return Response.json(
      { ok: true },
      { headers: { "set-cookie": setCookie } },
    );
  } catch (error) {
    console.error("logout failed", error);
    return Response.json({ error: "退出登录失败" }, { status: 500 });
  }
}
