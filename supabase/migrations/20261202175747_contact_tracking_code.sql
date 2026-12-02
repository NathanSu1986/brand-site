-- 留言追蹤碼：格式 SS-YYMMDD-XXXX（日期為台灣時間；XXXX 為 4 碼隨機英數字）
-- 送出成功後顯示給訪客，日後訪客來信時可用來查詢該筆留言。
-- ⚠️ 會為「已存在的留言」補上追蹤碼（修改既有資料）。資料表裡若有正式留言，執行前請先備份。

-- ─────────────────────────────────────────────
-- 1. 產生追蹤碼
-- ─────────────────────────────────────────────
-- 隨機字元排除容易看錯的 0/O、1/I/L；不用流水號，外人無法推算留言量或猜出別人的號碼。
create function public.generate_contact_tracking_code(p_at timestamptz)
returns text
language plpgsql
volatile
set search_path = ''
as $$
declare
  v_alphabet constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  v_bytes    bytea := uuid_send(gen_random_uuid());  -- 系統產生的隨機位元組
  v_suffix   text := '';
begin
  for i in 0..3 loop
    v_suffix := v_suffix
      || substr(v_alphabet, get_byte(v_bytes, i) % length(v_alphabet) + 1, 1);
  end loop;
  return 'SS-' || to_char(p_at at time zone 'Asia/Taipei', 'YYMMDD') || '-' || v_suffix;
end;
$$;

revoke execute on function public.generate_contact_tracking_code(timestamptz)
  from public, anon, authenticated;
grant execute on function public.generate_contact_tracking_code(timestamptz)
  to service_role;

-- ─────────────────────────────────────────────
-- 2. 新增欄位，並為既有留言補上追蹤碼
-- ─────────────────────────────────────────────
alter table public.contact_messages add column tracking_code text;

update public.contact_messages
set tracking_code = public.generate_contact_tracking_code(created_at)
where tracking_code is null;

alter table public.contact_messages
  alter column tracking_code set not null,
  add constraint contact_messages_tracking_code_key unique (tracking_code),
  add constraint contact_messages_tracking_code_format
    check (tracking_code ~ '^SS-[0-9]{6}-[2-9A-HJKMNP-Z]{4}$');

comment on column public.contact_messages.tracking_code is '追蹤碼，送出後顯示給訪客（SS-YYMMDD-XXXX）';

-- ─────────────────────────────────────────────
-- 3. 送出函式改為同時回傳 id 與追蹤碼
-- ─────────────────────────────────────────────
-- 回傳型別改變，必須先刪除舊函式再重建（參數相同）。
drop function public.submit_contact_message(
  text, text, text, text, text, text, text, text, text, text
);

-- 回傳：成功時 1 筆（id、tracking_code）；超過次數限制時 0 筆。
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
returns table (id uuid, tracking_code text)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_recent int;
  v_now    timestamptz := now();
  v_code   text;
  v_id     uuid;
begin
  -- 同一個 IP 同時送出多次時排隊處理，避免兩個請求同時通過檢查
  perform pg_advisory_xact_lock(hashtext('contact_rate_limit:' || p_ip_hash));

  select count(*) into v_recent
  from public.contact_rate_limits r
  where r.ip_hash = p_ip_hash
    and r.created_at > v_now - interval '10 minutes';

  if v_recent >= 3 then
    return;
  end if;

  insert into public.contact_rate_limits (ip_hash) values (p_ip_hash);

  -- 追蹤碼萬一和既有的重複，重新產生（最多試 5 次）
  for attempt in 1..5 loop
    v_code := public.generate_contact_tracking_code(v_now);
    begin
      insert into public.contact_messages (
        name, company, email, phone, inquiry_type, budget,
        message, locale, source_page, tracking_code
      ) values (
        p_name, p_company, p_email, p_phone, p_inquiry_type, p_budget,
        p_message, p_locale, p_source_page, v_code
      )
      returning contact_messages.id into v_id;
      exit;
    exception when unique_violation then
      if attempt = 5 then
        raise;
      end if;
    end;
  end loop;

  -- 順手清掉超過 1 天的送出紀錄，不長期保留 IP 雜湊
  delete from public.contact_rate_limits r
  where r.created_at < v_now - interval '1 day';

  id := v_id;
  tracking_code := v_code;
  return next;
end;
$$;

-- 只有伺服器端的 service role 可以呼叫
revoke execute on function public.submit_contact_message(
  text, text, text, text, text, text, text, text, text, text
) from public, anon, authenticated;

grant execute on function public.submit_contact_message(
  text, text, text, text, text, text, text, text, text, text
) to service_role;
