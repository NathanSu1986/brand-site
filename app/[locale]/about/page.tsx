import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import { listKeys } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import CtaSection from "@/components/CtaSection";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildPageMetadata(locale, "About", "/about");
}

// 團隊區塊依規格先省略
export default function AboutPage() {
  const t = useTranslations("About");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <div className="mx-auto w-full max-w-5xl space-y-16 px-6 py-8">
        <section aria-labelledby="about-story" className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 id="about-story" className="text-2xl font-bold">
            {t("story.title")}
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>{t("story.body1")}</p>
            <p>{t("story.body2")}</p>
          </div>
        </section>

        <section
          aria-labelledby="about-mission"
          className="card relative overflow-hidden p-10 text-center"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 left-1/2 h-40 w-1/2 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
          />
          <h2
            id="about-mission"
            className="relative font-mono text-xs tracking-widest text-accent uppercase"
          >
            {t("mission.title")}
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-2xl font-semibold sm:text-3xl">
            {t("mission.body")}
          </p>
        </section>

        <section aria-labelledby="about-values">
          <h2 id="about-values" className="text-center text-2xl font-bold">
            {t("values.title")}
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {listKeys.map((key) => (
              <li key={key} className="card p-6">
                <span className="font-mono text-sm text-accent">0{key}</span>
                <h3 className="mt-3 text-lg font-semibold">
                  {t(`values.${key}.title`)}
                </h3>
                <p className="mt-2 text-muted">{t(`values.${key}.body`)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <CtaSection />
    </>
  );
}
