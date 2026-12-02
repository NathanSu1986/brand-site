import { useTranslations } from "next-intl";

// 鍵盤使用者按 Tab 時第一個出現，可直接跳過選單到主要內容
export default function SkipLink() {
  const t = useTranslations("Header");
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-lg bg-surface px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t("skipToContent")}
    </a>
  );
}
