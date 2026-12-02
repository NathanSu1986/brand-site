import "server-only";
import { Resend } from "resend";

// Resend client：API 金鑰是 secret，只能在伺服器端使用（CLAUDE.md 資安鐵律 #2）。
// 未設定金鑰時回傳 null，由呼叫端記錄 log 並略過寄信。
export function getResend() {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

// 寄件者。未驗證網域前只能用 Resend 的測試地址 onboarding@resend.dev（官方標示僅供測試）。
export function getFromAddress() {
  return process.env.CONTACT_FROM_EMAIL || "ShuoShuo <onboarding@resend.dev>";
}

// 放進 HTML 信件前一律跳脫，避免訪客填寫的內容變成 HTML 或連結
export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// 信件主旨不能含換行
export function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}
