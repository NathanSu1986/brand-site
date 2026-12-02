import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import { featuredCaseKeys, serviceKeys } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import ServiceIcon from "@/components/ServiceIcon";
import CaseCard from "@/components/CaseCard";
import CtaSection from "@/components/CtaSection";

const whyKeys = ["1", "2", "3", "4"] as const;
const processKeys = ["1", "2", "3", "4"] as const;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildPageMetadata(locale, "Home", "/");
}

export default function HomePage() {
  const t = useTranslations("Home");
  const tServices = useTranslations("Services");
  const tCommon = useTranslations("Common");

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-20 text-center sm:pt-32">
        <p className="mb-6 inline-block rounded-full border border-border bg-surface/60 px-4 py-1 font-mono text-xs tracking-wide text-accent motion-safe:animate-fade-up">
          {t("hero.eyebrow")}
        </p>
        <h1 className="mx-auto max-w-4xl text-4xl leading-tight font-bold tracking-tight motion-safe:animate-fade-up sm:text-6xl">
          {t.rich("hero.title", {
            accent: (chunks) => (
              <span className="text-gradient block">{chunks}</span>
            ),
          })}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted motion-safe:animate-fade-up">
          {t("hero.subtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 motion-safe:animate-fade-up sm:flex-row">
          <Link href="/contact" className="btn-primary">
            {t("hero.primaryCta")}
          </Link>
          <Link href="/services" className="btn-secondary">
            {t("hero.secondaryCta")}
          </Link>
        </div>
      </section>

      {/* 服務概覽 */}
      <section
        aria-labelledby="home-services"
        className="mx-auto w-full max-w-6xl px-6 py-20"
      >
        <SectionHeading
          id="home-services"
          eyebrow={t("services.eyebrow")}
          title={t("services.title")}
          intro={t("services.intro")}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {serviceKeys.map((key) => (
            <li key={key}>
              <Link
                href={`/services#${key}`}
                className="card group flex h-full flex-col p-6"
              >
                <ServiceIcon id={key} />
                <h3 className="mt-5 text-xl font-semibold">
                  {tServices(`items.${key}.title`)}
                </h3>
                <p className="mt-3 flex-1 text-muted">
                  {tServices(`items.${key}.summary`)}
                </p>
                <span className="mt-6 font-mono text-sm text-accent">
                  {tCommon("learnMore")}{" "}
                  <span
                    aria-hidden
                    className="inline-block transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 為什麼選擇我們 */}
      <section
        aria-labelledby="home-why"
        className="mx-auto w-full max-w-6xl px-6 py-20"
      >
        <SectionHeading
          id="home-why"
          eyebrow={t("why.eyebrow")}
          title={t("why.title")}
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {whyKeys.map((key) => (
            <li key={key} className="card flex gap-4 p-6">
              <span
                aria-hidden
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]"
              />
              <div>
                <h3 className="text-lg font-semibold">
                  {t(`why.${key}.title`)}
                </h3>
                <p className="mt-2 text-muted">{t(`why.${key}.body`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 合作流程 */}
      <section
        aria-labelledby="home-process"
        className="mx-auto w-full max-w-6xl px-6 py-20"
      >
        <SectionHeading
          id="home-process"
          eyebrow={t("process.eyebrow")}
          title={t("process.title")}
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processKeys.map((key) => (
            <li key={key} className="card p-6">
              <span className="font-mono text-3xl font-bold text-gradient">
                0{key}
              </span>
              <h3 className="mt-4 text-lg font-semibold">
                {t(`process.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm text-muted">
                {t(`process.${key}.body`)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 精選案例（示意） */}
      <section
        aria-labelledby="home-cases"
        className="mx-auto w-full max-w-6xl px-6 py-20"
      >
        <SectionHeading
          id="home-cases"
          eyebrow={t("cases.eyebrow")}
          title={t("cases.title")}
          intro={tCommon("illustrativeNote")}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {featuredCaseKeys.map((key) => (
            <li key={key}>
              <CaseCard id={key} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/cases" className="btn-secondary">
            {t("cases.more")}
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
