# Wardrobe App — Project Context

## What this app is
A personal wardrobe app. The user photographs clothing items; the app
stores them, and helps decide what to wear. The angle that makes it
different is DATA & INSIGHTS about the wardrobe, not just outfit pictures.
Target user: people in Saudi Arabia / the Gulf (Jeddah climate, modest
fashion, thobe/abaya included).

## Owner / goal
Built by a recent software engineering grad as a PORTFOLIO project for a
data/business-analysis career. Priority is: finished, demoable, and every
decision explainable. NOT a money/commercial product right now — no
payments, no pricing features.

## Core data: one clothing item
The whole app is built around ONE well-designed item record. Fields:

REQUIRED:
- type (e.g. T-shirt, trousers, shoes, thobe)
- photo

OPTIONAL:
- color
- brand
- occasion tags (casual, formal, work, mosque, majlis, etc.)
- status (available / in the wash / packed)
- warmth/breathability level — see note below
- standalone flag — see note below

EXPLICITLY CUT (do not add these):
- price, purchase date, gift field — no money features for now.
  Use "date added" (automatic) instead of purchase date if needed.

## Key design decisions
- WARMTH + WEATHER are two halves of one feature. "warmth" is a stored
  attribute on each item; live weather (via a free weather API using the
  user's location) is the live input; the suggestion logic compares them.
  Because this is for a hot climate, the scale is about BREATHABILITY in
  heat (light/breezy ↔ heavy/hot), not staying warm in cold.
- STANDALONE FLAG: each item is either "standalone" (a complete outfit by
  itself — thobe, dress, abaya, jumpsuit) or a "component" (combines with
  others — shirt + trousers + shoes). Standalone items are suggested as-is
  and never thrown into the mix-and-match logic. No special thobe code —
  the flag handles it.
- Most fields are OPTIONAL by design, to reduce friction. Only type and
  photo are required.

## Planned features (build order — simplest first)
1. Add an item: photo + editable form (type, color, etc.). The form should
   be EDITABLE because photo auto-detection can be wrong.
2. View the wardrobe as a list/grid.
3. Simple "what to wear today" suggestion (respecting status + weather).
LATER (don't build yet):
- "Before you buy" scanner: photograph an item in a store → tell the user
  if they already own something similar, or if it fills a gap.
- Dead-stock report: items not worn in X months.
- Wardrobe gap analysis.
- Outfit suggestions that explain WHY (teach the non-fashion user).

## How I want to work
I am directing the build but I do NOT write code myself yet. Explain what
you're doing in plain language. Go one small step at a time. Show me the
change before applying it.