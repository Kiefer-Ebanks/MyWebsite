-- Everything the website needs in Supabase: tables, access rules and image
-- storage. Safe to run more than once.
--
-- Before running it, create your login under Authentication > Users > Add user.
-- The script makes that login the admin. See README.md for the full setup.

-- Who may edit -------------------------------------------------------------

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
-- No policies: nobody can read or change this table through the API.

-- Makes the first login the admin, only while there is exactly one login and
-- no admin yet, so running this again can never promote a stranger.
insert into public.admins (user_id)
select id from auth.users
where (select count(*) from auth.users) = 1
  and not exists (select 1 from public.admins);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = (select auth.uid())
  );
$$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Content --------------------------------------------------------------------

create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  description text not null default '',
  contact_text text not null default '',
  email text not null default '',
  linkedin text not null default '',
  github text not null default '',
  resume_pdf text not null default '',
  resume_pages text[] not null default '{}'
);

create table if not exists public.slides (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  name text not null,
  heading text not null default '',
  body text not null default '',
  goals text[] not null default '{}',
  image text not null,
  image_alt text not null default '',
  image_focus text not null default '50% 50%'
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  title text not null,
  date text not null default '',
  summary text not null default '',
  description text not null default '',
  tech text[] not null default '{}',
  link text not null default '',
  image text not null default '',
  image_alt text not null default '',
  image_focus text not null default '50% 0%',
  featured boolean not null default false
);

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  name text not null,
  category text not null check (category in ('languages', 'tools')),
  icon text not null default ''
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  title text not null,
  company text not null default '',
  location text not null default '',
  date text not null default '',
  bullets text[] not null default '{}'
);

create table if not exists public.films (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  title text not null,
  link text not null,
  image text not null,
  image_alt text not null default ''
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  title text not null,
  image text not null,
  image_alt text not null default ''
);

create table if not exists public.storyboards (
  id uuid primary key default gen_random_uuid(),
  position int not null default 0,
  title text not null,
  idea text not null default '',
  link text not null default '',
  pages text[] not null default '{}'
);

-- Anyone can read the content. Only the admin can change it.
do $$
declare
  t text;
begin
  foreach t in array array[
    'settings', 'slides', 'projects', 'skills', 'jobs', 'films', 'photos',
    'storyboards'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    execute format('drop policy if exists "Anyone can read" on public.%I', t);
    execute format('create policy "Anyone can read" on public.%I for select using (true)', t);
    execute format('drop policy if exists "Admin can add" on public.%I', t);
    execute format('create policy "Admin can add" on public.%I for insert to authenticated with check ((select public.is_admin()))', t);
    execute format('drop policy if exists "Admin can change" on public.%I', t);
    execute format('create policy "Admin can change" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('drop policy if exists "Admin can remove" on public.%I', t);
    execute format('create policy "Admin can remove" on public.%I for delete to authenticated using ((select public.is_admin()))', t);
  end loop;
end;
$$;

-- Images and the resume PDF --------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media', 'media', true, 10485760,
  array['image/webp', 'image/png', 'image/jpeg', 'image/svg+xml', 'application/pdf']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admin can see media" on storage.objects;
create policy "Admin can see media" on storage.objects for select to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "Admin can add media" on storage.objects;
create policy "Admin can add media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));
drop policy if exists "Admin can remove media" on storage.objects;
create policy "Admin can remove media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
