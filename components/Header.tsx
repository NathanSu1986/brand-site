import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LogoMark from "./Logo";
import MainNav from "./MainNav";
import LocaleSwitcher from "./LocaleSwitcher";

export default function Header() {
  const t = useTranslations("Header");

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          aria-label={t("homeLabel")}
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight"
        >
          <LogoMark />
          {t("brand")}
        </Link>

        <div className="flex items-center gap-3 md:gap-6">
          <MainNav />
          <LocaleSwitcher />
          <Link
            href="/contact"
            className="hidden rounded-full border border-primary/60 bg-primary/15 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-primary/25 sm:inline-flex"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </header>
  );
}
