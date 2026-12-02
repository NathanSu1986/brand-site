import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { requireAdmin } from "@/lib/admin/auth";
import { formatTaipei, isStatus, statusLabels, statuses } from "@/lib/admin/labels";
import { inquiryTypes } from "@/lib/validations/contact";
import AdminShell from "@/components/admin/AdminShell";
import StatusBadge from "@/components/admin/StatusBadge";

export const metadata: Metadata = { title: "留言列表" };

const PAGE_SIZE = 20;

type SearchParams = PageProps<"/admin">["searchParams"];

// 搜尋字串只保留文字、數字與 Email 常見符號，避免破壞資料庫查詢語法；空白當作萬用字元
function toSearchPattern(q: string) {
  return q
    .trim()
    .slice(0, 100)
    .replace(/[^\p{L}\p{N}@._+\-\s]/gu, "")
    .replace(/\s+/g, "*");
}

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function AdminHomePage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-muted">載入中…</p>}>
      <MessageList searchParams={searchParams} />
    </Suspense>
  );
}

async function MessageList({ searchParams }: { searchParams: SearchParams }) {
  const { supabase, email } = await requireAdmin();
  const sp = await searchParams;

  const statusParam = first(sp.status);
  const status = isStatus(statusParam) ? statusParam : "all";
  const q = first(sp.q) ?? "";
  const page = Math.max(1, Number.parseInt(first(sp.page) ?? "1", 10) || 1);

  let query = supabase
    .from("contact_messages")
    .select("id, created_at, tracking_code, name, company, inquiry_type, status", {
      count: "exact",
    })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  if (status !== "all") query = query.eq("status", status);
  const pattern = toSearchPattern(q);
  if (pattern) {
    query = query.or(
      ["tracking_code", "name", "email", "company"]
        .map((col) => `${col}.ilike.*${pattern}*`)
        .join(","),
    );
  }

  const { data: rows, count, error } = await query;
  if (error) throw new Error(`讀取留言失敗：${error.message}`);

  const t = await getTranslations({ locale: "zh-TW", namespace: "Contact.form" });
  const inquiryLabel = (v: string) =>
    (inquiryTypes as readonly string[]).includes(v)
      ? t(`inquiryTypes.${v as (typeof inquiryTypes)[number]}`)
      : v;

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // 產生保留目前篩選條件的網址
  const href = (next: { status?: string; page?: number }) => {
    const params = new URLSearchParams();
    const s = next.status ?? status;
    if (s !== "all") params.set("status", s);
    if (q) params.set("q", q);
    const p = next.page ?? 1;
    if (p > 1) params.set("page", String(p));
    const str = params.toString();
    return str ? `/admin?${str}` : "/admin";
  };

  const tabs = [["all", "全部"] as const, ...statuses.map((s) => [s, statusLabels[s]] as const)];

  return (
    <AdminShell email={email}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-2xl font-bold">留言列表</h1>
        <form action="/admin" className="flex gap-2">
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <label htmlFor="q" className="sr-only">
            搜尋追蹤碼、姓名、Email 或公司
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="追蹤碼、姓名、Email、公司"
            className="w-64 rounded-lg border border-border bg-background/60 px-3 py-2 text-sm placeholder:text-muted focus-visible:border-accent"
          />
          <button
            type="submit"
            className="rounded-lg border border-border px-4 py-2 text-sm hover:border-accent"
          >
            搜尋
          </button>
        </form>
      </div>

      <nav aria-label="依處理狀態篩選" className="mt-6 flex flex-wrap gap-2">
        {tabs.map(([value, label]) => (
          <Link
            key={value}
            href={href({ status: value })}
            aria-current={status === value ? "page" : undefined}
            className="rounded-full border border-border px-4 py-1.5 text-sm text-muted hover:border-accent aria-[current=page]:border-accent aria-[current=page]:text-foreground"
          >
            {label}
          </Link>
        ))}
      </nav>

      <p className="mt-6 text-sm text-muted" aria-live="polite">
        共 {total} 則{q && `，搜尋「${q}」`}
      </p>

      {rows && rows.length > 0 ? (
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-surface text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">送出時間</th>
                <th scope="col" className="px-4 py-3 font-medium">追蹤碼</th>
                <th scope="col" className="px-4 py-3 font-medium">姓名／公司</th>
                <th scope="col" className="px-4 py-3 font-medium">需求類型</th>
                <th scope="col" className="px-4 py-3 font-medium">處理狀態</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((m) => (
                <tr key={m.id} className="hover:bg-surface/60">
                  <td className="px-4 py-3 whitespace-nowrap text-muted">
                    {formatTaipei(m.created_at)}
                  </td>
                  <td className="px-4 py-3 font-mono whitespace-nowrap">
                    <Link
                      href={`/admin/messages/${m.id}`}
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {m.tracking_code}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    {m.name}
                    {m.company && <span className="block text-xs text-muted">{m.company}</span>}
                  </td>
                  <td className="px-4 py-3">{inquiryLabel(m.inquiry_type)}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={m.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-3 rounded-xl border border-border p-10 text-center text-muted">
          沒有符合條件的留言。
        </p>
      )}

      {totalPages > 1 && (
        <nav aria-label="分頁" className="mt-6 flex items-center justify-between text-sm">
          {page > 1 ? (
            <Link href={href({ page: page - 1 })} className="hover:text-accent">
              ← 上一頁
            </Link>
          ) : (
            <span />
          )}
          <span className="text-muted">
            第 {page} / {totalPages} 頁
          </span>
          {page < totalPages ? (
            <Link href={href({ page: page + 1 })} className="hover:text-accent">
              下一頁 →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </AdminShell>
  );
}
