-- S1 — kouri sa nan Supabase > SQL Editor (nouvo pwojè)
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  gender text not null check (gender in ('M','F')),
  phone text not null unique,
  email text,
  country_code text,
  created_at timestamptz not null default now()
);

alter table public.registrations enable row level security;

-- Tout moun ka enskri (insert sèlman)
create policy "anon insert" on public.registrations
  for insert to anon, authenticated with check (true);

-- Sèl admin (authenticated) ka wè nimewo, ajoute, modifye, efase
create policy "admin select" on public.registrations for select to authenticated using (true);
create policy "admin update" on public.registrations for update to authenticated using (true) with check (true);
create policy "admin delete" on public.registrations for delete to authenticated using (true);

-- Vue piblik: non + sèks + dat (PA gen nimewo)
create or replace view public.public_registrations as
  select name, gender, created_at from public.registrations;
grant select on public.public_registrations to anon, authenticated;
