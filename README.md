# Carbon Footprint Calculator

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-5.0-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![SDG 13](https://img.shields.io/badge/UN_SDG_13-Climate_Action-3F7E44)](https://sdgs.un.org/goals/goal13)

**Calculate, analyze and reduce your personal carbon footprint.**

**Carbon Footprint Calculator** is a full-stack sustainability analytics web application built with **React, TypeScript, Express.js, Tailwind CSS, Recharts, and Zod**. Developed as a **B.Tech Computer Science and Engineering — Minor Project** aligned with **UN Sustainable Development Goal 13 — Climate Action**, it converts everyday lifestyle habits into annualized CO₂ emission estimates, interactive visualizations, real-time reduction simulations, personalized mitigation recommendations, and a **Carbon Passport** profile.

---

## Table of Contents

- [Problem Statement & Motivation](#problem-statement--motivation)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Repository Structure](#repository-structure)
- [Emission Model & Methodology](#emission-model--methodology)
- [Dataset Details](#dataset-details)
- [Getting Started](#getting-started)
- [How to Use the Application](#how-to-use-the-application)
- [API Documentation](#api-documentation)
- [Verification & Build Checks](#verification--build-checks)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [Authors & Acknowledgements](#authors--acknowledgements)

---

## Problem Statement & Motivation

While industrial and national greenhouse gas inventories are tracked extensively, individuals rarely have simple, transparent, and interactive tools to quantify how daily choices—commuting, household electricity consumption, dietary habits, and weekly waste—translate into annual CO₂ emissions. Many existing calculators are overly technical, static, and fail to show how concrete behavioral adjustments affect a user's environmental impact.

**Carbon Footprint Calculator** bridges the gap between climate awareness and personal action by pairing standardized emission factors (EPA/IPCC) with an interactive analytics dashboard, real-time "what-if" reduction sliders, personalized guidance, and an educational **ML Insights** research overview.

---

## Project Objectives

1. **Accessible Personal Carbon Accounting**: Collect intuitive daily/monthly lifestyle inputs across four core emission categories (transport, electricity, diet, and waste).
2. **Transparent Calculation & Scoring**: Compute annual CO₂ emissions (kg/year) with standardized coefficients, a normalized 0–100 **Carbon Score**, and an AI-adjusted variance estimate.
3. **Interactive Visual Analytics**: Present category breakdowns, global average comparisons, and live reduction simulations using responsive charts.
4. **Actionable Sustainability Guidance**: Automatically detect the user's highest-emitting category and generate tailored recommendations with estimated annual savings.
5. **Personalized Climate Context**: Translate raw CO₂ figures into relatable metrics via the **Carbon Passport** (Eco Archetype, Country Carbon Match, Paris 1.5°C target gap, and 10/20/30-year lifetime projections).
6. **Lightweight, Zero-Database Deployment**: Run locally on any machine with Node.js without requiring external database servers or secret API keys.

---

## Key Features

- **Lifestyle Input Calculator (`/`)**: Validated form (React Hook Form + Zod) capturing daily travel distance & transport mode (`car`, `bike`, `public_transport`), monthly electricity consumption (`kWh`), diet type (`non_vegetarian`, `vegetarian`, `vegan`), and weekly waste generation (`kg`).
- **Carbon Footprint Dashboard (`/dashboard`)**:
  - **Total CO₂ Footprint** (kg/year) and equivalent number of mature trees required to offset emissions (`totalCO2 / 21`).
  - **Carbon Score (0–100)** with color-coded classifications: `Eco-Friendly`, `Moderate`, and `High Emission`.
  - **AI Predicted CO₂** comparing a weighted lifestyle adjustment against the deterministic base calculation.
  - **Smart Insights & Dynamic Recommendations** highlighting the dominant emission category and estimated annual CO₂ savings.
  - **Interactive Charts (Recharts)**: Category Emission Breakdown Donut Chart and Global Comparison Bar Chart (`Your Footprint` vs. `AI Predicted` vs. `Global Avg 4,000 kg/yr`).
  - **Real-Time Reduction Simulator**: Interactive sliders (0–100%) for Travel Reduction and Electricity Reduction with instant recalculation of reduced footprint, kg saved, and percentage improvement.
- **Carbon Passport**:
  - **Eco Archetype**: Assigns 1 of 8 sustainability personas (*Eco Warrior*, *Green Commuter*, *Omnivore Impact*, *Energy Enthusiast*, *Road Warrior*, *Urban Balancer*, *Carbon Moderate*, *Carbon Giant*) with a tailored pro tip.
  - **Country Carbon Match**: Matches the user's annual footprint to the nearest per-capita benchmark across 17 countries and evaluates alignment against the **Paris Agreement 1.5°C target (2,500 kg/yr)**.
  - **Lifetime Projection**: Estimates cumulative 10-, 20-, and 30-year CO₂ impact in tonnes alongside equivalent short-haul flights, kilometers driven, and trees required to offset.
- **Recent Calculations History**: Retains the 5 most recent calculations in memory for quick comparison during a session.
- **ML Insights Research Page (`/ml-insights`)**: Educational breakdown of 5 regression algorithms (Linear Regression, Random Forest, Gradient Boosting/XGBoost, MLP Neural Network, SVR) with interactive comparative visualizations (Radar, Feature Importance, RMSE, Convergence Curve), external open dataset references, and a transparent explanation of how the runtime calculation layer works.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript 5.6, Vite 7, Wouter (routing), TanStack React Query 5 |
| **UI & Styling** | Tailwind CSS 3.4, shadcn/ui (Radix UI primitives), Framer Motion, Lucide React |
| **Data Visualization** | Recharts 2.15 (Pie/Donut, Bar, Radar, Line charts) |
| **Backend** | Node.js 20+, Express 5, TypeScript (`tsx` in dev, `esbuild` CJS bundle in prod) |
| **Validation & Shared Contract** | Zod 3.24, React Hook Form + `@hookform/resolvers` |
| **Storage** | Lightweight in-memory ring buffer (last 5 calculations, zero DB setup) |

---

## System Architecture

```mermaid
flowchart TD
    User["User Browser (React + Vite SPA)"]
    CalcPage["Calculator Page (/)"]
    DashPage["Dashboard & Carbon Passport (/dashboard)"]
    MLPage["ML Insights Research View (/ml-insights)"]
    Shared["Shared Zod Schemas & Typed API Contract (shared/)"]
    API["Express.js REST API (server/routes.ts)"]
    Engine["Emission Factor Engine + Scoring + AI Adjustment Layer"]
    Store["In-Memory History Store (server/storage.ts, max 5 records)"]

    User --> CalcPage
    User --> DashPage
    User --> MLPage

    CalcPage -- "POST /api/emissions (validated via Zod)" --> API
    DashPage -- "GET /api/recent (React Query)" --> API
    Shared -. "Shared Input/Output Types" .-> CalcPage
    Shared -. "Shared Input/Output Types" .-> API

    API --> Engine
    Engine --> Store
    Store --> API
```

In development (`npm run dev`), Express mounts Vite in middleware mode so both the API and React client are served from a single port (`3000` by default). In production (`npm run build && npm start`), Vite builds static assets into `dist/public`, `esbuild` bundles the server into `dist/index.cjs`, and Express serves both the static SPA and `/api/*` routes on `PORT` (`5000` by default).

---

## Repository Structure

```text
.
├── client/
│   ├── index.html                        # HTML entry point & Google Fonts
│   ├── requirements.md                   # Frontend package & storage notes
│   ├── public/
│   │   └── favicon.png                   # Application favicon
│   └── src/
│       ├── main.tsx                      # React DOM entry point
│       ├── App.tsx                       # Wouter router & providers
│       ├── index.css                     # Tailwind green sustainability theme & glass styles
│       ├── pages/
│       │   ├── home.tsx                  # Lifestyle input calculator form
│       │   ├── dashboard.tsx             # Analysis dashboard, charts, simulator & history
│       │   ├── ml-insights.tsx           # ML research overview, charts & dataset references
│       │   └── not-found.tsx             # 404 fallback page
│       ├── components/
│       │   ├── layout.tsx                # Sticky header, navigation bar & page wrapper
│       │   ├── carbon-passport.tsx       # Eco Archetype, Country Match & Lifetime Projections
│       │   ├── recommendation-card.tsx   # Highest-impact category recommendations
│       │   └── ui/                       # shadcn/ui Radix primitives
│       ├── hooks/
│       │   ├── use-emissions.ts          # React Query hooks with Zod response parsing
│       │   ├── use-mobile.tsx            # Responsive viewport helper
│       │   └── use-toast.ts              # Toast notification store
│       └── lib/
│           ├── queryClient.ts            # TanStack Query client configuration
│           └── utils.ts                  # Tailwind `cn` class-name merger
├── server/
│   ├── index.ts                          # Express app setup, request logging & HTTP server
│   ├── routes.ts                         # REST endpoints, emission engine & recommendations
│   ├── storage.ts                        # In-memory recent calculation store (cap: 5)
│   ├── vite.ts                           # Vite dev middleware integration
│   └── static.ts                         # Production static file & SPA fallback server
├── shared/
│   ├── schema.ts                         # Zod schemas & TypeScript types
│   └── routes.ts                         # Typed API endpoint contract
├── script/
│   └── build.ts                          # Production Vite client + esbuild server bundler
├── data/
│   └── carbon_footprint_dataset.csv      # Anonymized 1,400-row lifestyle reference dataset
├── .env.example                          # Environment variable template (no secrets needed)
├── .gitignore                            # Ignore rules for dependencies, builds & local state
├── components.json                       # shadcn/ui component configuration
├── package.json                          # Project metadata, scripts & dependencies
├── package-lock.json                     # Deterministic npm lockfile
├── postcss.config.js                     # PostCSS plugins (Tailwind + Autoprefixer)
├── tailwind.config.ts                    # Tailwind CSS design tokens
├── tsconfig.json                         # Strict TypeScript compiler configuration
├── vite.config.ts                        # Vite bundler & path aliases (`@`, `@shared`)
└── README.md                             # Project documentation
```

---

## Emission Model & Methodology

### 1. Standardized Emission Factors (`server/routes.ts`)

All emissions are annualized to **kg CO₂/year**:

| Category | Input Unit | Emission Factor | Annualization Formula |
| :--- | :--- | :--- | :--- |
| **Transport — Car** | Daily distance (`km/day`) | `0.21 kg CO₂/km` | `distance × 0.21 × 365` |
| **Transport — Bike** | Daily distance (`km/day`) | `0.10 kg CO₂/km` | `distance × 0.10 × 365` |
| **Transport — Public Transport** | Daily distance (`km/day`) | `0.05 kg CO₂/km` | `distance × 0.05 × 365` |
| **Electricity** | Monthly usage (`kWh/month`) | `0.82 kg CO₂/kWh` | `kWh × 0.82 × 12` |
| **Food — Vegan** | Diet selection | `0.80 kg CO₂/day` | `0.80 × 365` |
| **Food — Vegetarian** | Diet selection | `1.50 kg CO₂/day` | `1.50 × 365` |
| **Food — Non-Vegetarian** | Diet selection | `3.00 kg CO₂/day` | `3.00 × 365` |
| **Waste** | Weekly waste (`kg/week`) | `0.50 kg CO₂/kg` | `waste × 0.50 × 52` |

### 2. AI Adjustment Layer

To model real-world lifestyle variability (e.g., driving patterns, appliance efficiency, seasonal grid mix) beyond deterministic emission factors, the backend applies a lightweight stochastic adjustment layer:

$$\text{aiCO}_2 = \text{round}\big(\text{totalCO}_2 \times m\big), \quad m \in [0.95,\; 1.05]$$

> **Transparency Note**: As documented on the in-app `/ml-insights` page, the live Node.js backend uses this deterministic EPA/IPCC emission factor engine plus lightweight stochastic adjustment rather than running an external Python/XGBoost inference server. The charts and metrics shown on `/ml-insights` serve as an educational comparative reference for ML regression models in carbon accounting.

### 3. Carbon Score (0–100)

| Annual CO₂ (`kg/yr`) | Classification | Score Range |
| :--- | :--- | :--- |
| `< 2,000` | **Eco-Friendly** | `90 – 100` |
| `2,000 – 4,000` | **Moderate** | `60 – 89` |
| `> 4,000` | **High Emission** | `0 – 59` |

---

## Dataset Details

The repository includes an anonymized reference dataset at [`data/carbon_footprint_dataset.csv`](data/carbon_footprint_dataset.csv) containing synthetic/benchmark daily lifestyle records suitable for exploratory data analysis or training standalone ML regression models:

- **Records**: `1,400` daily entries across `200` anonymized users (`user_id` 1–200)
- **Columns (12)**: `user_id`, `day_type`, `transport_mode`, `distance_km`, `electricity_kwh`, `renewable_usage_pct`, `food_type`, `screen_time_hours`, `waste_generated_kg`, `eco_actions`, `carbon_footprint_kg`, `carbon_impact_level`
- **Verified Distribution**:
  - **Transport modes**: Bike (`291`), Walk (`290`), Bus (`276`), EV (`272`), Car (`271`)
  - **Food types**: Non-Veg (`474`), Mixed (`472`), Veg (`454`)
  - **Impact levels**: Medium (`869`), Low (`337`), High (`194`)
  - **Daily CO₂ footprint**: Min `1.79 kg`, Max `16.02 kg`, Mean `7.98 kg/day`
- **Privacy**: Contains zero personally identifiable information (PII).

Additional public benchmark datasets referenced in the `/ml-insights` research view:
- [Our World in Data — CO₂ & Greenhouse Gas Emissions](https://ourworldindata.org/co2-and-greenhouse-gas-emissions)
- [U.S. EPA GHG Emission Factors Hub](https://www.epa.gov/climateleadership/ghg-emission-factors-hub)
- [World Bank Climate Change Data](https://data.worldbank.org/topic/climate-change)
- [IPCC AR6 Scenario Database](https://data.ene.iiasa.ac.at/ar6/)
- [Kaggle — Individual Carbon Footprint Calculation Dataset](https://www.kaggle.com/datasets/dumanmesut/individual-carbon-footprint-calculation)

---

## Getting Started

### Prerequisites

- **Node.js**: `v20.x` or higher (tested on `v20.17.0`)
- **npm**: `v10.x` or higher (tested on `v10.8.2`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/siddhesh8989/Carbon-Footprint-Calculator.git
cd Carbon-Footprint-Calculator

# 2. Install dependencies
npm install
```

> No database setup, `.env` file, or external API keys are required. Environment variables (`PORT`, `NODE_ENV` — documented in [`.env.example`](.env.example)) are read directly from the shell environment (for example `PORT=8080 npm start`, or `node --env-file=.env dist/index.cjs` on Node 20.6+).

### Running in Development Mode

Starts the Express backend and Vite frontend with Hot Module Replacement (HMR) on **port 3000**:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building & Running for Production

```bash
# Type-check TypeScript across client, server, and shared modules
npm run check

# Build frontend (dist/public) and bundle backend (dist/index.cjs)
npm run build

# Start production server (defaults to http://localhost:5000; override with PORT)
npm start
```

To run production on a custom port:

```bash
PORT=3000 npm start
```

---

## How to Use the Application

1. **Calculate Footprint (`/`)**: Enter your daily travel distance (`km`), select a transport mode, input your monthly electricity bill (`kWh`), choose a diet type, and enter weekly waste (`kg`), then click **Calculate Impact**.
2. **Explore Your Dashboard (`/dashboard`)**: Review your annual CO₂ footprint, tree offset equivalent, Carbon Score, AI prediction variance, category pie chart, global comparison bar chart, and highest-impact recommendations.
3. **Simulate Reductions**: Drag the **Travel Reduction** and **Electricity Reduction** sliders to see real-time savings in `kg CO₂/yr` and percentage improvement.
4. **Inspect Your Carbon Passport**: View your assigned **Eco Archetype**, nearest **Country Carbon Match**, **Paris 1.5°C alignment**, and **10 / 20 / 30-year lifetime projections**.
5. **Explore ML Research (`/ml-insights`)**: Navigate to **ML Insights** in the top header to review comparative regression algorithm benchmarks, feature importance charts, datasets, and methodology notes.

---

## API Documentation

### `POST /api/emissions`

Calculates annual CO₂ emissions, Carbon Score, AI-adjusted estimate, insights, and recommendations, and stores the result in the in-memory recent history buffer.

**Request Body (`application/json`):**

```json
{
  "travelDistance": 15,
  "transportType": "car",
  "electricityConsumption": 250,
  "dietType": "vegetarian",
  "wasteGeneration": 5
}
```

- `travelDistance`: number `>= 0` (km/day)
- `transportType`: `"car" | "bike" | "public_transport"`
- `electricityConsumption`: number `>= 0` (kWh/month)
- `dietType`: `"vegan" | "vegetarian" | "non_vegetarian"`
- `wasteGeneration`: number `>= 0` (kg/week)

**Success Response (`201 Created`):**

```json
{
  "id": 1,
  "travelDistance": 15,
  "transportType": "car",
  "electricityConsumption": 250,
  "dietType": "vegetarian",
  "wasteGeneration": 5,
  "transportEmission": 1150,
  "electricityEmission": 2460,
  "foodEmission": 548,
  "wasteEmission": 130,
  "totalCO2": 4287,
  "aiCO2": 4466,
  "carbonScore": {
    "score": 55,
    "level": "High Emission"
  },
  "insights": "Electricity contributes the highest emissions due to high usage. Focus here for maximum impact.",
  "recommendations": [
    "Replace traditional bulbs with LED lights — up to 75% energy savings.",
    "Unplug electronics when not in use to eliminate phantom power draw.",
    "Consider a smart thermostat or solar panels to cut electricity consumption."
  ],
  "potentialReduction": 861,
  "createdAt": "2026-12-22T20:55:49.766Z"
}
```

**Validation Error (`400 Bad Request`):**

```json
{
  "message": "Distance must be positive",
  "field": "travelDistance"
}
```

### `GET /api/recent`

Returns up to the **5 most recent** emission calculations stored in memory (newest first).

**Success Response (`200 OK`):** JSON array of `EmissionResult` objects (`[]` when no calculations have been submitted yet).

---

## Verification & Build Checks

The following checks were executed and verified on **Node.js v20.17.0 / npm v10.8.2**:

| Check | Command | Result |
| :--- | :--- | :--- |
| TypeScript Strict Type Check | `npm run check` (`tsc`) | Passed (0 errors) |
| Production Client + Server Build | `npm run build` | Passed (`dist/public` + `dist/index.cjs` built cleanly) |
| Frontend Routes & Assets | `GET /`, `/dashboard`, `/ml-insights`, `/favicon.png` | `200 OK` |
| Empty History Endpoint | `GET /api/recent` | `200 OK` (`[]`) |
| Emission Calculation | `POST /api/emissions` (valid Eco-Friendly / Moderate / High payloads) | `201 Created` with verified totals & score |
| Input Validation | `POST /api/emissions` (negative distance, bad enum, empty payload) | `400 Bad Request` with Zod field error |
| Populated History Cap | `GET /api/recent` (after 7 submissions) | `200 OK` returning 5 newest calculations |

---

## Limitations

- **In-Memory Persistence**: Calculation history is stored in server memory (capped at 5 entries) and resets when the server restarts.
- **Simulated Runtime AI Layer**: The live `aiCO2` prediction applies a ±5% weighted stochastic multiplier over EPA/IPCC base calculations rather than executing a live trained Python ML model on the backend.
- **Generalized Emission Factors**: Uses fixed average emission coefficients rather than region-specific real-time electricity grid carbon intensity or vehicle fuel economy data.
- **Single-Session Scope**: No user authentication or multi-user account profiles are implemented.

---

## Future Improvements

- Integrate a dedicated ML inference service (e.g., ONNX Runtime or Python FastAPI with scikit-learn/XGBoost) trained on `data/carbon_footprint_dataset.csv` and larger open datasets.
- Add optional persistent database storage (PostgreSQL or SQLite) with longitudinal monthly trend tracking.
- Support region-specific electricity grid emission factors via live carbon intensity APIs.
- Expand lifestyle inputs to include flights, heating fuel, shopping habits, and renewable energy percentage.
- Add downloadable PDF Carbon Passport reports and automated unit/E2E test suites (Vitest + Playwright).

---

## Authors & Acknowledgements

- **Siddesh Sonawane** — GitHub: [@siddhesh8989](https://github.com/siddhesh8989)
- **Divya Dharshini K** — Minor Project Collaborator
- **Academic Context**: B.Tech Computer Science and Engineering — Minor Project (*Carbon Footprint Calculator*), aligned with **UN Sustainable Development Goal 13 — Climate Action**.

### References & Credits
- U.S. EPA Greenhouse Gas Emission Factors Hub
- IPCC Sixth Assessment Report (AR6) & Paris Agreement 1.5°C Climate Pathways
- Our World in Data & World Bank Climate Change Open Data
- Built with [React](https://react.dev/), [Vite](https://vitejs.dev/), [Express](https://expressjs.com/), [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), and [Recharts](https://recharts.org/)
