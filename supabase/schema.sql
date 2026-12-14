-- Gadaa Bridge initial database schema
-- Apply only to the dedicated Gadaa Bridge Supabase project.
-- All exposed tables use RLS. Public users can only submit institutional inquiries
-- and read published campaigns; participant and finance data remain restricted.

create schema if not exists private;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  bio text,
  avatar_url text,
  role text not null default 'participant'
    check (role in ('admin', 'facilitator', 'finance', 'participant')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  name text not null,
  institution_type text not null default 'other',
  email text,
  phone text,
  website text,
  location text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending', 'verified', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid references public.institutions(id) on delete set null,
  contact_name text not null,
  contact_email text not null,
  organization_name text,
  service_type text not null,
  message text not null default '',
  source text not null default 'website',
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'quoted', 'accepted', 'declined', 'completed')),
  assigned_to uuid references public.profiles(id) on delete set null,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.youth_participants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  age_band text,
  institution_name text,
  district text,
  interests text[] not null default '{}',
  participation_consent boolean not null default false,
  media_consent boolean not null default false,
  guardian_consent boolean not null default false,
  constraint youth_under_18_guardian_consent check (age_band is distinct from 'Under 18' or guardian_consent = true),
  registration_status text not null default 'pending'
    check (registration_status in ('pending', 'approved', 'waitlisted', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  activity_type text not null,
  description text,
  venue text,
  starts_at timestamptz,
  ends_at timestamptz,
  capacity integer check (capacity is null or capacity > 0),
  status text not null default 'draft'
    check (status in ('draft', 'published', 'in_progress', 'completed', 'cancelled')),
  facilitator_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text,
  content text,
  channel text,
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'draft'
    check (status in ('draft', 'review', 'published', 'archived')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.content_reviews (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.campaigns(id) on delete cascade,
  submitted_by uuid references public.profiles(id) on delete set null,
  content_text text not null,
  review_status text not null default 'pending'
    check (review_status in ('pending', 'approved', 'revision_requested', 'rejected')),
  reviewer_id uuid references public.profiles(id) on delete set null,
  reviewer_notes text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  activity_id uuid not null references public.activities(id) on delete cascade,
  participant_id uuid not null references public.youth_participants(id) on delete cascade,
  attendance_status text not null default 'registered'
    check (attendance_status in ('registered', 'present', 'absent', 'excused')),
  checked_in_at timestamptz,
  recorded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (activity_id, participant_id)
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  activity_id uuid references public.activities(id) on delete set null,
  participant_id uuid references public.youth_participants(id) on delete set null,
  rating smallint check (rating is null or rating between 1 and 5),
  feedback_text text,
  is_anonymous boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  activity_id uuid references public.activities(id) on delete set null,
  category text not null,
  description text not null,
  amount numeric(14,2) not null check (amount >= 0),
  currency char(3) not null default 'ETB',
  expense_date date not null default current_date,
  receipt_path text,
  recorded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.revenues (
  id uuid primary key default gen_random_uuid(),
  service_request_id uuid references public.service_requests(id) on delete set null,
  institution_id uuid references public.institutions(id) on delete set null,
  description text not null,
  amount numeric(14,2) not null check (amount >= 0),
  currency char(3) not null default 'ETB',
  received_on date,
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'received', 'refunded', 'cancelled')),
  recorded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.partnerships (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid references public.institutions(id) on delete set null,
  partner_name text not null,
  partnership_type text,
  start_date date,
  end_date date,
  status text not null default 'prospective'
    check (status in ('prospective', 'active', 'completed', 'paused')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  report_type text not null,
  period_start date,
  period_end date,
  storage_path text,
  status text not null default 'draft'
    check (status in ('draft', 'final', 'archived')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_service_requests_status_created
  on public.service_requests(status, created_at desc);
create index if not exists idx_youth_participants_status
  on public.youth_participants(registration_status);
create index if not exists idx_activities_status_start
  on public.activities(status, starts_at);
create index if not exists idx_campaigns_status_start
  on public.campaigns(status, starts_at);
create index if not exists idx_attendance_activity
  on public.attendance(activity_id);
create index if not exists idx_expenses_date
  on public.expenses(expense_date desc);
create index if not exists idx_revenues_status_date
  on public.revenues(payment_status, received_on desc);

-- Role lookup is kept outside the exposed public schema. The function checks
-- auth.uid() itself and is executable only by authenticated users.
create or replace function private.has_any_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null
    and exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.role = any (allowed_roles)
    );
$$;

revoke all on function private.has_any_role(text[]) from public, anon;
grant usage on schema private to anon, authenticated;
grant execute on function private.has_any_role(text[]) to anon, authenticated;

-- New auth users receive the least-privileged role. User metadata is used only
-- for a display name; it never determines authorization.
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure private.handle_new_user();

-- RLS is enabled on every table in the exposed schema.
alter table public.profiles enable row level security;
alter table public.institutions enable row level security;
alter table public.service_requests enable row level security;
alter table public.youth_participants enable row level security;
alter table public.activities enable row level security;
alter table public.campaigns enable row level security;
alter table public.content_reviews enable row level security;
alter table public.attendance enable row level security;
alter table public.feedback enable row level security;
alter table public.expenses enable row level security;
alter table public.revenues enable row level security;
alter table public.partnerships enable row level security;
alter table public.reports enable row level security;

-- Profiles: users can read their own profile; staff can read all profiles.
create policy "profiles_read_self_or_staff" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select private.has_any_role(array['admin','facilitator','finance'])));
create policy "profiles_update_self" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Institutions: owners can read/update their own; staff can manage all.
create policy "institutions_read_owner_or_staff" on public.institutions
  for select to authenticated
  using (owner_id = (select auth.uid()) or (select private.has_any_role(array['admin','facilitator'])));
create policy "institutions_insert_owner_or_staff" on public.institutions
  for insert to authenticated
  with check (owner_id = (select auth.uid()) or (select private.has_any_role(array['admin','facilitator'])));
create policy "institutions_update_staff" on public.institutions
  for update to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));

-- Public website inquiries: public can submit only; staff can review and update.
create policy "service_requests_public_insert" on public.service_requests
  for insert to anon, authenticated
  with check (
    status = 'new'
    and institution_id is null
    and source = 'website'
    and assigned_to is null
    and internal_notes is null
    and length(trim(contact_name)) between 2 and 120
    and length(trim(contact_email)) between 5 and 254
    and length(trim(message)) <= 5000
  );
create policy "service_requests_staff_read" on public.service_requests
  for select to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])));
