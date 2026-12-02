import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

// 語系內的品牌風格 404
export default function NotFoundPage() {
  const t = useTranslations("NotFound");

  return (
    <section className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-6 py-28 text-center motion-safe:animate-fade-up">
      <p className="text-gradient font-mono text-7xl font-bold sm:text-8xl">
        404
      </p>
      <p className="mt-6 font-mono text-xs tracking-widest text-accent uppercase">
        {t("code")}
      </p>
      <h1 className="mt-3 text-3xl font-bold">{t("title")}</h1>
      <p className="mt-4 text-muted">{t("body")}</p>
      <Link href="/" className="btn-primary mt-10">
        {t("home")}
      </Link>
    </section>
  );
}
