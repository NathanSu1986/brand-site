import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LogoMark from "./Logo";
import { navItems } from "./nav-items";

export default function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tHeader = useTranslations("Header");

  return (
    <footer className="mt-24 border-t border-border bg-background/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            aria-label={tHeader("homeLabel")}
            className="flex items-center gap-2.5 font-display text-lg font-bold"
          >
            <LogoMark />
            {tHeader("brand")}
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted">{t("tagline")}</p>
        </div>

        <nav aria-label={t("navTitle")}>
          <h2 className="font-mono text-xs tracking-widest text-accent uppercase">
            {t("navTitle")}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs tracking-widest text-accent uppercase">
            {t("legalTitle")}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                href="/privacy"
                className="text-muted transition-colors hover:text-foreground"
              >
                {t("privacy")}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-6 py-6 font-mono text-xs text-muted">
          {t("copyright")}
        </p>
      </div>
    </footer>
  );
}
