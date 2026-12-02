# CLAUDE.md — 專案工作規範（Starter Kit v0.1）

> 這份文件是給 Claude Code 讀的「團隊規範」。每個新專案都要複製一份，並更新「專案資訊」區塊。
> 我是產品經理（PM），不是全職工程師：請用繁體中文說明你做了什麼、為什麼這樣做，必要時解釋技術名詞。

## 1. 專案資訊（每個專案都要改）
- 專案名稱：說說_官方網站
- 客戶 / 業態：資訊服務商
- 核心使用者：訪客（瀏覽網站、送出聯絡表單）；網站管理員（登入 /admin 後台查看與處理留言）
- 一句話目標：讓潛在客戶認識品牌並留下聯絡資訊
- 正式網址：https://brand-site-chi-one.vercel.app（main branch）
- Staging 網址：Vercel Preview（每個非 main branch 自動產生一個網址）
- **產品規格：見 `docs/site-spec.md`（頁面、表單、通知、品牌視覺、語系）。開發任何功能前請先讀這份文件。**

## 2. 標準技術堆疊（未經我同意不得更換或新增大型套件）
- Framework：Next.js（App Router）+ TypeScript（strict mode）
- 樣式：Tailwind CSS
- 資料庫 / Auth / Storage：Supabase（Postgres），前後端都透過 `@supabase/ssr`
- 部署：Vercel（main branch = production，其他 branch = preview）
- 寄信：Resend
- 多語系：next-intl
- 金流（需要時）：綠界 ECPay，一律先在 sandbox 開發
- LINE（需要時）：LIFF + LINE Login + Messaging API
- 新增任何 npm 套件前，先說明用途與替代方案，等我同意
- **如果發現專案實際使用的框架或套件與本節不一致，先停下來回報差異，等我決定，不要自行改動。**

## 3. 資安鐵律（違反任何一條都視為 bug）
1. 每一張資料表都必須開啟 Row Level Security（RLS），並寫好明確的 policy。
2. `SUPABASE_SERVICE_ROLE_KEY` 和任何 secret 只能在伺服器端使用，絕不能出現在 client component，或帶有 `NEXT_PUBLIC_` 前綴的變數中。
3. `.env*` 檔案絕不 commit；新增環境變數時，同步更新 `.env.example`（只放變數名稱，不放值）。
4. 所有權限檢查都必須在伺服器端執行（Server Action / Route Handler / RLS），不能只做在前端。
5. 使用者輸入一律在伺服器端驗證（使用 zod）。
6. 金流和 Webhook 必須驗證簽章（CheckMacValue），並且具備冪等性：同一筆通知重複送達時，不能重複入帳。

## 4. 資料庫規則
- Schema 變更一律透過 migration：`supabase migration new <名稱>`，不得直接在正式環境的 Dashboard 手動修改。
- 時間欄位用 `timestamptz` 以 UTC 儲存，顯示時轉成 Asia/Taipei。
- 金額用整數（新台幣，單位：元），不得使用浮點數。
- 會刪除或修改既有資料的 migration，執行前必須先提醒我備份。

## 5. 工作方式
- **Branch 流程：不得直接修改或 push main。** 每個功能都開一個新 branch（命名：`feat/<功能>`、`fix/<問題>`），推上 GitHub 後用 Vercel Preview 網址驗證，我確認沒問題後才合併到 main。
- 動手前先規劃：任何超過一個檔案的修改，都要先列出計畫（會動哪些檔案、資料表、風險），等我確認再開始。
- 小步前進：一次只做一個功能，完成後提醒我 commit，並建議 commit message。
- 宣稱「完成」之前，必須先跑過以下指令且全部通過：
  - `npm run lint`
  - `npx tsc --noEmit`
  - `npm run build`
- 完成後用三點說明：①改了什麼 ②我要怎麼手動驗證 ③有沒有已知限制或風險。
- 不確定第三方 API（LIFF、綠界等）的用法時，直接說不確定，並請我提供官方文件，不要猜。
- 遇到相同錯誤修了兩次還沒好，就停下來，說明你的判斷，不要一直重試。

## 6. 目錄慣例
- `app/[locale]/`：頁面與路由（多語系）
- `app/admin/`：後台（必須驗證管理員身分；後台只做繁中，不需多語系）
- `messages/zh-TW.json`、`messages/en.json`：多語系文案
- `lib/supabase/`：Supabase client（server / client 分開）
- `lib/validations/`：zod schema
- `supabase/migrations/`：資料庫 migration
- `docs/`：產品規格（`site-spec.md`）、決策紀錄（`decisions.md`）與交接文件

## 7. 上線前檢查清單（每次部署 production 前都要逐項確認）
- [ ] 所有資料表的 RLS 都已開啟，並用「非管理員帳號」實測過看不到別人的資料
- [ ] Vercel 的 Production 環境變數都已設定，且沒有 secret 外洩到前端
- [ ] Supabase 備份已開啟
- [ ] 隱私權政策頁面已上線（只要有蒐集個資就需要）
- [ ] 中英文頁面都檢查過，沒有漏翻或寫死在程式碼裡的文字
- [ ] 網域、Vercel、Supabase、金流帳號的擁有者都是客戶，我只有協作權限

## 8. 決策紀錄
重要的技術決策寫進 `docs/decisions.md`，格式：日期｜決策｜原因｜替代方案。
