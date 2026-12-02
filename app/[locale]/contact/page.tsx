import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return buildPageMetadata(locale, "Contact", "/contact");
}

// 聯絡我們：聯絡表單（規格 §3）。送出邏輯在 ./actions.ts，資料寫入 Supabase。
export default function ContactPage() {
  const t = useTranslations("Contact");

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />
      <div className="mx-auto w-full max-w-3xl px-6 pb-20">
        <ContactForm />
      </div>
    </>
  );
}
