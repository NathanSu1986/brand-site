import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

// 注意：首頁內容（區塊與文案）會在 feat/static-pages 依規格 §2 重做；
// 這個 branch 只套用新的品牌外觀。
const stepKeys = ["1", "2", "3"] as const;
const exampleKeys = ["1", "2", "3"] as const;

export default function Home() {
  const t = useTranslations("Home");

  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-24 pb-24 text-center sm:pt-32">
        <p className="mb-6 inline-block rounded-full border border-border bg-surface/60 px-4 py-1 font-mono text-xs tracking-wide text-accent motion-safe:animate-fade-up">
          {t("hero.badge")}
        </p>
        <h1 className="text-4xl leading-tight font-bold tracking-tight motion-safe:animate-fade-up sm:text-6xl">
          {t("hero.titleLine1")}
          <br />
          {t.rich("hero.titleLine2", {
            accent: (chunks) => <span className="text-gradient">{chunks}</span>,
          })}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted motion-safe:animate-fade-up">
          {t("hero.subtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 motion-safe:animate-fade-up sm:flex-row">
          <Link href="/contact" className="btn-primary">
            {t("hero.primaryCta")}
          </Link>
          <a href="#how" className="btn-secondary">
            {t("hero.secondaryCta")}
          </a>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-20">
        <h2 className="text-center text-3xl font-bold">{t("steps.title")}</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-3">
          {stepKeys.map((key) => (
            <li key={key} className="card p-6">
              <span className="font-mono text-sm text-accent">0{key}</span>
              <h3 className="mt-3 text-xl font-semibold">
                {t(`steps.${key}.title`)}
              </h3>
              <p className="mt-2 text-muted">{t(`steps.${key}.body`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold">{t("examples.title")}</h2>
        <ul className="mx-auto mt-12 flex max-w-2xl flex-col gap-4">
          {exampleKeys.map((key) => (
            <li key={key} className="card rounded-bl-sm px-6 py-4 text-lg">
              {t(`examples.${key}`)}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-20">
        <div className="card relative overflow-hidden px-8 py-16 text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
          />
          <h2 className="relative text-3xl font-bold sm:text-4xl">
            {t("cta.title")}
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-muted">
            {t("cta.body")}
          </p>
          <Link href="/contact" className="btn-primary relative mt-8">
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </>
  );
}
