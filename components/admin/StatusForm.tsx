"use client";

import { useActionState } from "react";
import { updateStatus, type StatusFormState } from "@/app/admin/actions";
import { statusLabels, statuses, type Status } from "@/lib/admin/labels";

// 修改處理狀態（新進／已聯繫／已結案）
export default function StatusForm({ id, status }: { id: string; status: Status }) {
  const [state, formAction, pending] = useActionState<StatusFormState, FormData>(
    updateStatus,
    { result: "idle", attempt: 0 },
  );

  return (
    <form action={formAction} className="flex flex-wrap items-end gap-3">
      <input type="hidden" name="id" value={id} />
      <div>
        <label htmlFor="status" className="text-sm font-medium">
          處理狀態
        </label>
        <select
          id="status"
          name="status"
          defaultValue={status}
          key={status}
          className="mt-2 block rounded-lg border border-border bg-background/60 px-4 py-2.5 text-foreground focus-visible:border-accent"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {statusLabels[s]}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full border border-primary/60 bg-primary/15 px-5 py-2.5 text-sm font-medium hover:border-accent disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "儲存中…" : "儲存"}
      </button>
      <p role="status" aria-live="polite" className="w-full text-sm">
        {state.result === "saved" && <span className="text-accent">已儲存。</span>}
        {state.result === "error" && (
          <span className="text-red-300">儲存失敗，請重新整理頁面後再試。</span>
        )}
      </p>
    </form>
  );
}
