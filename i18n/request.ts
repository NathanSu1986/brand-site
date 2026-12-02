import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

// 每個請求要用哪個語系、載入哪份文案。
// 語系從網址的 [locale] 讀取（Next.js 16.3+ 的 next/root-params）；
// 呼叫端也可以明確傳入 locale（例如 generateMetadata、之後的 Server Action）。
export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const paramValue = await rootParams.locale();
    if (hasLocale(routing.locales, paramValue)) {
      locale = paramValue;
    } else {
      notFound();
    }
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
