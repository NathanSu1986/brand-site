"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { statuses } from "@/lib/admin/labels";
import { createClient } from "@/lib/supabase/server";

// 登出：只登出這個瀏覽器（scope: local），不影響其他裝置
export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/admin/login");
}

export type StatusFormState = {
  result: "idle" | "saved" | "error";
  // 每次送出加 1，讓同樣的結果訊息也能重新被螢幕閱讀器念出
  attempt: number;
};

const statusSchema = z.object({
  id: z.uuid(),
  status: z.enum(statuses),
});

// 修改留言的處理狀態
export async function updateStatus(
  prev: StatusFormState,
  formData: FormData,
): Promise<StatusFormState> {
  const attempt = prev.attempt + 1;
  const { supabase } = await requireAdmin();

  const parsed = statusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });
  if (!parsed.success) return { result: "error", attempt };

  // 用登入者的身分更新（不是 service role），RLS 與欄位權限會再檢查一次
  const { data, error } = await supabase
    .from("contact_messages")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id)
    .select("id");

  if (error || !data?.length) {
    console.error("[admin] 更新處理狀態失敗:", error?.message ?? "找不到留言");
    return { result: "error", attempt };
  }

  // 重新讀取目前頁面的資料（顯示新的狀態與更新時間）
  refresh();
  return { result: "saved", attempt };
}
