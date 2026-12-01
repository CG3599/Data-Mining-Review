-- Data Mining Review: private cross-device study state.
-- Run this once in the Supabase SQL editor.
create table if not exists public.study_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null,
  value text not null default '',
  device_id text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, item_key)
);

alter table public.study_state enable row level security;

drop policy if exists "read own study state" on public.study_state;
create policy "read own study state"
on public.study_state for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "insert own study state" on public.study_state;
create policy "insert own study state"
on public.study_state for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "update own study state" on public.study_state;
create policy "update own study state"
on public.study_state for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "delete own study state" on public.study_state;
create policy "delete own study state"
on public.study_state for delete
to authenticated
using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.study_state to authenticated;

do $$
begin
  alter publication supabase_realtime add table public.study_state;
exception
  when duplicate_object then null;
end $$;
