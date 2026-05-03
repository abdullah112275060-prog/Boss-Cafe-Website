# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript**: 5.9
- **Frontend**: React + Vite + Tailwind v4 + Wouter
- **Backend**: Express 5 + TypeScript (ESM, esbuild bundle)
- **Database**: PostgreSQL + Drizzle ORM
- **Auth**: JWT (`jsonwebtoken`) + bcryptjs
- **Validation**: Zod, drizzle-zod
- **Animations**: framer-motion
- **Forms**: react-hook-form + @hookform/resolvers/zod

## Artifacts

### Boss Cafe (`artifacts/boss-cafe`) — `/`
Complete restaurant website for "Boss Cafe" — a premium Pakistani fast food chain.

**Public pages:** Home, Menu (`/menu`), About (`/about`), Contact (`/contact`), Order Online (`/order`)

**Admin panel** (`/admin/login`, `/admin/dashboard`, `/admin/menu`, `/admin/themes`, `/admin/info`, `/admin/orders`):
- Protected JWT auth (admin / bosscafe123)
- Menu CRUD synced to PostgreSQL via API
- Restaurant info editing (name, tagline, address, hours, socials) — changes reflect live on public site
- Theme switcher (Classic Red / Dark Luxury / Fresh Green)
- Orders view with status management

**Key contexts:**
- `src/context/AdminContext.tsx` — all admin state; fetches `/api/menu` and `/api/settings` on load; uses JWT for mutations
- `src/context/ThemeContext.tsx` — CSS variable-based theme switching
- `src/context/CartContext.tsx` — cart state for Order page

### API Server (`artifacts/api-server`) — `/api`
Express 5 backend with PostgreSQL integration.

**Routes:**
- `POST /api/auth/login` — returns JWT (admin/bosscafe123)
- `POST /api/auth/register` — admin-only
- `GET /api/auth/me` — current user
- `GET /api/menu` — all items (public)
- `GET /api/menu/:id` — single item
- `GET /api/menu/category/:category` — by category
- `POST/PUT/DELETE /api/menu/:id` — admin CRUD
- `GET /api/orders` — admin only
- `POST /api/orders` — place order (public)
- `PUT /api/orders/:id/status` — admin status update
- `GET /api/settings` — restaurant info (public)
- `PUT /api/settings` — update info (admin)
- `PUT /api/settings/theme` — update active theme (admin)

**Middleware:** `requireAuth` (JWT verify), `requireAdmin` (role check)

## Database Schema (`lib/db/src/schema/`)
- `users` — id, username, email, password (hashed), role, createdAt
- `menu_items` — id, name, description, price, category, imageUrl, isAvailable, isSpecial, createdAt
- `orders` — id, orderId, customerName, customerPhone, items (JSONB), totalAmount, status, createdAt
- `restaurant_info` — id, name, tagline, address, phone, email, openingHours, facebook, instagram, twitter, isOpen, activeTheme, themes (JSONB)

## Key Commands

- `pnpm run typecheck` — full typecheck
- `pnpm --filter @workspace/db run push` — push DB schema to dev database
- `pnpm --filter @workspace/scripts run seed` — seed admin user, menu items, restaurant info
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Seed Data
Run once: `pnpm --filter @workspace/scripts run seed`
Creates: admin user (admin/bosscafe123), 32 menu items across 5 categories, default restaurant info.

## Secrets / Env Vars
- `DATABASE_URL` — PostgreSQL connection string (auto-provisioned by Replit)
- `JWT_SECRET` — shared env var for signing JWTs (auto-generated, stored in shared env)
- `SESSION_SECRET` — legacy
