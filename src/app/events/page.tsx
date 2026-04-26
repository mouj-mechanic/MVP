import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { EventRow } from "@/lib/events";
import { EventsMap } from "@/components/EventsMap";
import { EventCard } from "@/components/EventCard";

export default async function EventsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  if (!user) redirect("/login?next=/events");

  const { data: events, error: eventsError } = await supabase
    .from("events")
    .select("*")
    .order("starts_at", { ascending: true })
    .limit(200);
  if (eventsError) throw eventsError;

  const eventRows = (events ?? []) as unknown as EventRow[];

  const { data: myParticipations, error: pError } = await supabase
    .from("event_participants")
    .select("event_id")
    .eq("user_id", user.id);
  if (pError) throw pError;
  const myEventIds = new Set((myParticipations ?? []).map((p) => p.event_id as string));

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Events</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Ongoing and planned gatherings near you.
          </p>
        </div>
        <Link
          href="/events/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm text-white hover:bg-zinc-800"
        >
          Create event
        </Link>
      </div>

      <EventsMap events={eventRows} />

      {eventRows.length === 0 ? (
        <div className="rounded-2xl border bg-white p-8 text-center text-zinc-700">
          No events yet. Create the first one.
        </div>
      ) : (
        <div className="grid gap-4">
          {eventRows.map((e) => (
            <EventCard
              key={e.id}
              event={e}
              viewerUserId={user.id}
              isGoingInitially={myEventIds.has(e.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

