# Wardrobe (mobile)

The mobile version of the wardrobe app, built with Expo/React Native. Photograph
clothing items with your phone's camera, browse your wardrobe, and get a
weather-aware "what to wear today" suggestion. Data lives entirely on-device
(SQLite via `expo-sqlite`) — no server or account needed.

## Run it

```bash
npm install
npx expo start
```

Install the free **Expo Go** app on your phone (iOS or Android), then scan the
QR code that appears in the terminal. The app will load on your phone and
hot-reload as the code changes.

## Structure

- `src/app/` — the three screens (file-based routing via `expo-router`):
  `index.tsx` (wardrobe grid), `add.tsx` (add an item), `today.tsx` (suggestion)
- `src/db/database.ts` — the on-device SQLite schema and queries
- `src/lib/suggestion.ts` — weather (Open-Meteo, no API key needed) + the
  "what to wear" matching logic
