-- 後台（規格 §4）：管理員名單 + 管理員讀取留言、修改處理狀態的權限
-- 只新增資料表、欄位、函式與 policy，不會修改或刪除既有資料。

-- ─────────────────────────────────────────────
-- 1. 管理員名單
-- ─────────────────────────────────────────────
-- 只有列在這張表裡的 Supabase Auth 帳號才是管理員。
-- 新增管理員：先在 Supabase Dashboard → Authentication 建立帳號，再把 user id 加進這張表。
create table public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

comment on table public.admins is '後台管理員名單；不在名單內的帳號即使登入也看不到任何留言';

alter table public.admins enable row level security;

-- 登入者只能看到「自己是不是管理員」，看不到其他管理員是誰；名單無法從網站修改
create policy "admins: 只能讀取自己的那一列"
  on public.admins for select
  to authenticated
  using (user_id = (select auth.uid()));

revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

-- 目前登入者是否為管理員。security definer：以函式擁有者身分查名單，policy 中呼叫時不會互相卡住。
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ─────────────────────────────────────────────
-- 2. 留言：記錄處理狀態最後更新時間
-- ─────────────────────────────────────────────
alter table public.contact_messages add column status_updated_at timestamptz;

comment on column public.contact_messages.status_updated_at is '處理狀態最後一次變更的時間（UTC）';

create function public.set_contact_status_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status is distinct from old.status then
    new.status_updated_at := now();
  end if;
  return new;
end;
$$;

create trigger contact_messages_status_updated_at
  before update on public.contact_messages
  for each row execute function public.set_contact_status_updated_at();

-- ─────────────────────────────────────────────
-- 3. 留言：管理員可讀取全部、只能修改「處理狀態」
-- ─────────────────────────────────────────────
create policy "contact_messages: 管理員可讀取"
  on public.contact_messages for select
  to authenticated
  using ((select public.is_admin()));

create policy "contact_messages: 管理員可更新"
  on public.contact_messages for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- 欄位層級權限：登入者只能改 status（status_updated_at 由上面的 trigger 自動填入）；
-- 不能新增、刪除留言，也不能改訪客填寫的內容。非管理員則被上面的 policy 擋下，什麼都看不到。
revoke all on public.contact_messages from authenticated;
grant select on public.contact_messages to authenticated;
grant update (status) on public.contact_messages to authenticated;
