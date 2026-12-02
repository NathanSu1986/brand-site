import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16 起 middleware.ts 更名為 proxy.ts。
// 負責：沒有語系前綴的網址（例如 /）依 cookie → 瀏覽器語言 → 預設 zh-TW 導向；
// 並自動在回應加上 hreflang 的 Link header。
export default createMiddleware(routing);

export const config = {
  // 排除 /api、/_next、/_vercel 與含有「.」的路徑（例如 favicon.ico）
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
