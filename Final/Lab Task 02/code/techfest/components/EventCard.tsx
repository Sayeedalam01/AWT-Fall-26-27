import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

export default function EventCard({ event }: { event: Event }) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border bg-white p-5 shadow transition-shadow hover:shadow-xl">
      <div className="flex items-start justify-between">
        <CategoryBadge category={event.category} />
        <span className="text-sm font-medium text-slate-500">{event.date}</span>
      </div>
      <h3 className="mt-3 text-lg font-bold text-slate-900">{event.title}</h3>
      <p className="mt-1 text-sm text-slate-600"> {event.venue}</p>
      <SeatsBar booked={event.booked} seats={event.seats} />
      <button
        disabled={isFull}
        className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {isFull ? "Sold out" : "Book"}
      </button>
    </div>
  );
}