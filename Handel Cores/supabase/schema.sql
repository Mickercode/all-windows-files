-- Handel Cores schema. Run this once in Supabase SQL Editor:
--   app.supabase.com -> your project -> SQL Editor -> New query -> paste -> Run.
--
-- Drops the Payload-generated tables (and their junction tables) and
-- recreates clean ones using jsonb for arrays. Idempotent: rerunning is safe
-- only if you intend to wipe content.

-- =============================================================================
-- 1. DROP everything Payload created
-- =============================================================================

drop table if exists public.payload_locked_documents_rels cascade;
drop table if exists public.payload_locked_documents cascade;
drop table if exists public.payload_preferences_rels cascade;
drop table if exists public.payload_preferences cascade;
drop table if exists public.payload_migrations cascade;

drop table if exists public.projects_rels cascade;
drop table if exists public.projects_metrics cascade;
drop table if exists public.projects_gallery cascade;
drop table if exists public.projects_built cascade;
drop table if exists public.projects_constraints cascade;
drop table if exists public.projects_tech cascade;
drop table if exists public.projects cascade;

drop table if exists public.products_intern_learnings cascade;
drop table if exists public.products_intern_role_description cascade;
drop table if exists public.products cascade;

drop table if exists public.roles_requirements cascade;
drop table if exists public.roles_responsibilities cascade;
drop table if exists public.roles cascade;

drop table if exists public.team cascade;
drop table if exists public.submissions cascade;
drop table if exists public.media cascade;
drop table if exists public.users_sessions cascade;
drop table if exists public.users cascade;
drop table if exists public.site_settings_proof_items cascade;
drop table if exists public.site_settings cascade;

-- =============================================================================
-- 2. RECREATE clean tables
-- =============================================================================

create extension if not exists "pgcrypto";

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text,
  description text not null,
  arm text not null check (arm in ('Core Studios', 'Core Labs')),
  status text not null check (status in ('Live', 'Building', 'Completed')),
  year int not null,
  featured boolean not null default false,
  featured_order int,
  tech jsonb not null default '[]'::jsonb,            -- string[]
  cover_url text,
  cover_alt text,
  hero_url text,
  hero_alt text,
  problem text,
  constraints jsonb default '[]'::jsonb,              -- string[]
  approach text,
  built jsonb default '[]'::jsonb,                    -- {label, body}[]
  gallery jsonb default '[]'::jsonb,                  -- {url, alt}[]
  hard_parts text,
  outcome text,
  metrics jsonb default '[]'::jsonb,                  -- {value, label}[]
  next_slug text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.projects (featured) where featured = true;
create index on public.projects (year desc);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  status text not null check (status in ('Live', 'Building')),
  cover_url text,
  cover_alt text,
  case_study_slug text,
  intern_role_description jsonb default '[]'::jsonb,  -- string[]
  intern_learnings jsonb default '[]'::jsonb,         -- string[]
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.roles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  product_slug text references public.products(slug) on delete set null,
  stipend text not null,
  cohort text,
  description text,
  responsibilities jsonb default '[]'::jsonb,         -- string[]
  requirements jsonb default '[]'::jsonb,             -- string[]
  open boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.roles (open) where open = true;

create table public.team (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  role text not null,
  order_index int not null default 100,
  statement text,
  photo_url text,
  photo_alt text,
  linkedin text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.team (active, order_index) where active = true;

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  form_type text not null check (form_type in ('studios-intake', 'programme-apply', 'general-contact')),
  name text,
  email text,
  company text,
  subject text,
  payload jsonb not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'closed')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.submissions (status, created_at desc);

-- Convenience: keep updated_at fresh on row updates.
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

do $$
declare t text;
begin
  for t in select unnest(array['projects', 'products', 'roles', 'team', 'submissions']) loop
    execute format(
      'create trigger %I_set_updated_at before update on public.%I for each row execute procedure public.tg_set_updated_at();',
      t, t
    );
  end loop;
end $$;

-- =============================================================================
-- 3. ROW LEVEL SECURITY
-- =============================================================================
-- Server-side queries use the service role key, which bypasses RLS. So these
-- policies only matter if you ever expose tables via the anon key. Defaults
-- below: public read for content tables, no public access to submissions.

alter table public.projects enable row level security;
alter table public.products enable row level security;
alter table public.roles enable row level security;
alter table public.team enable row level security;
alter table public.submissions enable row level security;

create policy "public read projects" on public.projects for select using (true);
create policy "public read products" on public.products for select using (true);
create policy "public read open roles" on public.roles
  for select using (open = true);
create policy "public read active team" on public.team
  for select using (active = true);
-- submissions: no public policies. Server-side service role only.
