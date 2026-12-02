import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";

const stepKeys = ["1", "2", "3"] as const;
const exampleKeys = ["1", "2", "3"] as const;

export default function Home() {
  const tHeader = useTranslations("Header");
  const t = useTranslations("Home");
  const tFooter = useTranslations("Footer");

  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm text-white"
          >
            {tHeader("logoMark")}
          </span>
          {tHeader("brand")}
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          <a href="#how" className="hidden hover:text-foreground sm:inline">
            {tHeader("nav.how")}
          </a>
          <a href="#examples" className="hidden hover:text-foreground sm:inline">
            {tHeader("nav.examples")}
          </a>
          <LocaleSwitcher />
          <a
            href="#start"
            className="rounded-full bg-foreground px-4 py-2 font-medium text-background hover:opacity-90"
          >
            {tHeader("nav.cta")}
          </a>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 text-center sm:pt-28">
          <p className="mb-6 inline-block rounded-full border border-border px-4 py-1 text-sm text-muted">
            {t("hero.badge")}
          </p>
          <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-6xl">
            {t("hero.titleLine1")}
            <br />
            {t.rich("hero.titleLine2", {
              accent: (chunks) => <span className="text-accent">{chunks}</span>,
            })}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            {t("hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#start"
              className="rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90"
            >
              {t("hero.primaryCta")}
            </a>
            <a
              href="#how"
              className="rounded-full border border-border px-8 py-3 font-medium hover:bg-surface"
            >
              {t("hero.secondaryCta")}
            </a>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-5xl scroll-mt-8 px-6 py-20">
          <h2 className="text-center text-3xl font-bold">{t("steps.title")}</h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {stepKeys.map((key) => (
              <li
                key={key}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <span className="font-mono text-sm text-accent">0{key}</span>
                <h3 className="mt-3 text-xl font-semibold">
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="mt-2 text-muted">{t(`steps.${key}.body`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="examples"
          className="mx-auto max-w-5xl scroll-mt-8 px-6 py-20"
        >
          <h2 className="text-center text-3xl font-bold">
            {t("examples.title")}
          </h2>
          <ul className="mx-auto mt-12 flex max-w-2xl flex-col gap-4">
            {exampleKeys.map((key) => (
              <li
                key={key}
                className="rounded-2xl rounded-bl-sm bg-surface px-6 py-4 text-lg shadow-sm ring-1 ring-border"
              >
                {t(`examples.${key}`)}
              </li>
            ))}
          </ul>
        </section>

        <section id="start" className="mx-auto max-w-5xl scroll-mt-8 px-6 py-24">
          <div className="rounded-3xl bg-foreground px-8 py-16 text-center text-background">
            <h2 className="text-3xl font-bold sm:text-4xl">{t("cta.title")}</h2>
            <p className="mx-auto mt-4 max-w-md opacity-70">{t("cta.body")}</p>
            <a
              href="#"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90"
            >
              {t("cta.button")}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted sm:flex-row">
          <p>{tFooter("copyright")}</p>
          <p>{tFooter("tagline")}</p>
        </div>
      </footer>
    </div>
  );
}
