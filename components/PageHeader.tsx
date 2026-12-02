// 內頁頂部：小標籤 + 標題 + 引言
export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="mx-auto max-w-3xl px-6 pt-20 pb-12 text-center motion-safe:animate-fade-up sm:pt-28">
      <p className="font-mono text-xs tracking-widest text-accent uppercase">
        {eyebrow}
      </p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      {intro && <p className="mt-6 text-lg text-muted">{intro}</p>}
    </header>
  );
}
