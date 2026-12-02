"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type LoginState = {
  error?: "invalid" | "forbidden" | "server";
  // 失敗時保留 Email（不回傳密碼）
  email?: string;
  attempt: number;
};

const loginSchema = z.object({
  email: z.string().trim().pipe(z.email()),
  password: z.string().min(1).max(200),
});

export async function login(
  prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const attempt = prev.attempt + 1;
  const email = typeof formData.get("email") === "string" ? String(formData.get("email")) : "";
  const parsed = loginSchema.safeParse({
    email,
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: "invalid", email, attempt };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    // 不區分「帳號不存在」或「密碼錯誤」，避免被拿來試探帳號
    return { error: "invalid", email, attempt };
  }

  // 帳號密碼正確，但不在管理員名單內：立刻登出
  const { data: isAdmin, error: rpcError } = await supabase.rpc("is_admin");
  if (rpcError || isAdmin !== true) {
    await supabase.auth.signOut({ scope: "local" });
    if (rpcError) console.error("[admin] 確認管理員身分失敗:", rpcError.message);
    return { error: rpcError ? "server" : "forbidden", email, attempt };
  }

  redirect("/admin");
}
