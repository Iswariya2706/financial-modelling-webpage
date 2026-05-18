# Consulting Portfolio — Business Decision Intelligence

A premium, single-page consulting portfolio website built with TanStack Start, React 19, and Tailwind CSS v4. Positioned as a boutique advisory site for financial planning, BI dashboards, and MSME analytics.

---

## 🚀 Quick Start

### Prerequisites
- [Bun](https://bun.sh) (recommended) or Node.js 20+
- Git

### Install & Run

```bash
# Install dependencies
bun install

# Start the dev server (http://localhost:8080)
bun run dev

# Type-check + production build
bun run build

# Preview the production build locally
bun run start
```

The dev server hot-reloads on file changes. The production build outputs a Cloudflare Worker bundle (see `wrangler.jsonc`).

---

## 🧱 Tech Stack

| Layer | Tech | Why |
|---|---|---|
| **Framework** | [TanStack Start v1](https://tanstack.com/start) | Full-stack React 19 with SSR, file-based routing, and server functions |
| **UI Library** | React 19 | Modern component model with concurrent rendering |
| **Build Tool** | Vite 7 | Fast HMR, optimized production builds |
| **Routing** | TanStack Router | Type-safe, file-based routes in `src/routes/` |
| **Styling** | Tailwind CSS v4 | Utility-first, configured via `src/styles.css` (no `tailwind.config.js`) |
| **Components** | shadcn/ui + Radix UI | Accessible, unstyled primitives under `src/components/ui/` |
| **Typography** | Manrope (display) + Inter (body) | Premium consulting aesthetic |
| **Color System** | `oklch()` design tokens | Perceptually uniform dark charcoal + ivory + muted gold palette |
| **Icons** | lucide-react | Lightweight SVG icon set |
| **Data Fetching** | TanStack Query | Caching & async state (available, unused on landing) |
| **Deployment** | Cloudflare Workers | Edge runtime via `@cloudflare/vite-plugin` |
| **Language** | TypeScript (strict) | Type safety end-to-end |

---

## 📁 Project Structure

```
.
├── src/
│   ├── routes/
│   │   ├── __root.tsx          # Root layout: HTML shell, providers, <Outlet />
│   │   ├── index.tsx           # 🏠 The portfolio page (Hero → Services → Cases → Contact)
│   │   └── routeTree.gen.ts    # Auto-generated route tree (DO NOT EDIT)
│   │
│   ├── components/ui/          # shadcn/ui primitives (button, card, dialog, etc.)
│   │
│   ├── hooks/
│   │   └── use-mobile.tsx      # Responsive breakpoint hook
│   │
│   ├── lib/
│   │   ├── utils.ts            # cn() helper for merging Tailwind classes
│   │   ├── error-capture.ts    # SSR error capture for the Worker
│   │   └── error-page.ts       # Branded 500 error page renderer
│   │
│   ├── styles.css              # 🎨 Design tokens, Tailwind import, theme variables
│   ├── router.tsx              # Router factory (QueryClient + routeTree)
│   ├── start.ts                # TanStack Start instance + middleware
│   └── server.ts               # Cloudflare Worker SSR entry with error wrapper
│
├── public/                     # Static assets served as-is
├── components.json             # shadcn/ui config
├── vite.config.ts              # Vite + TanStack Start config
├── wrangler.jsonc              # Cloudflare Worker deployment config
├── tsconfig.json               # TypeScript config (strict mode, @/* path alias)
├── package.json                # Dependencies & scripts
└── README.md                   # You are here
```

---

## 🎨 Design System

All visual decisions live in **`src/styles.css`** as CSS custom properties.

**Palette (dark consulting)**
- `--background` — deep charcoal `oklch(0.16 0.012 250)`
- `--foreground` — ivory `oklch(0.97 0.005 90)`
- `--primary` / `--accent` — muted gold `oklch(0.82 0.09 85)`
- `--surface`, `--surface-elevated`, `--hairline` — layered greys

**Typography**
- Display: **Manrope** (`--font-display`) — H1–H4, hero
- Body: **Inter** (`--font-sans`) — paragraphs, UI
- Mono: **JetBrains Mono** (`--font-mono`) — code, metrics

**Utilities**
- `.hairline` — 8% white border for subtle dividers
- `.grid-bg` — faint 48px grid background texture
- `.radial-fade` — radial mask for hero backdrops

> ⚠️ **Always use semantic tokens** (`bg-background`, `text-primary`) — never hardcode colors in components.

---

## 🗺️ Page Sections (`src/routes/index.tsx`)

The entire portfolio is composed in `index.tsx` as one cohesive page:

| Section | Purpose |
|---|---|
| **Hero** | Positioning statement + custom SVG dashboard mock |
| **Trust Strip** | Specializations & tools at a glance |
| **What I Deliver** | Outcome-focused value proposition (not "About Me") |
| **Service Pillars** | 4 grouped services: Financial Planning, Startup Finance, BI, MSME |
| **Case Studies** | Challenge → Solution → Outcome format with SVG charts |
| **Metrics** | Business impact numbers |
| **Tool Stack** | Excel, Power BI, SQL, Python |
| **Contact** | CTA to start a conversation |

---

## 🛠️ Common Tasks

**Add a new page**
1. Create `src/routes/about.tsx` with a `createFileRoute("/about")` export
2. Link to it: `<Link to="/about">About</Link>`
3. The route tree regenerates automatically

**Add a shadcn component**
Components are pre-installed under `src/components/ui/`. Import directly:
```tsx
import { Button } from "@/components/ui/button"
```

**Change the color palette**
Edit the `oklch()` values in `:root` inside `src/styles.css`. All components inherit automatically.

---

## 🚢 Deployment

The app builds to a Cloudflare Worker bundle. To deploy:

```bash
bun run build
bunx wrangler deploy
```

Configure `wrangler.jsonc` with your account/route as needed.

---

## 📜 Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Start dev server with HMR |
| `bun run build` | Type-check + production build |
| `bun run start` | Preview production build locally |
| `bun run lint` | Run ESLint |

---

Built with conviction. Designed to communicate **Business Decision Intelligence** — not financial models.
