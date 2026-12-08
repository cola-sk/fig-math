import { getRequestSession, hasSessionCookie } from "../server/authService.js";

const NO_STORE = { "cache-control": "no-store" } as const;

export async function GET(request: Request): Promise<Response> {
  if (!hasSessionCookie(request)) {
    return Response.json(
      { error: "请先登录" },
      { status: 401, headers: NO_STORE },
    );
  }

  try {
    const session = await getRequestSession(request);
    if (!session) {
      return Response.json(
        { error: "登录已失效，可能账号已在其他设备登录" },
        { status: 401, headers: NO_STORE },
      );
    }

    return Response.json({ user: session.user }, { headers: NO_STORE });
  } catch (error) {
    console.error("me failed", error);
    return Response.json(
      { error: "读取登录状态失败" },
      { status: 500, headers: NO_STORE },
    );
  }
}
