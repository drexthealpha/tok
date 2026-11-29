-- Hosted project only (not a migration): an uptime check from outside
-- GitHub. Every 10 minutes Supabase's scheduler calls Tok's server, which
-- keeps Render's free instance awake and leaves a record of each answer.
create extension if not exists pg_net;
create extension if not exists pg_cron;

select cron.unschedule('tok-uptime') where exists (select 1 from cron.job where jobname = 'tok-uptime');
select cron.schedule(
  'tok-uptime',
  '*/10 * * * *',
  $$ select net.http_get(url := 'https://tok-server.onrender.com/health', timeout_milliseconds := 60000) $$
);

-- The last answers, readable by anyone (no user data in them).
create or replace view public.uptime as
  select created as at, status_code, timed_out, error_msg
  from net._http_response
  order by id desc
  limit 50;
grant select on public.uptime to anon, authenticated;

-- pg_net keeps answers for about 6 hours; this table keeps every one, so the
-- uptime record covers the whole time the demo is live.
create table if not exists public.uptime_log (
  id bigint primary key,
  at timestamptz not null,
  status_code int,
  timed_out boolean
);
grant select on public.uptime_log to anon, authenticated;
alter table public.uptime_log enable row level security;
drop policy if exists "anyone reads uptime" on public.uptime_log;
create policy "anyone reads uptime" on public.uptime_log for select using (true);

select cron.unschedule('tok-uptime-log') where exists (select 1 from cron.job where jobname = 'tok-uptime-log');
select cron.schedule(
  'tok-uptime-log',
  '*/10 * * * *',
  $$ insert into public.uptime_log (id, at, status_code, timed_out)
     select id, created, status_code, timed_out from net._http_response
     on conflict (id) do nothing $$
);
-- Keep what is already there now.
insert into public.uptime_log (id, at, status_code, timed_out)
  select id, created, status_code, timed_out from net._http_response
  on conflict (id) do nothing;
