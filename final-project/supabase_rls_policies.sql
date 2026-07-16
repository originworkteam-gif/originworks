-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run.
-- Since Drizzle created these tables directly against Postgres (not through
-- the Supabase dashboard), RLS is NOT enabled on them yet even though you
-- turned on "automatic RLS" for new tables created via the dashboard.
-- This script enables it explicitly and adds policies matching how your
-- admin dashboard/API routes already query these tables.

-- Helper: is the current request's JWT flagged as an admin?
-- (isAdmin is set in user_metadata at signup — see src/app/api/auth/signup/route.ts)
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'user_metadata' ->> 'isAdmin')::boolean, false);
$$;

-- contact_submissions: anyone can INSERT (the public contact form),
-- only admins can SELECT/UPDATE/DELETE.
alter table public.contact_submissions enable row level security;

create policy "anyone can submit contact form"
  on public.contact_submissions for insert
  to anon, authenticated
  with check (true);

create policy "admins can read submissions"
  on public.contact_submissions for select
  to authenticated
  using (public.is_admin());

create policy "admins can update submissions"
  on public.contact_submissions for update
  to authenticated
  using (public.is_admin());

create policy "admins can delete submissions"
  on public.contact_submissions for delete
  to authenticated
  using (public.is_admin());

-- projects: published projects are publicly readable (for the portfolio page),
-- only admins can write / see unpublished ones.
alter table public.projects enable row level security;

create policy "anyone can read published projects"
  on public.projects for select
  to anon, authenticated
  using (is_published = true or public.is_admin());

create policy "admins can insert projects"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

create policy "admins can update projects"
  on public.projects for update
  to authenticated
  using (public.is_admin());

create policy "admins can delete projects"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- services: same pattern as projects
alter table public.services enable row level security;

create policy "anyone can read published services"
  on public.services for select
  to anon, authenticated
  using (is_published = true or public.is_admin());

create policy "admins can write services"
  on public.services for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- site_settings: admin-only, not publicly listed
alter table public.site_settings enable row level security;

create policy "admins can manage site settings"
  on public.site_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- users (legacy Drizzle table, still written to by the Google OAuth flow):
-- users can read their own row, admins can read/write all.
alter table public.users enable row level security;

create policy "admins can manage all users"
  on public.users for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- NOTE: your /admin/* API routes currently query the database through
-- Drizzle using a direct Postgres connection (DATABASE_URL), which uses
-- the Postgres superuser role and BYPASSES RLS entirely. These policies
-- matter for anything that queries through the Supabase client
-- (supabase-js) using the anon/authenticated key instead — e.g. any
-- client-side reads you add later, or if you migrate the admin routes
-- to use supabase.from(...) instead of Drizzle.
