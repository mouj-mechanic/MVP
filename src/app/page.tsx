import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-2xl border bg-white p-8">
        <h1 className="text-balance text-4xl font-semibold tracking-tight">
          Find gatherings near you. Create one in seconds.
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-zinc-600">
          Grab Your Drink is an MVP to discover ongoing and planned meetups on a map: picnic,
          discussion, a drink, and more. RSVP with one tap.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/events"
            className="rounded-md bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-800"
          >
            Open the map
          </Link>
          <Link
            href="/events/new"
            className="rounded-md border border-zinc-300 bg-white px-4 py-2 hover:bg-zinc-100"
          >
            Create an event
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-6">
          <div className="text-sm font-medium text-zinc-700">Map-first</div>
          <div className="mt-2 text-zinc-600">See what’s happening now and what’s planned.</div>
        </div>
        <div className="rounded-2xl border bg-white p-6">
          <div className="text-sm font-medium text-zinc-700">Kids friendly</div>
          <div className="mt-2 text-zinc-600">Filter-friendly details right in the event card.</div>
        </div>
        <div className="rounded-2xl border bg-white p-6">
          <div className="text-sm font-medium text-zinc-700">RSVP</div>
          <div className="mt-2 text-zinc-600">Confirm participation and see who’s going.</div>
        </div>
      </section>
    </div>
  );
}
