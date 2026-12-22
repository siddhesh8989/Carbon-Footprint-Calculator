## Frontend Packages
- `recharts` — Interactive data visualizations (donut breakdown chart, global comparison bar chart, ML algorithm radar, feature importance, RMSE, and convergence charts)
- `framer-motion` — Smooth page transitions and staggered card animations
- `lucide-react` — Sustainability and UI iconography
- `wouter` — Lightweight client-side routing (`/`, `/dashboard`, `/ml-insights`)
- `@tanstack/react-query` — Server state management and API caching
- `zod` + `react-hook-form` — End-to-end typed schema validation

## Storage Notes
The application uses lightweight in-memory storage on the Express backend (retaining the 5 most recent calculations) and requires no external database setup.
