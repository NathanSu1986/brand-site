import type { routing } from "@/i18n/routing";
import type messages from "./messages/zh-TW.json";

// 讓 TypeScript 檢查語系與文案 key：打錯 key 或少了 key，tsc 會直接報錯
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
