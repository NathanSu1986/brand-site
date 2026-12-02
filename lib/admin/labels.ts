// 後台只做繁體中文（CLAUDE.md §6），處理狀態的名稱放在這裡。
// 需求類型、預算範圍、欄位名稱沿用 messages/zh-TW.json 的表單文案。
export const statuses = ["new", "contacted", "closed"] as const;
export type Status = (typeof statuses)[number];

export const statusLabels: Record<Status, string> = {
  new: "新進",
  contacted: "已聯繫",
  closed: "已結案",
};

export function isStatus(value: unknown): value is Status {
  return (statuses as readonly unknown[]).includes(value);
}

// 資料庫以 UTC 儲存，顯示時轉台灣時間（CLAUDE.md §4）
export function formatTaipei(iso: string | null) {
  if (!iso) return "—";
  return new Intl.DateTimeFormat("zh-TW", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}
