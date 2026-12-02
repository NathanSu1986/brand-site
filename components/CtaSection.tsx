import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

// 頁面底部通往「聯絡我們」的 CTA（規格 §1：每一頁都要有）
export default function CtaSection() {
  const t = useTranslations("CtaSection");

  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto w-full max-w-5xl px-6 py-20"
    >
      <div className="card relative overflow-hidden px-8 py-16 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
        />
        <h2 id="cta-title" className="relative text-3xl font-bold sm:text-4xl">
          {t("title")}
        </h2>
        <p className="relative mx-auto mt-4 max-w-lg text-muted">{t("body")}</p>
        <Link href="/contact" className="btn-primary relative mt-8">
          {t("button")}
        </Link>
      </div>
    </section>
  );
}
