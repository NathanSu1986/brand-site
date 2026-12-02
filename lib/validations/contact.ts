import { z } from "zod";
import { routing } from "@/i18n/routing";

// 下拉選單的選項（值存進資料庫；顯示文字在 messages/*.json）
export const inquiryTypes = [
  "development",
  "cloud",
  "consulting",
  "partnership",
  "other",
] as const;
export const budgets = ["undecided", "under_300k", "300k_1m", "over_1m"] as const;

// 空字串（選填欄位沒填）存成 null
const emptyToNull = <T extends string>(v: T) =>
  (v === "" ? null : v) as Exclude<T, ""> | null;

// 聯絡表單驗證（規格 §3）。只在伺服器端做最終判斷；瀏覽器上的 required 等屬性只是提早提示。
export const contactSchema = z.object({
  name: z.string().trim().min(1).max(50),
  company: z.string().trim().max(100).transform(emptyToNull),
  email: z.string().trim().max(254).pipe(z.email()),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[0-9+ -]*$/)
    .transform(emptyToNull),
  inquiryType: z.enum(inquiryTypes),
  budget: z.union([z.literal(""), z.enum(budgets)]).transform(emptyToNull),
  message: z.string().trim().min(10).max(2000),
  privacyConsent: z.literal("on"),
  // 以下由系統自動帶入，不顯示給訪客
  locale: z.enum(routing.locales),
  sourcePage: z
    .string()
    .max(200)
    .regex(/^(\/[A-Za-z0-9_\-/]*)?$/)
    .transform(emptyToNull),
});

// 訪客會看到錯誤訊息的欄位
export const contactFields = [
  "name",
  "company",
  "email",
  "phone",
  "inquiryType",
  "budget",
  "message",
  "privacyConsent",
] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
