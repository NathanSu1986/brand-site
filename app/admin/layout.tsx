import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

// 後台的根 layout：只做繁體中文，不經過多語系（CLAUDE.md §6）。
export const metadata: Metadata = {
  title: { template: "%s｜說說後台", default: "說說後台" },
  // 後台不讓搜尋引擎收錄
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="zh-TW" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
