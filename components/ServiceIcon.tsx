import type { ServiceKey } from "@/lib/content";

// 服務的簡單線條圖示（裝飾用）
export default function ServiceIcon({ id }: { id: ServiceKey }) {
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-accent">
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        aria-hidden
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {id === "development" && (
          <>
            <path d="M8 8l-4 4 4 4" />
            <path d="M16 8l4 4-4 4" />
            <path d="M13.5 5l-3 14" />
          </>
        )}
        {id === "cloud" && (
          <path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.2 9.1 4.5 4.5 0 0 0 7 18z" />
        )}
        {id === "consulting" && (
          <>
            <path d="M4 19V5" />
            <path d="M4 19h16" />
            <path d="M8 15l4-4 3 3 5-6" />
          </>
        )}
      </svg>
    </span>
  );
}
