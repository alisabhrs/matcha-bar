-- The Supabase table for saved lists. Run once in the Supabase SQL Editor.
create table public.saved (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  powder_id text not null,
  list text not null check (list in ('watch','pantry','shelf')),
  rating int check (rating between 0 and 5) default 0,
  again boolean default false,
  tried_on date,
  created_at timestamptz default now(),
  unique (user_id, powder_id, list)
);
alter table public.saved enable row level security;
create policy "read own" on public.saved for select using (auth.uid() = user_id);
create policy "add own" on public.saved for insert with check (auth.uid() = user_id);
create policy "change own" on public.saved for update using (auth.uid() = user_id);
create policy "delete own" on public.saved for delete using (auth.uid() = user_id);

-- New Supabase projects don't give the API roles access to new tables.
-- Without this, every request to `saved` returns 403. Signed-in users only; RLS above still limits them to their own rows.
grant select, insert, update, delete on table public.saved to authenticated;

-- Feedback to the creator from the About page (PRD 22). People can send, nobody signed in can read it back;
-- I read it in the Supabase Table Editor.
create table public.feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('suggestion','feedback','complaint','bug')),
  message text not null check (char_length(btrim(message)) between 1 and 1000),
  reply_ok boolean not null default false,
  page text not null default 'about.html' check (char_length(page) <= 40),
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
revoke all on public.feedback from anon, authenticated;
grant insert on public.feedback to authenticated;
create policy "send own feedback" on public.feedback for insert to authenticated with check (auth.uid() = user_id);
