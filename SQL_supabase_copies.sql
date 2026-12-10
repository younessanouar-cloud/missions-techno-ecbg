-- ============================================================
-- Missions Technologie ECBG — copies rendues partagées
-- À exécuter UNE SEULE FOIS dans le SQL Editor du projet Supabase
-- déjà utilisé par SimASSP (même URL/clé que js/nuage.js).
-- Le script est idempotent : on peut le relancer sans risque.
--
-- ⚠ Protection PÉDAGOGIQUE uniquement : la clé publishable est publique,
-- toute personne l'ayant peut lire/écrire cette table. Aucune donnée
-- sensible (notes, identifiants) ne doit être stockée ici.
-- ============================================================

create table if not exists public.ecbg_rendus (
  uid         text primary key,
  data        jsonb not null,
  updated_at  timestamptz not null default now()
);

create index if not exists ecbg_rendus_updated_at_idx
  on public.ecbg_rendus (updated_at desc);

alter table public.ecbg_rendus enable row level security;

drop policy if exists "ecbg_rendus lecture"   on public.ecbg_rendus;
drop policy if exists "ecbg_rendus insertion" on public.ecbg_rendus;
drop policy if exists "ecbg_rendus maj"       on public.ecbg_rendus;
drop policy if exists "ecbg_rendus suppression" on public.ecbg_rendus;

create policy "ecbg_rendus lecture" on public.ecbg_rendus
  for select to anon, authenticated using (true);

create policy "ecbg_rendus insertion" on public.ecbg_rendus
  for insert to anon, authenticated with check (true);

create policy "ecbg_rendus maj" on public.ecbg_rendus
  for update to anon, authenticated using (true) with check (true);

create policy "ecbg_rendus suppression" on public.ecbg_rendus
  for delete to anon, authenticated using (true);

grant select, insert, update, delete on public.ecbg_rendus to anon, authenticated;
