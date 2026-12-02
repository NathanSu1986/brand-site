import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// 後台每個頁面與 Server Action 開頭都要呼叫（CLAUDE.md 資安鐵律 #4：權限檢查一律在伺服器端）。
// 1. 驗證登入：getClaims() 會驗證 JWT 簽章（不可用 getSession()，它不驗證）
// 2. 確認在管理員名單內
// 就算這裡出錯，資料庫的 RLS 也只讓管理員讀到留言。
export async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims) redirect("/admin/login");

  const { data: isAdmin, error } = await supabase.rpc("is_admin");
  if (error) throw new Error(`無法確認管理員身分：${error.message}`);
  if (isAdmin !== true) redirect("/admin/login?error=forbidden");

  return {
    supabase,
    email: typeof claims.email === "string" ? claims.email : "",
  };
}
