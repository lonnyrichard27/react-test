# Product Dashboard

## Setup
`pnpm install` then `pnpm run dev` (port 5173). Login with any username + 4-char password.

## Scripts
`pnpm run dev` | `pnpm run build` | `pnpm test` | `pnpm run test:watch` | `pnpm run lint` | `pnpm run preview`

## Design Decisions
- **React Query** owns all server state (products, categories, detail); **Zustand** owns only filter UI state (search, sort, page). Single source of truth, zero duplication.
- **Client-side filtering** because DummyJSON lacks combined filter/sort endpoints. All ~200 products fetched once, filtered via `useMemo` — instant UI on every keystroke.
- **react-hook-form** for the Add Product modal — declarative validation, `onTouched` mode for per-field feedback, no manual state wiring.
- **Axios** as HTTP layer, **Recharts** for the brand distribution chart, **Tailwind v4** for styling.
- **Mock auth** via httpOnly-like cookies (SameSite=Lax). `hydrate()` restores session on mount; protected routes redirect to `/login`.

## Trade-offs
- Client-side filtering won't scale past ~1k products — would need server-side pagination + filtering.
- No virtual scrolling (10 rows/page makes it unnecessary). At scale, add `react-window`.
- No E2E tests — only 18 RTL unit/integration tests. Playwright would cover full flows.
- No i18n, no dark mode toggle, no URL-synced filters.

## With More Time
URL search params for shareable filter state, Playwright E2E, dark mode, product edit/delete with optimistic updates, route-level error boundaries, skeleton for chart loading.
