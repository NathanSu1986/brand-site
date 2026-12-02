import { useTranslations } from "next-intl";
import type { CaseKey } from "@/lib/content";

const fields = ["challenge", "solution", "result"] as const;

// 案例卡片：產業、挑戰、解法、成果（規格 §2）。目前皆為示意內容，卡片上會標示。
export default function CaseCard({ id }: { id: CaseKey }) {
  const t = useTranslations("Cases");
  const tCommon = useTranslations("Common");

  return (
    <article className="card flex h-full flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-accent">
          <span className="sr-only">{t("labels.industry")} </span>
          {t(`items.${id}.industry`)}
        </p>
        <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-muted">
          {tCommon("illustrative")}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold">{t(`items.${id}.title`)}</h3>
      <dl className="mt-5 space-y-4 text-sm">
        {fields.map((field) => (
          <div key={field}>
            <dt className="font-mono text-xs tracking-wider text-primary-soft uppercase">
              {t(`labels.${field}`)}
            </dt>
            <dd className="mt-1 text-muted">{t(`items.${id}.${field}`)}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
