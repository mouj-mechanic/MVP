-- Grab Your Drink MVP schema
-- Run this in your Supabase project's SQL editor.

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  created_by uuid not null references auth.users (id) on delete cascade,
  title text not null,
  category text not null check (category in ('picnic', 'discussion', 'drink', 'sport', 'other')),
  starts_at timestamptz not null,
  ends_at timestamptz,
  kids_friendly boolean not null default false,
  location_name text,
  lat double precision not null,
  lng double precision not null
);

create table if not exists public.event_participants (
  event_id uuid not null references public.events (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (event_id, user_id)
);

alter table public.events enable row level security;
alter table public.event_participants enable row level security;

-- Events are readable by any signed-in user.
drop policy if exists "events_read_authenticated" on public.events;
create policy "events_read_authenticated"
on public.events
for select
to authenticated
using (true);

-- Authenticated users can create events; they become the creator.
drop policy if exists "events_insert_authenticated" on public.events;
create policy "events_insert_authenticated"
on public.events
for insert
to authenticated
with check (auth.uid() = created_by);

-- Creator can update/delete their own event (MVP).
drop policy if exists "events_update_own" on public.events;
create policy "events_update_own"
on public.events
for update
to authenticated
using (auth.uid() = created_by)
with check (auth.uid() = created_by);

drop policy if exists "events_delete_own" on public.events;
create policy "events_delete_own"
on public.events
for delete
to authenticated
using (auth.uid() = created_by);

-- RSVP table: participants can read their own rows; or read all for a given event (MVP: allow authenticated read).
drop policy if exists "participants_read_authenticated" on public.event_participants;
create policy "participants_read_authenticated"
on public.event_participants
for select
to authenticated
using (true);

-- Users can RSVP for themselves.
drop policy if exists "participants_insert_self" on public.event_participants;
create policy "participants_insert_self"
on public.event_participants
for insert
to authenticated
with check (auth.uid() = user_id);

-- Users can un-RSVP for themselves.
drop policy if exists "participants_delete_self" on public.event_participants;
create policy "participants_delete_self"
on public.event_participants
for delete
to authenticated
using (auth.uid() = user_id);

-- Helpful index for upcoming events
create index if not exists events_starts_at_idx on public.events (starts_at);
