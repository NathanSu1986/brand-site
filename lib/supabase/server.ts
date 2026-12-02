import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { getPublicSupabaseEnv } from "./env";

// 伺服器端（Server Component / Server Action）的 Supabase client，帶著登入者的 cookie。
// 使用 publishable 金鑰：權限完全由登入者身分 + RLS 決定（和 admin.ts 的 service role 不同）。
// 每個請求都要重新建立，不能共用。
export async function createClient() {
  const cookieStore = await cookies();
  const { url, key } = getPublicSupabaseEnv();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Server Component 不能寫 cookie，會丟出錯誤；可以忽略，
          // 因為 proxy.ts 每次請求都會刷新登入狀態並寫回 cookie。
        }
      },
    },
  });
}
