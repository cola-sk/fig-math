import { getRequestSession } from "../server/authService.js";

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "GET") {
    return Response.json({ error: "仅支持 GET 请求" }, { status: 405 });
  }

  try {
    const session = await getRequestSession(request);
    if (!session) {
      return Response.json(
        { error: "登录已失效，可能账号已在其他设备登录" },
        { status: 401 },
      );
    }

    return Response.json({ user: session.user });
  } catch (error) {
    console.error("me failed", error);
    return Response.json({ error: "读取登录状态失败" }, { status: 500 });
  }
}
