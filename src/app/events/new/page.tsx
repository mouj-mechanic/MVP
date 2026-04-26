"use server";

import Link from "next/link";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { EVENT_CATEGORIES } from "@/lib/events";

const createEventSchema = z.object({
  title: z.string().min(3).max(80),
  category: z.enum(EVENT_CATEGORIES),
  startsAt: z.string().min(1),
  kidsFriendly: z.string().optional(),
  locationName: z.string().max(120).optional(),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
});

async function createEvent(formData: FormData) {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) redirect("/login?next=/events/new");

  const parsed = createEventSchema.safeParse({
    title: formData.get("title"),
    category: formData.get("category"),
    startsAt: formData.get("startsAt"),
    kidsFriendly: formData.get("kidsFriendly"),
    locationName: formData.get("locationName"),
    lat: formData.get("lat"),
    lng: formData.get("lng"),
  });
  if (!parsed.success) {
    throw new Error(parsed.error.issues.map((i) => i.message).join(", "));
  }

  const startsAtIso = new Date(parsed.data.startsAt).toISOString();
  const { data: inserted, error } = await supabase
    .from("events")
    .insert({
      title: parsed.data.title,
      category: parsed.data.category,
      starts_at: startsAtIso,
      kids_friendly: Boolean(parsed.data.kidsFriendly),
      location_name: parsed.data.locationName?.trim() ? parsed.data.locationName.trim() : null,
      lat: parsed.data.lat,
      lng: parsed.data.lng,
      created_by: user.id,
    })
    .select("id")
    .single();
  if (error) throw error;

  // Auto-RSVP the creator (nice MVP touch).
  await supabase.from("event_participants").insert({ event_id: inserted.id, user_id: user.id });

  redirect("/events");
}

export default async function NewEventPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/login?next=/events/new");

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Create event</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Add a gathering with a time, location, category, and kids-friendly info.
          </p>
        </div>
        <Link href="/events" className="text-sm underline">
          Back
        </Link>
      </div>

      <form action={createEvent} className="rounded-2xl border bg-white p-6">
        <div className="grid gap-4">
          <label className="text-sm font-medium">
            Title
            <input
              name="title"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2"
              placeholder="Sunday picnic at the park"
              required
            />
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium">
              Category
              <select
                name="category"
                className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2"
                defaultValue="drink"
              >
                {EVENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium">
              Date & time
              <input
                name="startsAt"
                type="datetime-local"
                className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2"
                required
              />
            </label>
          </div>

          <label className="flex items-center gap-2 text-sm font-medium">
            <input name="kidsFriendly" type="checkbox" className="h-4 w-4" />
            Suitable for kids
          </label>

          <label className="text-sm font-medium">
            Location name (optional)
            <input
              name="locationName"
              className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2"
              placeholder="Belvedere Park"
            />
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="text-sm font-medium">
              Latitude
              <input
                name="lat"
                type="number"
                step="any"
                className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2"
                placeholder="36.8065"
                required
              />
            </label>
            <label className="text-sm font-medium">
              Longitude
              <input
                name="lng"
                type="number"
                step="any"
                className="mt-1 w-full rounded-md border border-zinc-300 px-3 py-2"
                placeholder="10.1815"
                required
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-2 rounded-md bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-800"
          >
            Create
          </button>
        </div>
      </form>

      <div className="text-xs text-zinc-600">
        Tip: for MVP, enter coordinates manually (later you can add a click-to-pick map).
      </div>
    </div>
  );
}

