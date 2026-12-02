import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { formatTaipei, isStatus } from "@/lib/admin/labels";
import { budgets, inquiryTypes } from "@/lib/validations/contact";
import AdminShell from "@/components/admin/AdminShell";
import StatusBadge from "@/components/admin/StatusBadge";
import StatusForm from "@/components/admin/StatusForm";

export const metadata: Metadata = { title: "留言內容" };

type Params = PageProps<"/admin/messages/[id]">["params"];

export default function MessagePage({ params }: PageProps<"/admin/messages/[id]">) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-muted">載入中…</p>}>
      <MessageDetail params={params} />
    </Suspense>
  );
}

async function MessageDetail({ params }: { params: Params }) {
  const { supabase, email } = await requireAdmin();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const { data: m, error } = await supabase
    .from("contact_messages")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`讀取留言失敗：${error.message}`);
  if (!m) notFound();

  const t = await getTranslations({ locale: "zh-TW", namespace: "Contact.form" });
  const inquiry = (inquiryTypes as readonly string[]).includes(m.inquiry_type)
    ? t(`inquiryTypes.${m.inquiry_type as (typeof inquiryTypes)[number]}`)
    : m.inquiry_type;
  const budget =
    m.budget && (budgets as readonly string[]).includes(m.budget)
      ? t(`budgets.${m.budget as (typeof budgets)[number]}`)
      : "—";

  const replyHref = `mailto:${m.email}?subject=${encodeURIComponent(
    `Re: [說說] 你的留言（追蹤碼 ${m.tracking_code}）`,
  )}`;

  const fields: [string, React.ReactNode][] = [
    ["送出時間", `${formatTaipei(m.created_at)}（台灣時間）`],
    [t("fields.name"), m.name],
    [t("fields.company"), m.company ?? "—"],
    [
      t("fields.email"),
      <a key="email" href={replyHref} className="text-accent underline-offset-4 hover:underline">
        {m.email}
      </a>,
    ],
    [t("fields.phone"), m.phone ?? "—"],
    [t("fields.inquiryType"), inquiry],
    [t("fields.budget"), budget],
    ["語系", m.locale],
    ["來源頁面", m.source_page ?? "—"],
    ["狀態更新時間", formatTaipei(m.status_updated_at)],
  ];

  return (
    <AdminShell email={email}>
      <Link href="/admin" className="text-sm text-muted hover:text-accent">
        ← 回到留言列表
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <h1 className="font-mono text-2xl font-bold">{m.tracking_code}</h1>
        <StatusBadge status={m.status} />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <dl className="grid gap-x-6 gap-y-3 rounded-xl border border-border bg-surface/60 p-6 sm:grid-cols-[8rem_1fr]">
            {fields.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="break-words">{value}</dd>
              </div>
            ))}
          </dl>

          <section aria-labelledby="message-heading">
            <h2 id="message-heading" className="text-lg font-semibold">
              {t("fields.message")}
            </h2>
            <p className="mt-3 rounded-xl border border-border bg-surface/60 p-6 leading-relaxed whitespace-pre-wrap break-words">
              {m.message}
            </p>
          </section>
        </div>

        <aside className="h-fit space-y-6 rounded-xl border border-border bg-surface/60 p-6">
          {isStatus(m.status) && <StatusForm id={m.id} status={m.status} />}
          <a href={replyHref} className="btn-secondary w-full text-sm">
            用 Email 回覆
          </a>
        </aside>
      </div>
    </AdminShell>
  );
}
