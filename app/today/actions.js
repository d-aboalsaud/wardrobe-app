"use server";

import { prisma } from "../../lib/prisma.js";

async function fetchTemperature(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Weather service unavailable");
  }
  const data = await res.json();
  return data.current.temperature_2m;
}

// Hot climate scale: warmth 1 (lightest/breeziest) to 5 (heaviest/hottest to wear).
// On hotter days only lighter items qualify; on milder days anything goes.
function warmthThreshold(temperature) {
  if (temperature >= 35) return 2;
  if (temperature >= 28) return 3;
  return 5;
}

export async function getSuggestion(lat, lon) {
  const temperature = await fetchTemperature(lat, lon);
  const maxWarmth = warmthThreshold(temperature);

  const available = await prisma.clothingItem.findMany({
    where: { status: "AVAILABLE" },
  });

  const suitable = available.filter(
    (item) => item.warmthLevel == null || item.warmthLevel <= maxWarmth
  );

  if (suitable.length === 0) {
    return {
      temperature,
      items: [],
      note:
        available.length === 0
          ? "Your wardrobe is empty. Add some items first."
          : "Nothing available matches today's weather. Consider adding lighter items.",
    };
  }

  const standalone = suitable.filter((item) => item.standalone);
  if (standalone.length > 0) {
    const pick = standalone[Math.floor(Math.random() * standalone.length)];
    return { temperature, items: [pick] };
  }

  // One representative item per clothing type, shuffled so repeat visits show variety.
  const shuffled = [...suitable].sort(() => Math.random() - 0.5);
  const byType = new Map();
  for (const item of shuffled) {
    if (!byType.has(item.type)) byType.set(item.type, item);
  }

  return { temperature, items: Array.from(byType.values()) };
}
