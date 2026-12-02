-- 聯絡表單（規格 §3）：留言資料表 + IP 送出次數限制
-- 只新增資料表與函式，不會修改或刪除既有資料。

-- ─────────────────────────────────────────────
-- 1. 留言
-- ─────────────────────────────────────────────
create table public.contact_messages (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),  -- UTC 儲存，顯示時轉 Asia/Taipei
  name         text not null check (char_length(name) between 1 and 50),
  company      text check (char_length(company) <= 100),
  email        text not null check (char_length(email) <= 254),
  phone        text check (phone ~ '^[0-9+ -]{0,20}$'),
  inquiry_type text not null check (
    inquiry_type in ('development', 'cloud', 'consulting', 'partnership', 'other')
  ),
  budget       text check (
    budget in ('undecided', 'under_300k', '300k_1m', 'over_1m')
  ),
  message      text not null check (char_length(message) between 1 and 2000),
  locale       text not null check (locale in ('zh-TW', 'en')),
  source_page  text check (char_length(source_page) <= 200),
  status       text not null default 'new' check (
    status in ('new', 'contacted', 'closed')
  )
);

comment on table public.contact_messages is '官網聯絡表單留言（規格 §3）';
comment on column public.contact_messages.source_page is '訪客進入聯絡頁之前所在的站內頁面路徑';

create index contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

-- RLS 開啟、不建立任何 policy：anon / authenticated 角色無法讀寫。
-- 網站只透過伺服器端的 service role 寫入；管理員讀取的 policy 在 feat/admin 加入。
alter table public.contact_messages enable row level security;

-- ─────────────────────────────────────────────
-- 2. 送出次數紀錄（只存 IP 的雜湊值，不存原始 IP）
-- ─────────────────────────────────────────────
create table public.contact_rate_limits (
  id         bigint generated always as identity primary key,
  ip_hash    text not null,
  created_at timestamptz not null default now()
);

comment on table public.contact_rate_limits is '聯絡表單送出紀錄，用於同一 IP 10 分鐘 3 次的限制；超過 1 天的紀錄會自動清除';

create index contact_rate_limits_ip_hash_created_at_idx
  on public.contact_rate_limits (ip_hash, created_at desc);

-- RLS 開啟、不建立任何 policy：只有 service role 能存取
alter table public.contact_rate_limits enable row level security;

-- 權限：明確列出，不依賴專案的預設權限設定
--   訪客（anon）對兩張表都沒有任何權限；登入者（authenticated）對送出紀錄也沒有權限。
--   管理員讀取 / 更新留言的權限與 policy 在 feat/admin 加入。
revoke all on public.contact_messages from anon;
revoke all on public.contact_rate_limits from anon, authenticated;
grant select, insert, update, delete on public.contact_messages to service_role;
grant select, insert, delete on public.contact_rate_limits to service_role;

-- ─────────────────────────────────────────────
-- 3. 送出留言：檢查次數限制 + 寫入，在同一個交易內完成
-- ─────────────────────────────────────────────
-- 回傳：成功時為新留言的 id；超過次數限制時為 null。
create function public.submit_contact_message(
  p_ip_hash      text,
  p_name         text,
  p_company      text,
  p_email        text,
  p_phone        text,
  p_inquiry_type text,
  p_budget       text,
  p_message      text,
  p_locale       text,
  p_source_page  text
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_recent int;
  v_id     uuid;
begin
  -- 同一個 IP 同時送出多次時排隊處理，避免兩個請求同時通過檢查
  perform pg_advisory_xact_lock(hashtext('contact_rate_limit:' || p_ip_hash));

  select count(*) into v_recent
  from public.contact_rate_limits
  where ip_hash = p_ip_hash
    and created_at > now() - interval '10 minutes';

  if v_recent >= 3 then
    return null;
  end if;

  insert into public.contact_rate_limits (ip_hash) values (p_ip_hash);

  insert into public.contact_messages (
    name, company, email, phone, inquiry_type, budget,
    message, locale, source_page
  ) values (
    p_name, p_company, p_email, p_phone, p_inquiry_type, p_budget,
    p_message, p_locale, p_source_page
  )
  returning id into v_id;

  -- 順手清掉超過 1 天的送出紀錄，不長期保留 IP 雜湊
  delete from public.contact_rate_limits
  where created_at < now() - interval '1 day';

  return v_id;
end;
$$;

-- 只有伺服器端的 service role 可以呼叫；訪客拿到公開金鑰也無法直接呼叫
revoke execute on function public.submit_contact_message(
  text, text, text, text, text, text, text, text, text, text
) from public, anon, authenticated;

grant execute on function public.submit_contact_message(
  text, text, text, text, text, text, text, text, text, text
) to service_role;
