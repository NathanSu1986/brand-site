"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export const LAST_PAGE_KEY = "shuoshuo:lastPage";

// 記錄訪客最後瀏覽的站內頁面（聯絡頁除外），聯絡表單送出時當作「來源頁面」。
// 只存在這個分頁的 sessionStorage，關掉分頁就清除。
export default function SourcePageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (/\/contact\/?$/.test(pathname)) return;
    try {
      sessionStorage.setItem(LAST_PAGE_KEY, pathname);
    } catch {
      // 瀏覽器禁止 sessionStorage 時略過，來源頁面就不記錄
    }
  }, [pathname]);

  return null;
}
