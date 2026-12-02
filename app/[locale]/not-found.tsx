import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

// 語系內的 404（品牌風格版本在 feat/brand-layout 再做）
export default function NotFoundPage() {
  const t = useTranslations("NotFound");

  return (
    <main className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold">{t("title")}</h1>
      <p className="mt-4 text-muted">{t("body")}</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-foreground px-6 py-3 font-medium text-background hover:opacity-90"
      >
        {t("home")}
      </Link>
    </main>
  );
}
