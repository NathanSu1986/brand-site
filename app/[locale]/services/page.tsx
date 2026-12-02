import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import { listKeys, serviceKeys } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import ServiceIcon from "@/components/ServiceIcon";
import CtaSection from "@/components/CtaSection";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildPageMetadata(locale, "Services", "/services");
}

export default function ServicesPage() {
  const t = useTranslations("Services");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <div className="mx-auto w-full max-w-5xl space-y-8 px-6 py-8">
        {serviceKeys.map((key, index) => (
          <section
            key={key}
            id={key}
            aria-labelledby={`${key}-title`}
            className="card scroll-mt-24 p-8 sm:p-10"
          >
            <div className="flex items-start gap-5">
              <ServiceIcon id={key} />
              <div>
                <p className="font-mono text-xs text-accent">0{index + 1}</p>
                <h2 id={`${key}-title`} className="mt-1 text-2xl font-bold">
                  {t(`items.${key}.title`)}
                </h2>
              </div>
            </div>
            <p className="mt-6 text-lg text-muted">{t(`items.${key}.summary`)}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-mono text-xs tracking-wider text-primary-soft uppercase">
                  {t("scenariosTitle")}
                </h3>
                <ul className="mt-4 space-y-3">
                  {listKeys.map((i) => (
                    <li key={i} className="flex gap-3 text-muted">
                      <span aria-hidden className="text-accent">
                        ▸
                      </span>
                      {t(`items.${key}.scenarios.${i}`)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs tracking-wider text-primary-soft uppercase">
                  {t("deliverablesTitle")}
                </h3>
                <ul className="mt-4 space-y-3">
                  {listKeys.map((i) => (
                    <li key={i} className="flex gap-3 text-muted">
                      <span aria-hidden className="text-accent">
                        ✓
                      </span>
                      {t(`items.${key}.deliverables.${i}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaSection />
    </>
  );
}
