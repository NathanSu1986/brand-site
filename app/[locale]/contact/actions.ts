"use server";

import { createHmac, randomInt } from "node:crypto";
import { headers } from "next/headers";
import { after } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendContactNotifications } from "@/lib/email/contact-notify";
import {
  contactFields,
  contactSchema,
  type ContactField,
  type ContactValues,
} from "@/lib/validations/contact";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  // 每次送出加 1，前端用來在錯誤後重新帶入已填寫的內容
  attempt: number;
  error?: "invalid" | "rateLimited" | "server";
  fieldErrors?: Partial<Record<ContactField, true>>;
  // 失敗時回傳訪客填寫的內容，讓表單保留（規格 §3）
  values?: ContactValues;
  // 成功時的追蹤碼，顯示給訪客
  trackingCode?: string;
};

// 取得訪客 IP。Vercel 會自行設定 x-real-ip / x-forwarded-for，訪客無法偽造。
async function getClientIp() {
  const h = await headers();
  return (
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

// honeypot 用的假追蹤碼：格式與真的相同，讓機器人看不出被擋下（真的追蹤碼由資料庫產生）
function fakeTrackingCode() {
  const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .replaceAll("-", "");
  const suffix = Array.from(
    { length: 4 },
    () => alphabet[randomInt(alphabet.length)],
  ).join("");
  return `SS-${date}-${suffix}`;
}

// 資料庫只存 IP 的雜湊值（HMAC-SHA256），不存原始 IP
function hashIp(ip: string) {
  return createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY ?? "")
    .update(ip)
    .digest("hex");
}

export async function submitContact(
  prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const attempt = prev.attempt + 1;
  const text = (key: string) => {
    const v = formData.get(key);
    return typeof v === "string" ? v : "";
  };

  // honeypot：訪客看不到這個欄位，有填寫就是機器人。假裝成功，不寫入資料庫。
  if (text("website") !== "") {
    return { status: "success", attempt, trackingCode: fakeTrackingCode() };
  }

  const values = Object.fromEntries(
    contactFields.map((f) => [f, text(f)]),
  ) as ContactValues;

  const parsed = contactSchema.safeParse({
    ...values,
    locale: text("locale"),
    sourcePage: text("sourcePage"),
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, true>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if ((contactFields as readonly unknown[]).includes(field)) {
        fieldErrors[field as ContactField] = true;
      }
    }
    // 只有系統欄位（語系、來源頁面）有問題：不是訪客能修正的，視為系統錯誤
    const error = Object.keys(fieldErrors).length > 0 ? "invalid" : "server";
    return { status: "error", attempt, error, fieldErrors, values };
  }

  const d = parsed.data;
  let trackingCode: string;
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.rpc("submit_contact_message", {
      p_ip_hash: hashIp(await getClientIp()),
      p_name: d.name,
      p_company: d.company,
      p_email: d.email,
      p_phone: d.phone,
      p_inquiry_type: d.inquiryType,
      p_budget: d.budget,
      p_message: d.message,
      p_locale: d.locale,
      p_source_page: d.sourcePage,
    });
    if (error) throw error;

    // 成功時回傳 1 筆（id、tracking_code）；0 筆代表同一個 IP 10 分鐘內已送出 3 次
    const row = (data as { id: string; tracking_code: string }[] | null)?.[0];
    if (!row) {
      return { status: "error", attempt, error: "rateLimited", values };
    }
    trackingCode = row.tracking_code;

    // 規格 §4：先寫入資料庫（上面），再寄信。
    // after()：回應訪客之後才在背景寄信，寄信慢或失敗都不影響訪客看到的結果。
    const submission = {
      id: row.id,
      trackingCode: row.tracking_code,
      createdAt: new Date(),
      ...d,
    };
    after(() => sendContactNotifications(submission));
  } catch (err) {
    // log 不包含訪客填寫的個資
    console.error(
      "[contact] 寫入留言失敗:",
      err instanceof Error ? err.message : err,
    );
    return { status: "error", attempt, error: "server", values };
  }

  return { status: "success", attempt, trackingCode };
}
