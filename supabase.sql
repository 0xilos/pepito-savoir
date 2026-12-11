-- Pépito Savoir : table de progression (à coller dans Supabase > SQL Editor > Run)
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
drop policy if exists "lire sa progression" on public.progress;
drop policy if exists "creer sa progression" on public.progress;
drop policy if exists "modifier sa progression" on public.progress;
create policy "lire sa progression" on public.progress for select using (auth.uid() = user_id);
create policy "creer sa progression" on public.progress for insert with check (auth.uid() = user_id);
create policy "modifier sa progression" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- Accès à la table pour les comptes connectés uniquement (les règles ci-dessus limitent chacun à sa ligne)
grant usage on schema public to authenticated;
grant select, insert, update on public.progress to authenticated;
revoke all on public.progress from anon;
