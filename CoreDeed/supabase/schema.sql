-- =====================================================================
-- CoreDeed schema — PRD §9 data model + multi-tenant RLS
-- Target: Supabase (Postgres 15+). Run via Supabase SQL editor or
--   supabase db push  (supabase/migrations/0001_init.sql).
--
-- Convention: every tenant-scoped table has a `developer_id` column.
-- RLS is enforced by a security-definer function `current_developer_id()`
-- that returns the developer_id associated with the authenticated user,
-- plus direct `id = auth.uid()` checks for buyer-scoped rows.
-- =====================================================================

-- Extensions (Supabase has pgcrypto enabled; statement is a no-op if so)
create extension if not exists pgcrypto;

-- =====================================================================
-- Tables
-- =====================================================================

create table if not exists developers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  logo_url text,
  primary_color text default '#2563EB',
  paystack_public_key text,
  paystack_secret_key text,
  flutterwave_public_key text,
  flutterwave_secret_key text,
  bank_name text,
  bank_account_name text,
  bank_account_number text,
  created_at timestamptz default now()
);

create table if not exists developer_users (
  id uuid primary key references auth.users(id) on delete cascade,
  developer_id uuid references developers(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  role text check (role in ('admin','sales','accounts','site')) default 'sales',
  avatar_url text,
  created_at timestamptz default now()
);
create index if not exists developer_users_developer_idx on developer_users(developer_id);

create table if not exists buyers (
  id uuid primary key references auth.users(id) on delete cascade,
  developer_id uuid references developers(id),
  full_name text not null,
  email text not null,
  phone text,
  address text,
  is_diaspora boolean default false,
  preferred_currency text default 'NGN' check (preferred_currency in ('NGN','USD')),
  referral_source text,
  created_at timestamptz default now()
);
create index if not exists buyers_developer_idx on buyers(developer_id);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  developer_id uuid references developers(id) on delete cascade,
  name text not null,
  location text not null,
  description text,
  cover_image_url text,
  status text check (status in ('pre_construction','in_construction','completed'))
    default 'pre_construction',
  handover_target_date date,
  handover_current_date date,
  total_units integer default 0,
  cof_o_status text check (cof_o_status in ('not_started','applied','in_process','issued'))
    default 'not_started',
  cof_o_issued_date date,
  created_at timestamptz default now()
);
create index if not exists projects_developer_idx on projects(developer_id);

create table if not exists milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  developer_id uuid references developers(id),
  name text not null,
  display_order integer not null,
  target_date date,
  actual_date date,
  status text check (status in ('not_started','in_progress','complete','delayed'))
    default 'not_started',
  created_at timestamptz default now()
);
create index if not exists milestones_project_idx on milestones(project_id, display_order);

create table if not exists units (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  developer_id uuid references developers(id),
  unit_number text not null,
  unit_type text,
  size_sqm numeric,
  floor_number integer,
  list_price_ngn numeric not null,
  list_price_usd numeric,
  status text check (status in ('available','reserved','sold','delivered'))
    default 'available',
  floor_plan_url text,
  assigned_buyer_id uuid references buyers(id),
  reserved_until timestamptz,
  created_at timestamptz default now()
);
create index if not exists units_project_idx on units(project_id);
create index if not exists units_developer_idx on units(developer_id);
create index if not exists units_buyer_idx on units(assigned_buyer_id);
create index if not exists units_status_idx on units(developer_id, status);

create table if not exists payment_schedules (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references units(id) on delete cascade,
  developer_id uuid references developers(id),
  buyer_id uuid references buyers(id),
  description text not null,
  amount_ngn numeric not null,
  due_date date not null,
  display_order integer,
  status text check (status in ('scheduled','due','paid','overdue','waived'))
    default 'scheduled',
  created_at timestamptz default now()
);
create index if not exists payment_schedules_unit_idx on payment_schedules(unit_id, display_order);
create index if not exists payment_schedules_buyer_idx on payment_schedules(buyer_id);
create index if not exists payment_schedules_due_idx on payment_schedules(developer_id, due_date, status);

create table if not exists payments_received (
  id uuid primary key default gen_random_uuid(),
  schedule_id uuid references payment_schedules(id),
  unit_id uuid references units(id),
  developer_id uuid references developers(id),
  buyer_id uuid references buyers(id),
  amount_ngn numeric not null,
  payment_method text check (payment_method in ('paystack','bank_transfer','cash','flutterwave')),
  paystack_reference text,
  proof_url text,
  receipt_url text,
  confirmed boolean default false,
  paid_at timestamptz default now(),
  created_at timestamptz default now()
);
create index if not exists payments_received_unit_idx on payments_received(unit_id);
create index if not exists payments_received_buyer_idx on payments_received(buyer_id);

