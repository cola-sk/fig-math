import { logout } from "../server/authService.js";

const NO_STORE = { "cache-control": "no-store" } as const;

export async function POST(request: Request): Promise<Response> {
  try {
    const setCookie = await logout(request);
    return Response.json(
      { ok: true },
      { headers: { "set-cookie": setCookie, ...NO_STORE } },
    );
  } catch (error) {
    console.error("logout failed", error);
    return Response.json(
      { error: "退出登录失败" },
      { status: 500, headers: NO_STORE },
    );
  }
}
