# MealPlan Admin — Angular frontend

The deployed half of the demo. See the [root README](../README.md) for the
full picture.

```bash
npm install --legacy-peer-deps
npm start                            # in-memory mock API (same as the live demo)
npm start -- --configuration local-api   # against the NestJS API in ../api
npm run build                        # production build
```

Key places:

- `src/app/mock/seed-data.ts` — the fictional dataset (shared with the API seeder)
- `src/app/mock/in-memory-data.service.ts` — the zero-backend mock REST layer
- `src/app/store/` — NgRx features (orders, plans)
- `src/app/features/` — one folder per module (dashboard, plans, orders, reports, …)
- `src/environments/` — `useMockApi` flag switches mock vs. real API
