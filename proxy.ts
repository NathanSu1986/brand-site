import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { updateAdminSession } from "./lib/supabase/proxy";

// Next.js 16 起 middleware.ts 更名為 proxy.ts。
// - 官網：沒有語系前綴的網址（例如 /）依 cookie → 瀏覽器語言 → 預設 zh-TW 導向，
//   並自動在回應加上 hreflang 的 Link header。
// - 後台 /admin：只做繁中，不經過語系導向；改為刷新 Supabase 登入狀態。
const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return updateAdminSession(request);
  }
  return intlMiddleware(request);
}

export const config = {
  // 排除 /api、/_next、/_vercel 與含有「.」的路徑（例如 favicon.ico）
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
