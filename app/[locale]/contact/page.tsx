import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildPageMetadata(locale, "Contact", "/contact");
}

// 頁面骨架：聯絡表單在 feat/contact-form 加入
export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <div className="mx-auto w-full max-w-2xl px-6 py-8">
        <p className="card p-10 text-center text-muted">{t("formComingSoon")}</p>
      </div>
    </>
  );
}
