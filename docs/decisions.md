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
| 2026-12-02 | next-intl 4.16.2，語系從 `next/root-params` 讀取（不用舊的 `setRequestLocale`）；保留 `cacheComponents` | next-intl 官方部落格建議 Next 16.3+ 用 root params，並表示與 `cacheComponents` 整合較好；實測 build 通過、`/zh-TW`、`/en` 皆為靜態頁 | 用 `setRequestLocale`（官方標為 legacy）；或關閉 `cacheComponents` |
| 2026-12-02 | 網址一律帶語系前綴（`localePrefix: 'always'`），`/` 依 cookie → 瀏覽器語言 → `zh-TW` 導向 | 符合規格 §5；hreflang 由 proxy 自動加在 HTTP `Link` header | `as-needed`：預設語系不帶前綴（規格未採用） |
| 2026-12-02 | 用 `global.d.ts` 讓 TypeScript 檢查文案 key（以 `zh-TW.json` 為準） | 打錯或漏掉 key 時 `tsc` 直接報錯，減少漏翻 | 不做型別檢查，靠人工比對 |
| 2026-12-02 | 主色 `#6366F1` 不用於一般大小的文字；小字改用強調色 `#22D3EE` 或較亮的靛藍 `#818CF8`（`primary-soft`）；主要 CTA 用規格的漸層底 + 深色 19px 粗體字 | 實測對比：`#6366F1` 在背景上只有 4.19、白字在主色上 4.47，都未達 AA 一般文字 4.5；19px 粗體屬 AA「大字」，門檻 3:1 | 改用較亮的主色（偏離規格色碼）；或 CTA 改純色按鈕 |
| 2026-12-02 | 網站只做深色主題，不跟隨系統的淺色 / 深色設定 | 規格 §6 只定義深色配色 | 另外設計淺色版本 |
| 2026-12-02 | Noto Sans TC 設 `preload: false`，透過 next/font 自架並依 unicode-range 分片 | 中文字體檔很大（全部分片約 4.8 MB）；瀏覽器只會下載頁面實際用到的字，避免拖慢首次載入 | 只用系統內建中文字體（不同裝置字形不一） |
| 2026-12-02 | Footer 標語暫用「把需求說清楚，交給技術實現。」 | 取自規格 §6 對 Logo 的描述；正式標語仍是待確認事項 | — |
| 2026-12-02 | 案例皆為匿名示意內容，卡片與頁面上明確標示「示意案例」 | 規格要求不得編造案例；真實案例仍待確認，標示可避免訪客誤以為是實績 | 不上案例區塊，等真實案例 |
| 2026-12-02 | 隱私權政策先上草稿版，公司名稱、保存期限、資料存放地區、聯絡 Email 以［待確認］標示；頁面註明「草稿，待法務確認」 | 聯絡表單（⑤）會連到 `/privacy`，頁面必須先存在；但法律文字需客戶與法務確認，不能由開發者定案 | 等法務提供全文後才上線 |
| 2026-12-02 | `/contact` 在 ④ 先做頁面骨架（標題與「表單即將開放」），表單在 ⑤ 加入 | 全站 CTA 都連到 `/contact`，避免 ④ 合併後 CTA 都是 404 | ④ 不做 `/contact`，等 ⑤ 一起上 |
| 2026-12-02 | canonical / hreflang 的完整網址取自 `SITE_URL`，未設定時用 Vercel 的 `VERCEL_PROJECT_PRODUCTION_URL` | Preview 網址也會指向正式網域，避免搜尋引擎收錄 Preview；之後綁自訂網域只要設定 `SITE_URL` | 把網址寫死在程式碼裡 |
| 2026-12-02 | 不使用實驗性的 `global-not-found`；不帶語系、且含「.」的不存在網址（例如 `/abc.txt`）顯示 Next.js 預設的英文 404 | 這類網址很少見；`global-not-found` 仍是實驗性功能，需開 experimental 旗標 | 開啟 `experimental.globalNotFound` 做一個品牌版全域 404 |
| 2026-12-03 | 聯絡表單由 Server Action 在伺服器端用 service role 寫入；兩張資料表開啟 RLS 但不給訪客任何 policy，並撤銷 anon 的權限 | 訪客無法繞過網站直接寫入資料庫，honeypot、zod 驗證與次數限制都不會被跳過 | 開放 anon 的 insert policy（瀏覽器直接寫入，較難防灌水） |
| 2026-12-03 | 次數限制與寫入留言放在同一個 Postgres 函式 `submit_contact_message` 內（交易 + advisory lock），只有 service role 能呼叫 | 同一 IP 同時送出多次也不會超過 3 次；兩個動作不會只成功一半 | 在程式裡先查次數再寫入（同時送出時可能超過限制） |
| 2026-12-03 | 只存 IP 的 HMAC-SHA256 雜湊值（以 service role 金鑰為密鑰），送出紀錄超過 1 天自動刪除 | 減少保存的個資；更換金鑰只會讓次數限制重新計算 | 存原始 IP；或另設一個專用密鑰環境變數 |
| 2026-12-03 | 只有 honeypot 被填寫時「假裝成功」，不寫入資料庫 | 不讓機器人知道被擋下 | 回傳錯誤訊息 |
| 2026-12-03 | 「來源頁面」= 訪客進入聯絡頁前最後瀏覽的站內頁面，記在該分頁的 sessionStorage | 站內換頁不會更新 `document.referrer`，無法用它判斷；sessionStorage 關分頁即清除 | 每個 CTA 連結帶 `?from=` 參數（聯絡頁就不能是靜態頁） |
| 2026-12-03 | 表單錯誤訊息由伺服器回傳欄位名稱，文字由前端依語系顯示；表單加 `noValidate`，統一由伺服器驗證 | 錯誤訊息全部走 messages/*.json，中英文一致；關掉 JavaScript 也能送出 | 用瀏覽器內建的驗證提示（文字依瀏覽器語言，不受網站語系控制） |
| 2026-12-03 | 這個 branch 只用 `@supabase/supabase-js`；`@supabase/ssr` 在 feat/admin 需要登入狀態時再安裝 | 表單不需要 cookie 登入狀態；service role client 官方做法就是用 supabase-js | 現在就安裝 `@supabase/ssr` |
| 2026-12-03 | 每筆留言產生追蹤碼 `SS-YYMMDD-XXXX`，在資料庫函式內產生（唯一、重複時自動重產），送出成功後顯示給訪客 | 訪客與管理員都能用同一組號碼回溯留言；隨機碼不會洩漏留言量，也猜不到別人的號碼 | 流水號（可被推算）；直接顯示 UUID（太長、不好唸） |
| 2026-12-03 | 不做公開的追蹤碼查詢頁面 | 只憑號碼就能查看留言，等於把個資交給任何拿到號碼的人 | 追蹤碼 + Email 雙重驗證的查詢頁（之後有需要再評估） |
| 2026-12-03 | 訪客確認信（含追蹤碼）在 feat/contact-notify 實作但預設不啟用，等自訂網域在 Resend 驗證後再開啟 | Resend 未驗證網域時無法寄信給訪客；`vercel.app` 不是我們的網域，無法驗證 | 先購買網域，⑥ 直接啟用確認信 |
| 2026-12-03 | 留言通知信用 Next.js 的 `after()` 在回應訪客之後才寄出 | 規格 §4：寄信失敗或變慢都不能影響訪客；留言已先寫入資料庫，不會遺失 | 在回應前等待寄信完成（Resend 變慢時訪客要等） |
| 2026-12-03 | 寄信帶 Resend idempotency key（`contact-admin/<留言 id>`、`contact-confirm/<留言 id>`） | 同一則留言就算重送，24 小時內也只會寄出一封 | 不處理重複寄送 |
| 2026-12-03 | 管理員通知信只用繁體中文，少量信件文字寫在 `lib/email/contact-notify.ts`；欄位名稱沿用 `messages/zh-TW.json` | CLAUDE.md：後台只做繁中；「文案不寫死」的規則是針對訪客看得到的多語系頁面 | 把管理員信件文字也放進 messages（英文檔得放沒人會看的翻譯） |
| 2026-12-03 | 管理員通知信的 Reply-To 設為留言者的 Email；信中所有訪客輸入都經過 HTML 跳脫，主旨移除換行 | 管理員可直接回覆；避免訪客輸入被當成 HTML 或連結 | 不設 Reply-To，由管理員手動複製 Email |
| 2026-12-03 | 訪客確認信只含姓名、追蹤碼、需求類型與送出時間，不附需求說明原文 | 避免有人填入他人 Email 與廣告文字，把表單當成代寄垃圾信的工具 | 附上完整留言內容 |
| 2026-12-03 | 通知信中的後台連結為 `/admin/messages/<留言 id>`，頁面在 feat/admin 實作 | 先定好網址，⑦ 照這個路徑做 | 只連到 `/admin` 留言列表 |
| 2026-12-03 | 後台用 Supabase Auth 的 Email + 密碼登入；管理員帳號由 Dashboard 建立，並列在 `admins` 資料表 | 不需要設定寄信或登入轉址網址；只有名單內的帳號看得到留言，就算有人註冊了帳號也沒有權限 | Magic link 登入（Supabase 內建寄信額度很低，且要設定轉址網址）；Google 登入 |
| 2026-12-03 | 關閉 Supabase Auth 的公開註冊（Dashboard 設定） | 後台不開放註冊；搭配管理員名單形成兩道防線 | 保持開放註冊，只靠管理員名單 |
| 2026-12-03 | 管理員判斷用 `is_admin()`（security definer）函式，RLS：管理員可讀取全部留言、只能修改 `status` 欄位；不能新增、刪除留言或修改訪客填寫的內容 | 權限檢查在資料庫層，就算網站程式有漏洞也無法越權；欄位層級權限防止竄改留言 | 後台改用 service role 讀寫（略過 RLS，程式出錯就會外洩） |
| 2026-12-03 | 後台每個頁面與 Server Action 都呼叫 `requireAdmin()`（`getClaims()` 驗證登入 + `is_admin()`）；`proxy.ts` 只負責刷新登入狀態與把未登入者導向登入頁 | CLAUDE.md 資安鐵律 #4：權限檢查在伺服器端；官方文件說明伺服器端不可信任 `getSession()` | 只在 proxy 檢查（proxy 被繞過或設定錯誤時就沒有保護） |
| 2026-12-03 | 後台在 `app/admin/`，有自己的根 layout（只做繁中、`noindex`），不經過 next-intl 語系導向 | CLAUDE.md §6：後台只做繁中 | 放在 `app/[locale]/admin`（後台網址會帶語系） |
| 2026-12-03 | 後台使用新版 publishable 金鑰（`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`） | Supabase 官方文件改用 publishable / secret 金鑰，舊版 anon / service_role 金鑰預計 2027 年初停用 | 用舊版 anon 金鑰 |
| 2026-12-03 | 處理狀態變更時，由資料庫 trigger 自動記錄 `status_updated_at` | 不依賴程式記得填；管理員也無法竄改這個時間 | 由程式在更新時一起寫入 |
| 2026-12-02 | 執行期套件與 Supabase CLI 版本固定（`package.json` 不用 `^`）；create-next-app 預設的型別與 lint 工具維持 `^` | 避免重新安裝時自動升級，造成「昨天還能 build、今天不行」 | 用 `^` 允許小版本自動升級 |
| 2026-12-02 | 版權年份寫在 messages（`© 2026`），不在頁面用 `new Date()` | `cacheComponents` 開啟時，`new Date()` 會讓預先產生靜態頁的 build 失敗 | 把 Footer 包成動態區塊（多一次伺服器運算） |
| 2026-12-03 | 字體設定集中在 `lib/fonts.ts`，官網與後台共用 | 後台有自己的根 layout，兩邊都需要相同字體 | 各自在 layout 裡設定 |
| 2026-12-03 | `proxy.ts` 的 `matcher` 字串裡，「排除含 `.` 的路徑」那段在原始碼中必須是 `.*\\..*`（兩個反斜線）；修改 proxy 後檢查 `.next/server/functions-config-manifest.json` 的 `originalSource` | feat/admin 開發時曾少一個反斜線，`.` 變成「任意字元」，除了首頁以外所有網址都不經過 proxy，而 build 不會報錯；已在合併前修正 | — |
| 2026-12-03 | `NEXT_PUBLIC_` 開頭的環境變數在 build 時就寫進程式；在 Vercel 新增或修改後必須 Redeploy | 只改設定不重新部署，網站仍會用舊值（或空值） | — |
| 2026-12-03 | Supabase CLI：`login` 由 PM 在自己的終端機執行；`db push` 一律先 `--dry-run`；管理員名單用 `supabase db query --remote` 加入（資料變更，不是 schema 變更） | CLI 在 AI 助手的非互動環境無法開瀏覽器登入；dry-run 避免套用錯的檔案；不在 Dashboard 手動改 schema（CLAUDE.md §4） | 在 Dashboard 的 SQL Editor 手動執行 |
| 2026-12-03 | 沒有 Docker，migration 套用前先用 PGlite（在 Node 裡執行的 Postgres）驗證 RLS 與函式；完整送出流程用模擬的 Supabase / Resend API 測試 | 在碰到正式資料庫前就能發現權限錯誤；測試不會真的寄信 | 安裝 Docker 跑 `supabase start` 本機環境 |
| 2026-12-03 | 刪除 `.next` 之後，先跑 `npx next typegen` 再跑 `npx tsc --noEmit` | `PageProps`、`LayoutProps` 等型別由 Next.js 產生，沒有產生前 `tsc` 會報找不到型別 | — |
| 2026-12-03 | 2027 年初之前，把 `SUPABASE_SERVICE_ROLE_KEY` 的值從舊版 service_role 金鑰換成新版 secret 金鑰（`sb_secret_`） | Supabase 預計 2027 年初停用舊版金鑰，屆時聯絡表單會無法送出；更換金鑰會讓送出次數限制重新計算（無其他影響） | 等停用通知再處理 |
| 2026-12-03 | 把這個專案整理成獨立的 starter template（`nextjs-starter`），本專案保持不變 | 本專案是正式上線的網站，不能移除品牌內容；範本另開 repo、另起 git 歷史，不帶入品牌內容與個人資料 | 在本專案的 branch 上做範本 |
