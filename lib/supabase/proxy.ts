import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getPublicSupabaseEnv } from "./env";

// 在 proxy.ts 中刷新後台的登入狀態（token 快過期時換新，並寫回 cookie）。
// 未登入的人進入 /admin 會先被導向登入頁；真正的權限檢查仍在每個頁面 / Server Action 與 RLS。
export async function updateAdminSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { url, key } = getPublicSupabaseEnv();

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
        // 帶有登入 cookie 的回應不能被快取
        Object.entries(headers).forEach(([k, v]) => response.headers.set(k, v));
      },
    },
  });

  // 不要在 createServerClient 和這一行之間加入其他程式，否則登入狀態可能無法正確刷新
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);

  const isLoginPage = request.nextUrl.pathname === "/admin/login";
  if (!signedIn && !isLoginPage) {
    const redirect = NextResponse.redirect(new URL("/admin/login", request.url));
    // 把刷新過程中寫入的 cookie 一起帶上
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  }

  return response;
}
