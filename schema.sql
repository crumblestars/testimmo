-- ============================================================
-- Amanouz Groupement — schéma Supabase COMPLET
-- À exécuter UNE FOIS : Supabase → SQL Editor → New query → Run
-- Projet : https://rtspiyhkoarkrfxcatft.supabase.co
-- Idempotent : peut être ré-exécuté sans risque.
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- 0. FONCTION updated_at ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================
-- 1. ANNONCES IMMOBILIÈRES  (public.properties)
--    Champs strictement alignés sur PropertyFormData (src/types)
-- ============================================================
create table if not exists public.properties (
  id           uuid primary key default gen_random_uuid(),
  title        text        not null check (length(btrim(title)) > 0),
  description  text,
  price        numeric(14,2) not null default 0 check (price >= 0),
  address      text        not null check (length(btrim(address)) > 0),
  district     text,
  surface      numeric(10,2) check (surface is null or surface >= 0),
  bedrooms     integer     not null default 0 check (bedrooms >= 0),
  bathrooms    integer     not null default 0 check (bathrooms >= 0),
  type         text        not null default 'sale'      check (type   in ('sale','rent')),
  status       text        not null default 'available' check (status in ('available','sold','rented')),
  availability boolean     not null default true,
  featured     boolean     not null default false,
  images       text[]      not null default '{}',
  created_by   uuid        references auth.users(id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- colonnes ajoutées si la table existait déjà dans une version antérieure
alter table public.properties add column if not exists created_by uuid references auth.users(id) on delete set null;
alter table public.properties add column if not exists images text[] not null default '{}';

-- index
create index if not exists properties_type_idx        on public.properties (type);
create index if not exists properties_status_idx      on public.properties (status);
create index if not exists properties_featured_idx    on public.properties (featured) where featured;
create index if not exists properties_availability_idx on public.properties (availability);
create index if not exists properties_created_at_idx  on public.properties (created_at desc);
create index if not exists properties_district_idx    on public.properties (district);
create index if not exists properties_price_idx       on public.properties (price);

-- trigger updated_at
drop trigger if exists properties_set_updated_at on public.properties;
create trigger properties_set_updated_at
  before update on public.properties
  for each row execute function public.set_updated_at();

-- GRANTS (obligatoires : PostgREST n'accorde rien par défaut)
grant select on public.properties to anon;
grant select, insert, update, delete on public.properties to authenticated;
grant all on public.properties to service_role;

-- RLS
alter table public.properties enable row level security;

drop policy if exists "Public can read properties" on public.properties;
create policy "Public can read properties"
  on public.properties for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert properties" on public.properties;
create policy "Admins can insert properties"
  on public.properties for insert
  to authenticated
  with check (created_by is null or created_by = auth.uid());

drop policy if exists "Admins can update properties" on public.properties;
create policy "Admins can update properties"
  on public.properties for update
  to authenticated
  using (true) with check (true);

drop policy if exists "Admins can delete properties" on public.properties;
create policy "Admins can delete properties"
  on public.properties for delete
  to authenticated
  using (true);

-- ============================================================
-- 2. MESSAGES DU FORMULAIRE DE CONTACT
-- ============================================================
create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (length(btrim(name)) > 0),
  email      text not null check (position('@' in email) > 1),
  phone      text,
  message    text not null check (length(btrim(message)) > 0),
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);

grant insert on public.contact_messages to anon;
grant select, insert, update, delete on public.contact_messages to authenticated;
grant all on public.contact_messages to service_role;

alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can send a message" on public.contact_messages;
create policy "Anyone can send a message"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can read messages" on public.contact_messages;
create policy "Admins can read messages"
  on public.contact_messages for select
  to authenticated
  using (true);

-- ============================================================
-- 3. STOCKAGE DES PHOTOS  (bucket public "property-images")
-- ============================================================
insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read property images" on storage.objects;
create policy "Public read property images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'property-images');

drop policy if exists "Admins upload property images" on storage.objects;
create policy "Admins upload property images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'property-images');

drop policy if exists "Admins update property images" on storage.objects;
create policy "Admins update property images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'property-images') with check (bucket_id = 'property-images');

drop policy if exists "Admins delete property images" on storage.objects;
create policy "Admins delete property images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'property-images');

-- ============================================================
-- 4. COMPTE ADMINISTRATEUR
--    Supabase → Authentication → Users → Add user
--      Email    : amanouz.info@gmail.com
--      Password : 12345azerty  (à changer ensuite)
--      Cocher « Auto Confirm User »
-- ============================================================

-- Vérification rapide
select 'properties' as table, count(*) from public.properties
union all
select 'contact_messages', count(*) from public.contact_messages;
