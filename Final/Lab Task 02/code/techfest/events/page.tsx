"use client";

import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? events
      : events.filter((e) => e.category === selected);

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900">All Events</h1>
      <p className="mt-2 text-slate-600">
        Browse and filter events by category.
      </p>

      {/* Filter buttons */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              selected === cat
                ? "bg-blue-600 text-white"
                : "border border-blue-600 text-blue-600 hover:bg-blue-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-center text-slate-500">No events found.</p>
      )}
    </div>
  );
}