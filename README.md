# MealPlan — Subscription Delivery Admin (Portfolio Demo)

A full-stack admin portal for a fictional meal-subscription delivery business:
compose meal **plans** from products, manage **delivery slots**, track **orders**
with full financial breakdowns, and generate the **daily production report** the
kitchen works from — exportable to PDF.

> **Portfolio demo.** This is a from-scratch reimplementation built to
> demonstrate the architecture of a real production system I worked on.
> It contains no proprietary code, and **all data is fictional** (names like
> *Alex Sample* are deliberate).

**Live demo:** <https://usama-hafeez.github.io/meal-planner-demo/> — click
**"Enter demo"** on the sign-in screen (or use any credentials + any 6-digit OTP).

## Architecture

```
meal-planner-demo/
├── admin/   Angular 22 admin portal ──► deployed to GitHub Pages
│            NgRx · Angular Material · ngx-charts · jsPDF
│            angular-in-memory-web-api simulates the REST API in the browser
│
└── api/     NestJS 10 reference API ──► runnable locally
             TypeORM · SQLite (zero setup) or MySQL (docker-compose)
             JWT auth (login + OTP) · same REST routes the frontend calls
```

The deployed demo is **fully static**: an in-memory mock backend intercepts
`HttpClient` calls, so the app behaves like it's talking to a real REST API —
including latency, CRUD persistence (per session), and query behaviour. The
same seed dataset (`admin/src/app/mock/seed-data.ts`) drives both the mock
backend and the NestJS seeder, and order dates are generated relative to
"today" so the dashboard and reports always show live-looking activity.

A single environment flag (`useMockApi`) switches the frontend from the
in-memory backend to the real NestJS API.

## Modules

| Module | Highlights |
|---|---|
| **Auth** | Sign-in + OTP verification flow (demo mode: any credentials / any 6-digit code), route guard, JWT in localStorage |
| **Dashboard** | KPI tiles (published plans, orders today, 14-day revenue, meals to prepare) + orders trend and orders-by-plan charts |
| **Plans** ⭐ | CRUD, category/type from code-lists, compose a plan from meals with per-day quantities, publish/unpublish, price history |
| **Delivery slots** ⭐ | CRUD bound to meal time (Breakfast / Lunch / Dinner) + time window |
| **Orders** ⭐ | Filterable list (status, plan, date range) with pagination; detail view with financial breakdown (subtotal, discount, tax, grand total), linked slot, status workflow |
| **Reports** ⭐ | **Daily production report** — meals the kitchen must prepare for a date, grouped by delivery slot; orders/revenue by plan; **PDF export** (jsPDF) |
| **Products** | Meal catalog with **immutable price history** (every price change appends a row) |
| **Customers** | Customer list with addresses and delivery zones |
| **Code lists** | Admin-managed lookup values (statuses, categories, meal times) |
| **Settings** | System settings + image-upload UI (S3-backed in production; mocked here) |

## Run it locally

### Frontend only (same as the live demo)

```bash
cd admin
npm install --legacy-peer-deps
npm start          # http://localhost:4200 — in-memory mock API
```

### Full stack (Angular + NestJS + SQLite)

```bash
# 1. API — seed the database and start
cd api
npm install
npm run seed       # seeds SQLite from the shared sample dataset
npm run start:dev  # http://localhost:3000/api

# 2. Frontend — pointed at the real API
cd ../admin
npm start -- --configuration local-api
```

Sign in with `admin@mealplan.demo` / `demo1234` (any 6-digit OTP).

Prefer MySQL to match the production shape? `docker compose up -d` inside
`api/`, then run the API with `DB_TYPE=mysql` (see `api/.env.example`).

## Tech stack

**Frontend:** Angular 22 (standalone components, signals, zoneless), NgRx
(store + effects), Angular Material (M3), ngx-charts, jsPDF,
angular-in-memory-web-api.

**Backend (reference):** NestJS 10, TypeORM 0.3, better-sqlite3 (or MySQL 8),
`@nestjs/jwt` auth with an OTP step, class-validator DTOs.

**Deploy:** GitHub Actions → GitHub Pages (static; SPA fallback via
`404.html`, `.nojekyll`).

## Deployment

Every push to `main` builds `admin/` with
`--base-href /meal-planner-demo/` and publishes it to the `gh-pages` branch
(`.github/workflows/deploy.yml`). Repo Settings → Pages must serve from the
`gh-pages` branch (one-time setup).

## License

MIT — see [LICENSE](LICENSE). Built as a portfolio demonstration; all names,
prices and orders are invented.
