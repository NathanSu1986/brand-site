const steps = [
  {
    title: "說出你的想法",
    body: "像跟朋友聊天一樣，描述你想要的網站或服務：給誰用、要做什麼。",
  },
  {
    title: "看它即時成形",
    body: "說說把你的話轉成畫面與功能，邊看邊說，想改哪裡就說哪裡。",
  },
  {
    title: "一鍵上線分享",
    body: "滿意了就發布，得到屬於你的網址，馬上傳給朋友或客人。",
  },
];

const examples = [
  "「幫我做一個咖啡店的訂位頁，週一公休。」",
  "「我想要一個收集活動報名的表單，額滿就自動關閉。」",
  "「做一個介紹我攝影作品的個人網站，風格簡單一點。」",
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2 text-lg font-bold">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm text-white"
          >
            說
          </span>
          說說
        </a>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <a href="#how" className="hidden hover:text-foreground sm:inline">
            怎麼運作
          </a>
          <a href="#examples" className="hidden hover:text-foreground sm:inline">
            範例
          </a>
          <a
            href="#start"
            className="rounded-full bg-foreground px-4 py-2 font-medium text-background hover:opacity-90"
          >
            開始說說
          </a>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 text-center sm:pt-28">
          <p className="mb-6 inline-block rounded-full border border-border px-4 py-1 text-sm text-muted">
            不用寫程式，從一句話開始
          </p>
          <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-6xl">
            用說話，創造
            <br />
            <span className="text-accent">屬於你自己</span>的網站或服務
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            你負責說出想法，說說負責把它做出來。從點子到上線，只差一段對話。
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#start"
              className="rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90"
            >
              免費開始
            </a>
            <a
              href="#how"
              className="rounded-full border border-border px-8 py-3 font-medium hover:bg-surface"
            >
              看看怎麼運作
            </a>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-5xl scroll-mt-8 px-6 py-20">
          <h2 className="text-center text-3xl font-bold">三步驟，把話變成作品</h2>
          <ol className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="examples"
          className="mx-auto max-w-5xl scroll-mt-8 px-6 py-20"
        >
          <h2 className="text-center text-3xl font-bold">你可以這樣說</h2>
          <ul className="mx-auto mt-12 flex max-w-2xl flex-col gap-4">
            {examples.map((text) => (
              <li
                key={text}
                className="rounded-2xl rounded-bl-sm bg-surface px-6 py-4 text-lg shadow-sm ring-1 ring-border"
              >
                {text}
              </li>
            ))}
          </ul>
        </section>

        <section id="start" className="mx-auto max-w-5xl scroll-mt-8 px-6 py-24">
          <div className="rounded-3xl bg-foreground px-8 py-16 text-center text-background">
            <h2 className="text-3xl font-bold sm:text-4xl">
              你的下一個點子，說說看？
            </h2>
            <p className="mx-auto mt-4 max-w-md opacity-70">
              現在就開始，第一個作品免費。
            </p>
            <a
              href="#"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-medium text-white hover:opacity-90"
            >
              開始說說
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted sm:flex-row">
          <p>© 2026 說說</p>
          <p>用說話創造屬於你自己的網站或服務</p>
        </div>
      </footer>
    </div>
  );
}
