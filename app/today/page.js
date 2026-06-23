"use client";

import { useEffect, useState } from "react";
import { getSuggestion } from "./actions";

// Fallback when geolocation is denied/unavailable — Jeddah, the climate this app targets.
const JEDDAH = { lat: 21.5433, lon: 39.1728 };

export default function TodayPage() {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let settled = false;

    const finish = async (coords) => {
      if (settled) return;
      settled = true;
      try {
        const result = await getSuggestion(coords.lat, coords.lon);
        setState({ status: "done", result });
      } catch (err) {
        setState({ status: "error", message: err.message });
      }
    };

    const timer = setTimeout(() => finish(JEDDAH), 3000);

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          clearTimeout(timer);
          finish({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        },
        () => {
          clearTimeout(timer);
          finish(JEDDAH);
        },
        { timeout: 3000 }
      );
    }

    return () => clearTimeout(timer);
  }, []);

  if (state.status === "loading") {
    return <p>Checking today's weather...</p>;
  }

  if (state.status === "error") {
    return (
      <p className="text-red-600">
        Couldn&apos;t load a suggestion: {state.message}
      </p>
    );
  }

  const { temperature, items, note } = state.result;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-2">What to wear today</h1>
      <p className="text-gray-600 mb-6">
        Current temperature: {Math.round(temperature)}°C
      </p>

      {items.length === 0 ? (
        <p>{note}</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {items.map((item) => (
            <div key={item.id} className="border rounded overflow-hidden">
              <img
                src={item.photo}
                alt={item.type}
                className="w-full h-40 object-cover"
              />
              <div className="p-3">
                <div className="font-semibold">{item.type}</div>
                {item.color && (
                  <div className="text-sm text-gray-600">{item.color}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
