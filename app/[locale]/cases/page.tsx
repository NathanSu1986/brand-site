import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import { caseKeys } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import CaseCard from "@/components/CaseCard";
import CtaSection from "@/components/CtaSection";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/cases">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildPageMetadata(locale, "Cases", "/cases");
}

// MVP 只有列表，不做案例詳細頁（規格 §2）
export default function CasesPage() {
  const t = useTranslations("Cases");
  const tCommon = useTranslations("Common");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <div className="mx-auto w-full max-w-6xl px-6 py-8">
        <p className="mb-8 text-center text-sm text-muted">
          {tCommon("illustrativeNote")}
        </p>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseKeys.map((key) => (
            <li key={key}>
              <CaseCard id={key} />
            </li>
          ))}
        </ul>
      </div>

      <CtaSection />
    </>
  );
}
