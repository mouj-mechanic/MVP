"use client";

import { useMemo, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { EventRow } from "@/lib/events";

type Props = {
  event: EventRow;
  viewerUserId: string;
  isGoingInitially: boolean;
};

export function EventCard({ event, viewerUserId, isGoingInitially }: Props) {
  const [isGoing, setIsGoing] = useState(isGoingInitially);
  const [loading, setLoading] = useState(false);
  const startsAt = useMemo(() => new Date(event.starts_at).toLocaleString(), [event.starts_at]);

  return (
    <div className="rounded-2xl border bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold tracking-tight">{event.title}</div>
          <div className="mt-1 text-sm text-zinc-600">
            {event.location_name ?? "Location"} · {startsAt}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border px-2 py-1 text-xs text-zinc-700">
            {event.category}
          </span>
          {event.kids_friendly ? (
            <span className="rounded-full border px-2 py-1 text-xs text-zinc-700">Kids OK</span>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <button
          type="button"
          disabled={loading}
          className={
            isGoing
              ? "rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm hover:bg-zinc-100 disabled:opacity-60"
              : "rounded-md bg-zinc-900 px-3 py-1.5 text-sm text-white hover:bg-zinc-800 disabled:opacity-60"
          }
          onClick={async () => {
            setLoading(true);
            try {
              const supabase = createSupabaseBrowserClient();
              if (isGoing) {
                const { error } = await supabase
                  .from("event_participants")
                  .delete()
                  .eq("event_id", event.id)
                  .eq("user_id", viewerUserId);
                if (error) throw error;
                setIsGoing(false);
              } else {
                const { error } = await supabase.from("event_participants").insert({
                  event_id: event.id,
                  user_id: viewerUserId,
                });
                if (error) throw error;
                setIsGoing(true);
              }
            } finally {
              setLoading(false);
            }
          }}
        >
          {loading ? "…" : isGoing ? "Cancel RSVP" : "I’m going"}
        </button>
      </div>
    </div>
  );
}