create table if not exists construction_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade,
  developer_id uuid references developers(id),
  note text,
  photo_urls text[] default '{}',
  milestone_id uuid references milestones(id),
  submitted_by uuid references developer_users(id),
  published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now()
);
create index if not exists construction_updates_project_idx on construction_updates(project_id, published_at desc);

create table if not exists message_threads (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references units(id) on delete cascade,
  developer_id uuid references developers(id),
  buyer_id uuid references buyers(id),
  status text check (status in ('open','in_progress','resolved')) default 'open',
  assigned_to uuid references developer_users(id),
  sla_deadline timestamptz,
  last_message_at timestamptz default now(),
  created_at timestamptz default now()
);
create index if not exists message_threads_developer_idx on message_threads(developer_id, status);
create index if not exists message_threads_buyer_idx on message_threads(buyer_id);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid references message_threads(id) on delete cascade,
  developer_id uuid references developers(id),
  sender_type text check (sender_type in ('buyer','developer')),
  sender_id uuid not null,
  body text not null,
  attachment_urls text[] default '{}',
  is_internal boolean default false,
  read_at timestamptz,
  created_at timestamptz default now()
);
create index if not exists messages_thread_idx on messages(thread_id, created_at);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references units(id),
  project_id uuid references projects(id),
  developer_id uuid references developers(id),
  name text not null,
  category text check (category in ('agreement','receipt','floor_plan','approval','c_of_o','other')),
  file_url text not null,
  file_size_bytes integer,
  uploaded_by uuid,
  created_at timestamptz default now()
);
create index if not exists documents_developer_idx on documents(developer_id);
create index if not exists documents_unit_idx on documents(unit_id);

create table if not exists unit_history (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references units(id) on delete cascade,
  developer_id uuid references developers(id),
  action text not null,
  description text,
  performed_by uuid,
  created_at timestamptz default now()
);
create index if not exists unit_history_unit_idx on unit_history(unit_id, created_at desc);

-- =====================================================================
-- Helper: which developer does the current user belong to?
-- SECURITY DEFINER lets this function read developer_users regardless
-- of the caller's RLS — required to AVOID recursion when policies
-- reference this function.
-- =====================================================================

create or replace function public.current_developer_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select developer_id from developer_users where id = auth.uid();
$$;

grant execute on function public.current_developer_id() to authenticated;

-- =====================================================================
-- Row-Level Security
-- =====================================================================

alter table developers             enable row level security;
alter table developer_users        enable row level security;
alter table buyers                 enable row level security;
alter table projects               enable row level security;
alter table milestones             enable row level security;
alter table units                  enable row level security;
alter table payment_schedules      enable row level security;
alter table payments_received      enable row level security;
alter table construction_updates   enable row level security;
alter table message_threads        enable row level security;
alter table messages               enable row level security;
alter table documents              enable row level security;
alter table unit_history           enable row level security;

-- ---------------------------------------------------------------------
-- Developer-side tenant isolation: members of developer X see only X's data.
-- ---------------------------------------------------------------------

create policy developers_tenant_read on developers
  for select to authenticated
  using (id = public.current_developer_id());

