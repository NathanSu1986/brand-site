import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import LogoMark from "@/components/Logo";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "登入" };

// 被 requireAdmin 擋下（帳號不在管理員名單）時，網址會帶 ?error=forbidden
async function LoginFormWithError({
  searchParams,
}: {
  searchParams: PageProps<"/admin/login">["searchParams"];
}) {
  const { error } = await searchParams;
  return <LoginForm initialError={error === "forbidden" ? "forbidden" : undefined} />;
}

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-6 py-16">
      <div className="mb-8 flex items-center gap-2.5 font-display text-lg font-bold">
        <LogoMark />
        說說後台
      </div>
      <h1 className="text-2xl font-bold">管理員登入</h1>
      <div className="mt-8">
        <Suspense fallback={<LoginForm />}>
          <LoginFormWithError searchParams={searchParams} />
        </Suspense>
      </div>
      <Link href="/" className="mt-10 text-sm text-muted underline-offset-4 hover:underline">
        ← 回到官網
      </Link>
    </main>
  );
}
