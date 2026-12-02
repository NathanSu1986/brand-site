import Link from "next/link";
import LogoMark from "@/components/Logo";
import { logout } from "@/app/admin/actions";

// 登入後的後台外框：頂部列（品牌、登入帳號、登出）+ 內容
export default function AdminShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="border-b border-border/60 bg-background/80">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
          <Link href="/admin" className="flex items-center gap-2 font-display font-bold">
            <LogoMark className="h-7 w-7" />
            說說後台
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-muted sm:inline">{email}</span>
            <form action={logout}>
              <button
                type="submit"
                className="rounded-full border border-border px-3 py-1.5 hover:border-accent"
              >
                登出
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
    </>
  );
}
