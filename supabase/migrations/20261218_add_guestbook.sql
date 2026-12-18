-- The guestbook wall. Run it once in the Supabase SQL editor.
-- Visitors leave notes that stay hidden until approved in admin.

create table if not exists public.guestbook (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  message text not null check (char_length(btrim(message)) between 1 and 280),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.guestbook enable row level security;

create policy "Approved notes are public" on public.guestbook
  for select using (approved);
create policy "Anyone can leave a note for review" on public.guestbook
  for insert to anon, authenticated with check (approved = false);
create policy "Admin reads all notes" on public.guestbook
  for select to authenticated using (true);
create policy "Admin approves notes" on public.guestbook
  for update to authenticated using (true) with check (true);
create policy "Admin deletes notes" on public.guestbook
  for delete to authenticated using (true);

-- Caps the review queue, so spam cannot flood the table
create or replace function public.guestbook_queue_cap() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.guestbook where not approved) >= 100 then
    raise exception 'The guestbook is full for now';
  end if;
  return new;
end $$;

create trigger guestbook_queue_cap before insert on public.guestbook
  for each row execute function public.guestbook_queue_cap();
