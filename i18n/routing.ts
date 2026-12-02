import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // 支援的語系；網址一律帶語系前綴：/zh-TW/...、/en/...
  locales: ["zh-TW", "en"],
  // 從網址、cookie、瀏覽器語言都判斷不出來時使用
  defaultLocale: "zh-TW",
});
