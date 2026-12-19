-- Only the admin account can change the site. Run it once in the Supabase SQL editor.
-- Replace ADMIN_EMAIL with the email used to sign in to /admin. Keep the real email out of this public repo.
--
-- Anyone can still: read what the site shows, record a page view, and leave a guestbook note for review.
-- Only the admin can: add, edit or delete anything, upload files, read drafts and page-view stats.
-- It first drops every old rule on these tables, because Postgres lets a request through if ANY rule allows it.

begin;

-- Stops here, changing nothing, if ADMIN_EMAIL was not replaced. Run with the placeholder, nobody is admin.
do $$
begin
  if position('@' in 'ADMIN_EMAIL') = 0 then
    raise exception 'Replace ADMIN_EMAIL with the admin email first (every place it appears)';
  end if;
end $$;

create or replace function public.is_admin() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'ADMIN_EMAIL'
$$;

do $$
declare p record;
begin
  for p in
    select schemaname, tablename, policyname from pg_policies
    where (schemaname = 'public' and tablename in
            ('projects', 'blogs', 'skill_categories', 'skills', 'site_settings', 'clients', 'page_views', 'guestbook'))
       or (schemaname = 'storage' and tablename = 'objects')
  loop
    execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
  end loop;
end $$;

alter table public.projects enable row level security;
alter table public.blogs enable row level security;
alter table public.skill_categories enable row level security;
alter table public.skills enable row level security;
alter table public.site_settings enable row level security;
alter table public.clients enable row level security;
alter table public.page_views enable row level security;
alter table public.guestbook enable row level security;

-- What the public site shows
create policy "Anyone reads projects" on public.projects for select using (true);
create policy "Anyone reads skill groups" on public.skill_categories for select using (true);
create policy "Anyone reads skills" on public.skills for select using (true);
create policy "Anyone reads settings" on public.site_settings for select using (true);
create policy "Anyone reads clients" on public.clients for select using (true);
create policy "Anyone reads published blogs" on public.blogs for select using (published);
create policy "Anyone reads approved notes" on public.guestbook for select using (approved);

-- What visitors may add
create policy "Anyone records a page view" on public.page_views for insert to anon, authenticated with check (true);
create policy "Anyone leaves a note for review" on public.guestbook for insert to anon, authenticated with check (approved = false);

-- Everything else is the admin's
create policy "Admin manages projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages blogs" on public.blogs for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages skill groups" on public.skill_categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages skills" on public.skills for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin manages clients" on public.clients for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admin reads page views" on public.page_views for select to authenticated using (public.is_admin());
create policy "Admin manages notes" on public.guestbook for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Files: pictures and the resume live in the public "portfolio" bucket
create policy "Anyone reads portfolio files" on storage.objects for select using (bucket_id = 'portfolio');
create policy "Admin manages portfolio files" on storage.objects for all to authenticated
  using (bucket_id = 'portfolio' and public.is_admin()) with check (bucket_id = 'portfolio' and public.is_admin());

commit;

-- To check afterwards:
-- select schemaname, tablename, policyname, cmd, roles from pg_policies
-- where schemaname in ('public', 'storage') order by 1, 2, 3;