create policy developer_users_tenant on developer_users
  for all to authenticated
  using (id = auth.uid() or developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy projects_tenant on projects
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy milestones_tenant on milestones
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy units_tenant on units
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy payment_schedules_tenant on payment_schedules
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy payments_received_tenant on payments_received
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy construction_updates_tenant on construction_updates
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy message_threads_tenant on message_threads
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy messages_tenant on messages
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy documents_tenant on documents
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy unit_history_tenant on unit_history
  for all to authenticated
  using (developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

create policy buyers_tenant on buyers
  for all to authenticated
  using (id = auth.uid() or developer_id = public.current_developer_id())
  with check (developer_id = public.current_developer_id());

-- ---------------------------------------------------------------------
-- Buyer-side self-scoping: a signed-in buyer sees only their own rows.
-- Policies are additive to developer-tenant policies; Postgres ORs them.
-- ---------------------------------------------------------------------

create policy buyers_self_read on buyers
  for select to authenticated
  using (id = auth.uid());

create policy units_buyer_read on units
  for select to authenticated
  using (assigned_buyer_id = auth.uid());

create policy payment_schedules_buyer on payment_schedules
  for select to authenticated
  using (buyer_id = auth.uid());

create policy payments_received_buyer on payments_received
  for select to authenticated
  using (buyer_id = auth.uid());

create policy message_threads_buyer on message_threads
  for all to authenticated
  using (buyer_id = auth.uid())
  with check (buyer_id = auth.uid());

create policy messages_buyer on messages
  for all to authenticated
  using (
    thread_id in (select id from message_threads where buyer_id = auth.uid())
  )
  with check (
    thread_id in (select id from message_threads where buyer_id = auth.uid())
  );

create policy construction_updates_buyer_read on construction_updates
  for select to authenticated
  using (
    published = true
    and project_id in (
      select project_id from units where assigned_buyer_id = auth.uid()
    )
  );

create policy milestones_buyer_read on milestones
  for select to authenticated
  using (
    project_id in (select project_id from units where assigned_buyer_id = auth.uid())
  );

create policy projects_buyer_read on projects
  for select to authenticated
  using (
    id in (select project_id from units where assigned_buyer_id = auth.uid())
  );

create policy documents_buyer_read on documents
  for select to authenticated
  using (
    unit_id in (select id from units where assigned_buyer_id = auth.uid())
  );

-- =====================================================================
-- Seed data — reference customer for prototype and local dev.
-- Rerunnable: on conflict do nothing. Deterministic UUIDs let tests and
-- fixtures reference them directly.
-- =====================================================================

insert into developers (id, name, slug, primary_color)
values ('11111111-1111-1111-1111-111111111111', 'Pinnacle Homes', 'pinnacle-homes', '#2563EB')
on conflict (id) do nothing;

insert into projects (id, developer_id, name, location, status, handover_target_date, handover_current_date, total_units, description)
values
  (
    '21111111-1111-1111-1111-111111111111',
    '11111111-1111-1111-1111-111111111111',
    'Ikoyi Crescent',
    'Ikoyi, Lagos',
    'in_construction',
    '2027-06-30',
    '2027-06-30',
    24,
    'Eight-storey mixed-use tower with 24 residential units, rooftop pool, and ground-floor retail.'
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    '11111111-1111-1111-1111-111111111111',
    'Lekki Phase 2 Terraces',
    'Lekki Phase 2, Lagos',
    'pre_construction',
    '2028-03-15',
    '2028-03-15',
    16,
    'Sixteen three-bedroom terrace homes around a landscaped courtyard.'
  ),
  (
    '23333333-3333-3333-3333-333333333333',
    '11111111-1111-1111-1111-111111111111',
    'Banana Island Residences',
    'Banana Island, Lagos',
    'in_construction',
    '2026-12-31',
    '2027-03-31',
    12,
    'Waterfront luxury compound. Delayed one quarter due to shoreline approval.'
  )
on conflict (id) do nothing;

insert into units (id, project_id, developer_id, unit_number, unit_type, size_sqm, floor_number, list_price_ngn, list_price_usd, status)
values
  ('31111111-1111-1111-1111-111111111111', '21111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'A-01', '3-bed, 3-bath', 180, 1, 145000000, 92000, 'available'),
  ('31111111-1111-1111-1111-111111111112', '21111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'A-02', '3-bed, 3-bath', 180, 1, 148000000, 94000, 'reserved'),
  ('32222222-2222-2222-2222-222222222221', '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'T-05', 'Terrace, 3-bed', 220, 1, 165000000, 104000, 'sold'),
  ('32222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'T-06', 'Terrace, 3-bed', 220, 1, 165000000, 104000, 'available'),
  ('33333333-3333-3333-3333-333333333331', '23333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', 'BI-01', '4-bed penthouse', 310, 6, 480000000, 305000, 'sold')
on conflict (id) do nothing;

insert into milestones (project_id, developer_id, name, display_order, target_date, status)
select
  p.id, p.developer_id, m.name, m.ord,
  case m.ord
    when 1 then p.handover_target_date - interval '24 months'
    when 2 then p.handover_target_date - interval '18 months'
    when 3 then p.handover_target_date - interval '12 months'
    when 4 then p.handover_target_date - interval '9 months'
    when 5 then p.handover_target_date - interval '6 months'
    when 6 then p.handover_target_date - interval '3 months'
    when 7 then p.handover_target_date
  end::date,
  'not_started'
from projects p
cross join (values
  ('Site Clearing', 1), ('Foundation', 2), ('Sub-structure', 3),
  ('Super-structure', 4), ('Roofing', 5), ('Finishing', 6), ('Handover Ready', 7)
) as m(name, ord)
where p.developer_id = '11111111-1111-1111-1111-111111111111'
on conflict do nothing;
