import Link from "next/link";

export default function AdminNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-2xl font-bold">找不到這則留言或頁面</h1>
      <Link href="/admin" className="btn-secondary mt-8">
        回到留言列表
      </Link>
    </main>
  );
}
