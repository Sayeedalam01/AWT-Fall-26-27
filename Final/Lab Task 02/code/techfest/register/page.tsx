"use client";

import { useState } from "react";
import { events } from "../data";

type Errors = {
  name?: string;
  email?: string;
  event?: string;
};

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventId, setEventId] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState<string | null>(null);

  function validate() {
    const errs: Errors = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Invalid email";
    if (!eventId) errs.event = "Please select an event";
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setSuccess(null);
    if (Object.keys(errs).length > 0) return;

    const chosen = events.find((ev) => ev.id === Number(eventId));
    setSuccess(`🎉 Registered for "${chosen?.title}" successfully!`);
    setName("");
    setEmail("");
    setEventId("");
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-900">Event Registration</h1>
      <p className="mt-1 text-sm text-slate-600">
        Fill in your details to register for an event.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`mt-1 w-full rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="Your name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-1 w-full rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? "border-red-500" : "border-slate-300"
            }`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Event select */}
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Event
          </label>
          <select
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            className={`mt-1 w-full rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.event ? "border-red-500" : "border-slate-300"
            }`}
          >
            <option value="">-- Select an event --</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title} ({ev.date})
              </option>
            ))}
          </select>
          {errors.event && (
            <p className="mt-1 text-sm text-red-600">{errors.event}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>

      {success && (
        <div className="mt-6 rounded-lg bg-green-50 p-4 text-green-800">
          {success}
        </div>
      )}
    </div>
  );
}