# Carbon Footprint Calculator

## Overview
Calculate, analyze and reduce your personal carbon footprint. A full-stack Carbon Footprint Calculator built with React, Express, and TypeScript for a B.Tech Computer Science and Engineering Minor Project aligned with UN Sustainable Development Goal 13 — Climate Action. Features AI-adjusted prediction, real-time simulation, eco archetypes, and a Carbon Passport system. Zero database dependency — all storage is in-memory.

## Architecture
- **Frontend**: React + Vite + TailwindCSS + shadcn/ui + Recharts + Framer Motion
- **Backend**: Express.js (TypeScript) with in-memory storage (max 5 recent calculations)
- **Shared**: Zod schemas for end-to-end type safety (no Drizzle/database)
- **Routing**: Wouter (frontend), Express (backend)

## Key Features
1. **Carbon Score System** — 0–100 score with Eco-Friendly / Moderate / High Emission levels
2. **AI Prediction** — Weighted variation of base CO2 using a randomized multiplier (0.95–1.05×)
3. **Real-Time Simulation** — Sliders for travel/electricity reduction, instant JS recalculation
4. **Smart Insights** — Detects highest emission category and generates personalized message
5. **Dynamic Recommendations** — Category-specific tips with estimated potential CO2 reduction
6. **Carbon Passport** (unique differentiator):
   - **Eco Archetype** — 7 personality types based on emission profile (Eco Warrior, Road Warrior, Energy Enthusiast, etc.)
   - **Country Carbon Match** — Matches user footprint to nearest country's average (17 countries)
   - **Paris Accord Alignment** — Shows gap from 2,500 kg/yr target
   - **Lifetime Projection** — 10/20/30-year projections with flights, car km, trees equivalents
7. **Recent History** — In-memory list of last 5 calculations

## API Routes
- `POST /api/emissions` — Calculate and store emission result
- `GET /api/recent` — Return last 5 stored calculations

## Emission Factors
- Transport: car 0.21, bike 0.10, public_transport 0.05 (kg CO2/km)
- Electricity: 0.82 kg CO2/kWh
- Food: vegan 0.8, vegetarian 1.5, non_vegetarian 3.0 (kg CO2/day)
- Waste: 0.5 kg CO2/kg

## File Structure
```
client/src/
  pages/
    home.tsx         — Input form
    dashboard.tsx    — Main analysis dashboard
  components/
    carbon-passport.tsx   — Unique: Archetype + Country Match + Lifetime Projection
    recommendation-card.tsx
    layout.tsx
  hooks/
    use-emissions.ts

server/
  index.ts           — Express server entry
  routes.ts          — API routes + calculation logic
  storage.ts         — In-memory storage (no DB)
  db.ts              — Empty stub (DB removed)

shared/
  schema.ts          — Pure Zod schemas (no Drizzle)
  routes.ts          — Typed API contract
```

## Running
The "Start application" workflow runs `npm run dev` which starts both the Express API and Vite dev server on port 5000.
