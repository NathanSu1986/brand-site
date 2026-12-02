import { notFound } from "next/navigation";

// 讓 /zh-TW/不存在的網址 也顯示語系內的 404 頁（next-intl 官方建議做法）
export default function CatchAllPage() {
  notFound();
}
