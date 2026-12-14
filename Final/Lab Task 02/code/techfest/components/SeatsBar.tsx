export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const percent = Math.min((booked / seats) * 100, 100);
  const isFull = booked >= seats;

  return (
    <div className="mt-3">
      <div className="mb-1 flex justify-between text-xs text-slate-600">
        <span>
          {booked}/{seats} seats
        </span>
        <span>{isFull ? "Full" : `${seats - booked} left`}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className={`h-2 rounded-full ${isFull ? "bg-red-600" : "bg-blue-600"}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}