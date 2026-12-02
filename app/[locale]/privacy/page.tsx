import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildPageMetadata(locale, "Privacy", "/privacy");
}

const sectionKeys = [
  "purpose",
  "categories",
  "period",
  "usage",
  "rights",
  "optional",
  "cookies",
  "changes",
] as const;

// 個資法要求的告知事項（規格 §2）。內容為草稿，[待確認] 處需客戶 / 法務補齊。
export default function PrivacyPage() {
  const t = useTranslations("Privacy");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} />
      <article className="mx-auto w-full max-w-3xl px-6 pb-8">
        <p className="font-mono text-xs text-muted">{t("lastUpdated")}</p>
        <p className="mt-6 text-lg leading-relaxed text-foreground">
          {t("intro")}
        </p>
        <div className="mt-10 space-y-10">
          {sectionKeys.map((key) => (
            <section key={key} aria-labelledby={`privacy-${key}`}>
              <h2 id={`privacy-${key}`} className="text-xl font-semibold">
                {t(`sections.${key}.title`)}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                {t(`sections.${key}.body`)}
              </p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
