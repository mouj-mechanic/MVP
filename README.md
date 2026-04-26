# Grab Your Drink (MVP)

Workshop MVP: users sign in, see upcoming gatherings on a map, RSVP, and create new events (location, date/time, kids-friendly, category).

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Supabase (Auth + Postgres)
- Leaflet (map) via `react-leaflet`

## Run locally

1) Install dependencies

```bash
npm install
```

2) Create a Supabase project, then set env vars

- Copy `.env.example` to `.env.local`
- Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3) Create database tables + policies

- In Supabase SQL editor, run `supabase/schema.sql`

4) Start the dev server

```bash
npm run dev
```

Open `http://localhost:3000`.

## MVP routes

- `/`: landing
- `/login`: email + password auth
- `/events`: map + list of events (protected)
- `/events/new`: create event (protected)
