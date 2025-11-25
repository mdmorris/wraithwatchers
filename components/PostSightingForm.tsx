"use client";

import { PostLocationPicker } from "@/components/PostLocationPicker";
import { FormEvent, useState } from "react";

type FormState = {
  date: string;
  time: string;
  type: string;
  notes: string;
  latitude?: number;
  longitude?: number;
};

export function PostSightingForm() {
  const [formState, setFormState] = useState<FormState>({
    date: "",
    time: "",
    type: "",
    notes: "",
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setFormState((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(
      `Sighting logged for ${formState.date || "unknown date"} at ${
        formState.time || "unknown time"
      }.`
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-black/10 bg-white p-8 shadow-xl"
    >
      <div className="space-y-2">
        <label className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Date of Sighting
        </label>
        <input
          type="date"
          value={formState.date}
          onChange={(event) => updateField("date", event.target.value)}
          className="w-full rounded-lg border border-black/20 px-4 py-3 text-base text-black shadow-inner focus:border-amber-400 focus:outline-none"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Time of Sighting
        </label>
        <input
          type="time"
          value={formState.time}
          onChange={(event) => updateField("time", event.target.value)}
          className="w-full rounded-lg border border-black/20 px-4 py-3 text-base text-black shadow-inner focus:border-amber-400 focus:outline-none"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Type of Sighting
        </label>
        <input
          type="text"
          value={formState.type}
          onChange={(event) => updateField("type", event.target.value)}
          placeholder="Residual Haunting, Apparition, EVP..."
          className="w-full rounded-lg border border-black/20 px-4 py-3 text-base text-black shadow-inner placeholder:text-gray-400 focus:border-amber-400 focus:outline-none"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Sighting Notes
        </label>
        <textarea
          rows={4}
          value={formState.notes}
          onChange={(event) => updateField("notes", event.target.value)}
          className="w-full rounded-lg border border-black/20 px-4 py-3 text-base text-black shadow-inner focus:border-amber-400 focus:outline-none"
          placeholder="Describe what you experienced..."
          required
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Where were you? (place pin)
        </p>
        <div className="h-72 overflow-hidden rounded-2xl border border-black/10 shadow-inner">
          <PostLocationPicker
            value={
              formState.latitude && formState.longitude
                ? { lat: formState.latitude, lng: formState.longitude }
                : null
            }
            onChange={(point) => {
              updateField("latitude", point.lat);
              updateField("longitude", point.lng);
            }}
          />
        </div>
        <p className="text-sm text-gray-500">
          Drop a pin as close as possible to where the activity took place.
        </p>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-black px-6 py-4 text-lg font-semibold text-white transition hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-amber-400"
      >
        Post Sighting
      </button>

      {statusMessage && (
        <div className="rounded-xl border border-amber-400/40 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700">
          {statusMessage} We&apos;ll wire this into the live dataset next.
        </div>
      )}
    </form>
  );
}

