# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Boss Cafe (`artifacts/boss-cafe`) — `/`
A complete restaurant website for "Boss Cafe" — a premium Pakistani fast food chain.

**Pages:**
- `/` — Home (hero, categories, featured items, testimonials)
- `/menu` — Full menu with category filtering
- `/about` — Restaurant story, values, team
- `/contact` — Contact form, address, map placeholder
- `/order` — Order online with persistent cart sidebar

**Features:**
- 3 switchable themes: Classic Red, Dark Luxury, Fresh Green (ThemeContext)
- Persistent cart with quantity controls (CartContext)
- Mobile-responsive with hamburger nav
- framer-motion animations throughout
- Menu data in `src/data/menuData.ts` (32 items across 5 categories)

### API Server (`artifacts/api-server`) — `/api`
Express 5 backend with health check endpoint.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
