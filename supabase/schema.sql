-- CivicCare database schema and Row Level Security (authorization)
-- Run this in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

-- 1. SOCIETIES: created by society admins; residents pick from this list
create table public.societies (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  created_at timestamptz default now()
);

-- 2. PROFILES: one row per user, holds role and society
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null,
  role text not null check (role in ('resident', 'admin')),
  society text not null,
  created_at timestamptz default now()
);

-- 3. REPORTS: every complaint (photo_url points to a file in Supabase Storage)
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  user_name text not null,
  society text not null,
  category text not null,
  description text not null,
  location text not null,
  status text not null default 'Pending',
  department text,
  admin_note text default '',
  photo_url text,
  created_at timestamptz default now()
);

-- 4. Turn on Row Level Security (authorization)
alter table public.societies enable row level security;
alter table public.profiles enable row level security;
alter table public.reports enable row level security;

-- 5. Table privileges for the roles the app uses
grant select on public.societies to anon, authenticated;   -- list is read on the sign-up screen (no session yet)
grant insert on public.societies to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.reports to authenticated;

-- 6. SOCIETIES policies: anyone can read the list; a logged-in user can add one
create policy "anyone can read societies" on public.societies
  for select using (true);

create policy "authenticated can add societies" on public.societies
  for insert with check (auth.uid() is not null);

-- 6b. Helper functions for the current user's role and society.
-- They are SECURITY DEFINER so they bypass RLS: this lets a profiles policy
-- look up the logged-in user's own role/society WITHOUT the policy calling
-- itself on the profiles table (which would be infinite recursion).
create or replace function public.my_role()
  returns text language sql stable security definer set search_path = public as $$
    select role from public.profiles where id = auth.uid()
  $$;

create or replace function public.my_society()
  returns text language sql stable security definer set search_path = public as $$
    select society from public.profiles where id = auth.uid()
  $$;

-- 7. PROFILES policies: a user can only touch their own profile
create policy "read own profile" on public.profiles
  for select using (id = auth.uid());

-- A society admin can also read the residents registered in their own society.
create policy "admin reads society residents" on public.profiles
  for select using (
    role = 'resident'
    and public.my_role() = 'admin'
    and society = public.my_society()
  );

create policy "insert own profile" on public.profiles
  for insert with check (id = auth.uid());

create policy "update own profile" on public.profiles
  for update using (id = auth.uid());

-- 8. REPORTS policies
-- Residents see their own reports; admins see all reports in their own society.
create policy "read reports" on public.reports
  for select using (
    user_id = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
        and p.society = reports.society
    )
  );

-- Only a resident can create a report, and only as themselves.
create policy "resident creates own report" on public.reports
  for insert with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'resident'
    )
  );

-- Only an admin of the same society can update a report (status, department, note).
create policy "admin updates society report" on public.reports
  for update using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
        and p.role = 'admin'
        and p.society = reports.society
    )
  );

-- 9. STORAGE: public bucket for report photos
insert into storage.buckets (id, name, public)
  values ('report-photos', 'report-photos', true)
  on conflict (id) do nothing;

create policy "public read report photos" on storage.objects
  for select using (bucket_id = 'report-photos');

create policy "authenticated upload report photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'report-photos');
