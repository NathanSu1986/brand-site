import "server-only";
import { createClient } from "@supabase/supabase-js";

// 使用 service role 金鑰的 Supabase client：會略過 RLS，只能在伺服器端使用（CLAUDE.md 資安鐵律 #2）。
// "server-only" 會讓這個檔案一旦被 client component 引用就 build 失敗，避免金鑰外洩到瀏覽器。
// 不需要登入狀態，所以用 supabase-js 而不是 @supabase/ssr（後者用於 cookie 登入，見 feat/admin）。
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error(
      "缺少環境變數 NEXT_PUBLIC_SUPABASE_URL 或 SUPABASE_SERVICE_ROLE_KEY",
    );
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
