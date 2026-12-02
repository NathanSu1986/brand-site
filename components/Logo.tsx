import { useId } from "react";

// 暫用 Logo：對話框裡放程式碼括號 </>（規格 §6）。
// 純裝飾，文字品牌名稱由外層提供，所以 aria-hidden。
export default function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366F1" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <path
        d="M8 3h16a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6H15l-6 5v-5H8a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6z"
        fill={`url(#${gradientId})`}
      />
      <g
        fill="none"
        stroke="#0B1220"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="11.5,10 8.5,13.5 11.5,17" />
        <line x1="17.5" y1="9.5" x2="14.5" y2="17.5" />
        <polyline points="20.5,10 23.5,13.5 20.5,17" />
      </g>
    </svg>
  );
}
