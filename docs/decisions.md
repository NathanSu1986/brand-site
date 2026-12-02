# 決策紀錄

格式：日期｜決策｜原因｜替代方案

| 日期 | 決策 | 原因 | 替代方案 |
|---|---|---|---|
| 2026-12-02 | 不使用 `src/` 資料夾，程式碼放在專案根目錄（`app/`、`lib/`、`messages/`…），`@/*` 路徑別名指向根目錄 | 與 CLAUDE.md「目錄慣例」一致；CLAUDE.md 是跨專案共用範本，讓專案配合範本 | 保留 `src/`，改寫 CLAUDE.md 的目錄慣例 |
| 2026-12-02 | MVP 不接 Sentry 錯誤監控，並從 CLAUDE.md 上線前檢查清單移除該項 | 降低 MVP 範圍；Sentry 不在標準技術堆疊內 | MVP 就接 `@sentry/nextjs`；或只依賴 Vercel 內建的 log |
| 2026-12-02 | 同意安裝 `next-intl`、`@supabase/supabase-js`、`@supabase/ssr`、`zod`、`resend`、`supabase`（CLI，devDependency），於對應功能 branch 安裝 | 皆為 CLAUDE.md 標準堆疊或規範要求的工具 | — |
| 2026-12-02 | MVP 拆成 7 個 branch 依序開發：`chore/project-setup` → `feat/i18n` → `feat/brand-layout` → `feat/static-pages` → `feat/contact-form` → `feat/contact-notify` → `feat/admin` | 先打地基（語系、外觀），再做內容，最後做牽涉個資與權限的功能；每個 branch 可在 Vercel Preview 單獨驗證 | 合併成較少但較大的 branch |
| 2026-12-02 | 暫時保留 Next.js 16 預設開啟的 `cacheComponents` | 這是 Next.js 16 的預設與建議做法 | 若與 next-intl 或 `@supabase/ssr` 不相容，關閉 `cacheComponents` 並在此補記 |
| 2026-12-02 | 聯絡表單的 IP 送出次數限制（10 分鐘 3 次），用 Supabase 資料表記錄 | 不需要新增套件或外部服務 | Upstash Redis 等專用限流服務（需新增套件） |
| 2026-12-02 | 路由攔截檔使用 `proxy.ts`（不是 `middleware.ts`） | Next.js 16 已將 `middleware` 更名為 `proxy`，舊名稱已棄用 | — |
