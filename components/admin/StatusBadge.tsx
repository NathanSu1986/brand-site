import { isStatus, statusLabels } from "@/lib/admin/labels";

const styles = {
  new: "border-accent/60 bg-accent/10 text-accent",
  contacted: "border-primary-soft/60 bg-primary-soft/10 text-primary-soft",
  closed: "border-border bg-surface text-muted",
} as const;

export default function StatusBadge({ status }: { status: string }) {
  if (!isStatus(status)) return <span>{status}</span>;
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${styles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
