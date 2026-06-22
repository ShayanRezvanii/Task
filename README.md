# ProductHub

A small product management app built with Next.js (App Router), TypeScript, and Tailwind CSS. It covers the four core flows: browsing products, viewing a single product, filtering/sorting, and adding a new product.

## Stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS
- Zod for validation
- No external services — data lives behind a small REST API implemented with Next.js Route Handlers

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. The catalog starts seeded with 10 products.

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Architecture

```
app/
  products/
    page.tsx          Server Component — product list, reads filters from the URL
    loading.tsx        Suspense fallback (skeleton) for the list route
    [id]/page.tsx       Server Component — product detail
    new/page.tsx        Server Component shell that renders the client form
  api/
    products/route.ts          GET (list + filters), POST (create)
    products/[id]/route.ts     GET (single product)
components/
  ui/            Generic primitives (Button, Input, Select, Textarea, Badge, Spinner)
  layout/        Navbar, Container
  products/      Feature components (ProductCard, ProductGrid, ProductFilters, ProductForm, ...)
lib/
  db.ts          In-memory data store (seed data + query/create logic)
  api.ts         fetch wrapper used by both server and client code to talk to the API routes
  validation.ts  Shared Zod schema, used for both client-side and server-side validation
  types.ts, constants.ts, utils.ts
```

### Why a real API layer instead of calling the data store directly from pages

Server Components could call `lib/db.ts` directly, but that would skip the part of the assignment that asks for "communication with an API." Instead, `app/api/products/*` are real REST endpoints, and `lib/api.ts` is the one place that knows how to call them. Both Server Components (SSR) and the client form (CSR) go through that same module — the only difference is *where* the `fetch` runs.

### SSR vs CSR, concretely

- `/products` and `/products/[id]` are **Server Components**. They fetch data on the server (`cache: "no-store"`, since the catalog changes at runtime) and render full HTML — no loading spinner on first load, good for SEO.
- `/products` reads its filters from `searchParams`. The filter bar (`ProductFilters`) is a **Client Component** that only updates the URL (`router.push`) with `useTransition` for pending-state feedback; the actual filtering/sorting happens server-side on the next render. This keeps the data logic in one place (the API/data layer) instead of duplicating it on the client.
- `/products/new` is a thin Server Component that renders `ProductForm`, a **Client Component**, since the form needs local state, validation feedback, and `fetch` on submit.

### Data

There's no real database — `lib/db.ts` holds an in-memory array seeded with 10 products. It's enough to demonstrate the full read/write/filter flow without external dependencies. The store resets when the dev server restarts; swapping in a real database would only mean changing `lib/db.ts`, since it's the only module that touches storage.

### Validation

`lib/validation.ts` exports one Zod schema used in two places: the POST route handler (server-side, authoritative) and `ProductForm` (client-side, for instant feedback). Same rules, no duplication.

## Known limitations

- Data is in-memory, not persisted to disk — intentional, given the scope.
- Product images are generated gradient placeholders (initial letter, colored by category) rather than real images.
