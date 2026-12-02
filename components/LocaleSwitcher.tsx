"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// 切換語言後停留在同一頁（例如 /zh-TW/services ↔ /en/services）
export default function LocaleSwitcher() {
  const t = useTranslations("LocaleSwitcher");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="flex items-center gap-0.5 rounded-full border border-border p-0.5 font-mono text-xs"
    >
      {routing.locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            aria-current={active ? "true" : undefined}
            aria-label={t(`${locale}.full`)}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              active
                ? "bg-surface text-accent"
                : "text-muted hover:text-foreground"
            }`}
          >
            {t(`${locale}.short`)}
          </Link>
        );
      })}
    </div>
  );
}
