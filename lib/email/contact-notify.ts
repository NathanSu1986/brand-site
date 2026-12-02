import "server-only";
import type { Locale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { siteUrl } from "@/lib/site";
import type { budgets, inquiryTypes } from "@/lib/validations/contact";
import { escapeHtml, getFromAddress, getResend, oneLine } from "./resend";

export type ContactSubmission = {
  id: string;
  trackingCode: string;
  createdAt: Date;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  inquiryType: (typeof inquiryTypes)[number];
  budget: (typeof budgets)[number] | null;
  message: string;
  locale: Locale;
  sourcePage: string | null;
};

// 留言通知（規格 §4）。在資料寫入資料庫「之後」才呼叫；
// 任何一封寄送失敗都只記錄 log，不影響訪客看到的結果，也不會遺失留言（留言已在資料庫）。
export async function sendContactNotifications(s: ContactSubmission) {
  await Promise.all([
    run("管理員通知信", s, () => sendAdminNotification(s)),
    isConfirmationEnabled()
      ? run("訪客確認信", s, () => sendVisitorConfirmation(s))
      : Promise.resolve(),
  ]);
}

// 訪客確認信預設關閉：要等自訂網域在 Resend 驗證後，設定 CONTACT_FROM_EMAIL 並把
// CONTACT_CONFIRMATION_ENABLED 設為 true 才會寄出（見 docs/decisions.md）。
function isConfirmationEnabled() {
  return (
    process.env.CONTACT_CONFIRMATION_ENABLED === "true" &&
    Boolean(process.env.CONTACT_FROM_EMAIL)
  );
}

// 統一處理錯誤與 log。log 只記追蹤碼，不記訪客的個資。
async function run(
  label: string,
  s: ContactSubmission,
  send: () => Promise<{ error: { message: string } | null } | "skipped">,
) {
  try {
    const result = await send();
    if (result === "skipped") return;
    if (result.error) {
      console.error(`[contact-notify] ${label}寄送失敗（${s.trackingCode}）:`, result.error.message);
    }
  } catch (err) {
    console.error(
      `[contact-notify] ${label}寄送失敗（${s.trackingCode}）:`,
      err instanceof Error ? err.message : err,
    );
  }
}

// 送出時間：資料庫以 UTC 儲存，顯示時轉台灣時間
function formatTime(date: Date, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "zh-TW" ? "zh-TW" : "en-US", {
    timeZone: "Asia/Taipei",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

// 管理員通知信：後台與管理員只用繁體中文（CLAUDE.md §6），欄位名稱沿用表單的繁中文案
async function sendAdminNotification(s: ContactSubmission) {
  const to = process.env.CONTACT_NOTIFY_EMAIL;
  const resend = getResend();
  if (!to || !resend) {
    console.error(
      `[contact-notify] 缺少 RESEND_API_KEY 或 CONTACT_NOTIFY_EMAIL，未寄出管理員通知信（${s.trackingCode}）`,
    );
    return "skipped" as const;
  }

  const t = await getTranslations({ locale: "zh-TW", namespace: "Contact.form" });
  const inquiry = t(`inquiryTypes.${s.inquiryType}`);
  const adminUrl = new URL(`/admin/messages/${s.id}`, siteUrl).toString();

  const rows: [string, string][] = [
    ["追蹤碼", s.trackingCode],
    ["送出時間", `${formatTime(s.createdAt, "zh-TW")}（台灣時間）`],
    [t("fields.name"), s.name],
    [t("fields.company"), s.company ?? "—"],
    [t("fields.email"), s.email],
    [t("fields.phone"), s.phone ?? "—"],
    [t("fields.inquiryType"), inquiry],
    [t("fields.budget"), s.budget ? t(`budgets.${s.budget}`) : "—"],
    ["語系", s.locale],
    ["來源頁面", s.sourcePage ?? "—"],
  ];

  const html = `
<div style="font-family:system-ui,-apple-system,'Noto Sans TC',sans-serif;color:#0B1220;line-height:1.6">
  <h2 style="margin:0 0 16px">官網收到一則新留言</h2>
  <table style="border-collapse:collapse">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><th style="text-align:left;padding:4px 16px 4px 0;color:#475569;font-weight:600;vertical-align:top">${escapeHtml(k)}</th><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
      )
      .join("")}
  </table>
  <h3 style="margin:24px 0 8px">${escapeHtml(t("fields.message"))}</h3>
  <div style="white-space:pre-wrap;border-left:3px solid #6366F1;padding:8px 12px;background:#F1F5F9">${escapeHtml(s.message)}</div>
  <p style="margin-top:24px"><a href="${escapeHtml(adminUrl)}">到後台查看這則留言</a></p>
  <p style="color:#64748B;font-size:12px">直接回覆這封信會寄給留言者（${escapeHtml(s.email)}）。</p>
</div>`;

  const text = [
    "官網收到一則新留言",
    "",
    ...rows.map(([k, v]) => `${k}：${v}`),
    "",
    `${t("fields.message")}：`,
    s.message,
    "",
    `後台連結：${adminUrl}`,
  ].join("\n");

  return resend.emails.send(
    {
      from: getFromAddress(),
      to,
      replyTo: s.email,
      subject: oneLine(`[說說官網] 新留言：${inquiry} — ${s.name}`),
      html,
      text,
    },
    // 同一則留言重送時不會寄出第二封（Resend 保留 24 小時）
    { idempotencyKey: `contact-admin/${s.id}` },
  );
}

// 訪客確認信：依訪客使用的語系。
// 刻意不附上訪客填寫的「需求說明」原文，避免表單被拿來代寄垃圾信給第三人。
async function sendVisitorConfirmation(s: ContactSubmission) {
  const resend = getResend();
  if (!resend) {
    console.error(
      `[contact-notify] 缺少 RESEND_API_KEY，未寄出訪客確認信（${s.trackingCode}）`,
    );
    return "skipped" as const;
  }

  const t = await getTranslations({ locale: s.locale, namespace: "ContactEmail" });
  const tForm = await getTranslations({ locale: s.locale, namespace: "Contact.form" });
  const values = {
    name: s.name,
    code: s.trackingCode,
    inquiry: tForm(`inquiryTypes.${s.inquiryType}`),
    time: formatTime(s.createdAt, s.locale),
  };

  const html = `
<div style="font-family:system-ui,-apple-system,'Noto Sans TC',sans-serif;color:#0B1220;line-height:1.6">
  <p>${escapeHtml(t("greeting", values))}</p>
  <p>${escapeHtml(t("body"))}</p>
  <p style="margin:24px 0;padding:16px;border:1px solid #CBD5E1;border-radius:8px">
    ${escapeHtml(t("trackingLabel"))}<br>
    <strong style="font-family:ui-monospace,monospace;font-size:22px;letter-spacing:1px">${escapeHtml(s.trackingCode)}</strong>
  </p>
  <p>${escapeHtml(t("summary", values))}</p>
  <p style="color:#64748B;font-size:13px">${escapeHtml(t("footer"))}</p>
</div>`;

  const text = [
    t("greeting", values),
    "",
    t("body"),
    "",
    `${t("trackingLabel")}: ${s.trackingCode}`,
    "",
    t("summary", values),
    "",
    t("footer"),
  ].join("\n");

  return resend.emails.send(
    {
      from: getFromAddress(),
      to: s.email,
      subject: oneLine(t("subject", values)),
      html,
      text,
    },
    { idempotencyKey: `contact-confirm/${s.id}` },
  );
}
