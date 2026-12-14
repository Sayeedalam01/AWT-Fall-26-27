import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHome() {
  const featured = events.slice(0, 3);
  const totalEvents = events.length;
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
        <h1 className="text-4xl font-extrabold md:text-5xl">
          AIUB Tech Fest 2026
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-sky-100">
          Three days of coding, workshops, and showcases. Join us and be part of
          the biggest tech event of the year!
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 shadow hover:bg-sky-100"
        >
          Register Now
        </Link>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-indigo-700">{totalEvents}</p>
          <p className="mt-1 text-sm text-slate-600">Total Events</p>
        </div>
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-indigo-700">{totalSeats}</p>
          <p className="mt-1 text-sm text-slate-600">Total Seats</p>
        </div>
        <div className="rounded-xl border bg-white p-6 text-center shadow">
          <p className="text-3xl font-bold text-indigo-700">{totalBooked}</p>
          <p className="mt-1 text-sm text-slate-600">Seats Booked</p>
        </div>
      </section>

      {/* Featured Events */}
      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Featured Events
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/techfest/events"
            className="inline-block rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 hover:bg-blue-50"
          >
            View All Events →
          </Link>
        </div>
      </section>
    </div>
  );
}