create policy "service_requests_staff_update" on public.service_requests
  for update to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));

-- Youth records: participants can see their own record; staff can manage records.
create policy "youth_read_self_or_staff" on public.youth_participants
  for select to authenticated
  using (user_id = (select auth.uid()) or (select private.has_any_role(array['admin','facilitator'])));
create policy "youth_insert_self" on public.youth_participants
  for insert to authenticated
  with check (user_id = (select auth.uid()) and registration_status = 'pending' and participation_consent = true);
create policy "youth_update_staff" on public.youth_participants
  for update to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));

-- Activities: published activities are public; staff manage all activities.
create policy "activities_public_read_published" on public.activities
  for select to anon, authenticated
  using (status = 'published' or (select private.has_any_role(array['admin','facilitator'])));
create policy "activities_staff_manage" on public.activities
  for all to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));

-- Campaigns: only published content is public.
create policy "campaigns_public_read_published" on public.campaigns
  for select to anon, authenticated
  using (status = 'published' or (select private.has_any_role(array['admin','facilitator'])));
create policy "campaigns_staff_manage" on public.campaigns
  for all to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));

create policy "content_reviews_staff_manage" on public.content_reviews
  for all to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));

create policy "attendance_read_self_or_staff" on public.attendance
  for select to authenticated
  using (
    exists (
      select 1 from public.youth_participants yp
      where yp.id = participant_id and yp.user_id = (select auth.uid())
    )
    or (select private.has_any_role(array['admin','facilitator']))
  );
create policy "attendance_staff_manage" on public.attendance
  for all to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));

create policy "feedback_insert_participant_or_staff" on public.feedback
  for insert to authenticated
  with check (
    (participant_id is null and is_anonymous = true)
    or exists (
      select 1 from public.youth_participants yp
      where yp.id = participant_id and yp.user_id = (select auth.uid())
    )
    or (select private.has_any_role(array['admin','facilitator']))
  );
create policy "feedback_read_staff" on public.feedback
  for select to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])));

-- Finance records are restricted to finance and admin roles.
create policy "expenses_finance_manage" on public.expenses
  for all to authenticated
  using ((select private.has_any_role(array['admin','finance'])))
  with check ((select private.has_any_role(array['admin','finance'])));
create policy "revenues_finance_manage" on public.revenues
  for all to authenticated
  using ((select private.has_any_role(array['admin','finance'])))
  with check ((select private.has_any_role(array['admin','finance'])));

create policy "partnerships_staff_manage" on public.partnerships
  for all to authenticated
  using ((select private.has_any_role(array['admin','facilitator'])))
  with check ((select private.has_any_role(array['admin','facilitator'])));
create policy "reports_finance_admin_manage" on public.reports
  for all to authenticated
  using ((select private.has_any_role(array['admin','finance'])))
  with check ((select private.has_any_role(array['admin','finance'])));

-- Explicit API grants are separate from RLS. New Supabase projects may not
-- automatically expose newly created public tables through the Data API.
revoke all on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select, insert on public.service_requests to anon, authenticated;
grant update on public.service_requests to authenticated;
grant select on public.activities, public.campaigns to anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, phone, bio, avatar_url, updated_at) on public.profiles to authenticated;
grant select, insert, update on public.institutions to authenticated;
grant select, insert, update on public.youth_participants to authenticated;
grant select, insert, update, delete on public.activities, public.campaigns,
  public.content_reviews, public.attendance, public.feedback,
  public.partnerships, public.reports to authenticated;
grant select, insert, update, delete on public.expenses, public.revenues to authenticated;
