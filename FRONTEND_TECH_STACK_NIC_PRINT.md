# Sri Manakula Vinayagar Devasthanam
## Frontend — Technology Stack Declaration
**Prepared for:** National Informatics Centre (NIC) — Server Compatibility Review  
**Document Type:** Frontend Technology Stack Brief  
**Date:** July 2026  
**Scope:** Frontend Web Application (`smvd-frontend`)

---

## 1. Application Overview

The SMVD frontend is a **server-rendered web application** built with Next.js 14 (React framework). It is a completely separate application from the backend and runs as its own process on the server. It communicates with the FastAPI backend exclusively over HTTPS. The NIC server hosts this process and serves it to end users via a reverse proxy.

---

## 2. Core Runtime

| Item | Value |
|------|-------|
| **Framework** | Next.js `14.2.4` (App Router) |
| **Runtime** | Node.js `>= 18.17.0` (Node 20 LTS recommended) |
| **Package Manager** | npm `>= 9.x` |
| **React Version** | React `18.3.1` |
| **Language** | TypeScript `5.5.2` (compiled away at build — not required at runtime) |
| **Port** | `3000` (configurable via `PORT` env var) |

> **Key point for NIC:** The only runtime requirement is **Node.js 18 or 20 LTS**. Once built, the app is started with `npm start`. No Python, no database, and no special Linux packages are required.

---

## 3. Full Dependency List (Production)

### Runtime Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | `14.2.4` | Core framework — SSR, routing, image optimisation |
| `react` | `18.3.1` | UI component library |
| `react-dom` | `18.3.1` | DOM rendering |
| `gsap` | `3.12.5` | Scroll animations and canvas interactions (runs in browser only) |
| `@gsap/react` | `2.1.1` | React integration for GSAP |
| `clsx` | `2.1.1` | CSS class utility |
| `tailwind-merge` | `2.3.0` | Tailwind class merge utility |
| `lucide-react` | `0.395.0` | SVG icon library |

### Build-Time Only (not required at runtime)

| Package | Version | Purpose |
|---------|---------|---------|
| `typescript` | `5.5.2` | Type checking — compiled away |
| `tailwindcss` | `3.4.4` | CSS framework — compiled to a single CSS file |
| `postcss` | `8.4.38` | CSS processing pipeline |
| `autoprefixer` | `10.4.19` | Vendor CSS prefixes |
| `eslint` | `8.57.0` | Code linting |

> **NIC Note:** TypeScript, Tailwind, and ESLint are **development/build tools only**. They produce no output on the server at runtime. After `npm run build`, only Node.js is needed.

---

## 4. CSS & Styling

| Technology | Details |
|------------|---------|
| **Tailwind CSS** | `v3.4.4` — Compiled to a single static CSS file at build. No Tailwind code runs on the server. |
| **Custom CSS Variables** | Design tokens (colours, spacing, easing) defined in `globals.css` |
| **Fonts** | Loaded via `next/font` — self-hosted at build time from Google Fonts once. No Google Fonts calls at runtime. |
| **No CSS-in-JS** | No styled-components, no Emotion — zero runtime CSS injection. |

---

## 5. Rendering Model

Next.js 14 App Router is used with a **hybrid rendering strategy**:

| Section | Strategy | Reason |
|---------|---------|---------|
| Homepage (scrollytelling) | Client-Side + RSC shell | GSAP canvas animations |
| Services catalogue | Client-Side Component | Horizontal scroll requires browser APIs |
| Booking form | Client-Side Component | Multi-step interactive form |
| E-Undiyal donation | Client-Side Component | Razorpay payment SDK |
| My Bookings | Client-Side Component | User auth state |
| History, Footer | Server Component (static) | No interactivity |
| SEO Metadata | `generateMetadata` (server) | Page titles, OG tags |

---

## 6. Startup & Deployment

```bash
# Step 1 — Install dependencies (run once on deploy)
npm install

# Step 2 — Build production bundle
npm run build

# Step 3 — Start production server
npm start
# Listens on port 3000 by default
```

**Recommended architecture on NIC server:**

```
Internet
    |
    v
[ NIC Nginx — HTTPS on port 443 ]
  - SSL termination
  - proxy_pass to http://localhost:3000
  - Cache headers for /_next/static/* (immutable assets)
    |
    v
[ Next.js Production Server ]
  - Command: npm start
  - Port: 3000
  - Runtime: Node.js 20 LTS
    |
    v
[ SMVD FastAPI Backend ] (separate process / server — port 8000)
```

---

## 7. Network: Outbound Calls from NIC Server

The **Next.js Node.js process itself makes zero outbound calls** at runtime. All API requests are made by the **end user's browser**, not by the server:

| Call | Destination | Made by |
|------|------------|---------|
| Services, bookings, calendar | `{API_BASE_URL}/api/v1/...` | User's browser |
| Razorpay checkout modal | `checkout.razorpay.com` | User's browser |

> **NIC Action Required:** No outbound firewall rules are needed for the frontend server process itself.

---

## 8. Static Assets

| Asset | Location | Size |
|-------|---------|------|
| Temple scrollytelling frames | `public/sequence/` | 151 JPEG images (~38 MB) |
| Icon SVGs | Inline in JS bundle | Negligible |
| Fonts | `.next/static/media/` (auto-fetched at build) | ~500 KB |

---

## 9. Environment Variables

```env
# .env.local — set on NIC server before build
NEXT_PUBLIC_API_BASE_URL=https://api.smvd.nic.in
```

> `NEXT_PUBLIC_*` variables are **baked into the client bundle at build time**. If the API URL changes, the app must be rebuilt with `npm run build`.

---

## 10. Server Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| **OS** | Ubuntu 20.04 / RHEL 8 | Ubuntu 22.04 LTS |
| **Node.js** | 18.17.0 LTS | 20.x LTS |
| **npm** | 9.x | Latest 9.x |
| **RAM** | 512 MB runtime | 1–2 GB |
| **RAM (build)** | 1 GB | 2 GB |
| **Disk** | 500 MB (build + runtime) | 1 GB |
| **Nginx** | Recommended | Required for HTTPS |

### OS Compatibility

| OS | Compatible? |
|----|-------------|
| Ubuntu 20.04 LTS | Yes |
| Ubuntu 22.04 LTS | Yes — Recommended |
| RHEL / CentOS 8, 9 | Yes |
| Debian 11 / 12 | Yes |
| Windows Server 2019/2022 | Yes (with Node.js for Windows) |

---

## 11. Summary for NIC Review

| Question | Answer |
|----------|--------|
| What runtime is required? | **Node.js 18 LTS or Node.js 20 LTS** |
| How is it built? | `npm install && npm run build` |
| How is it started? | `npm start` |
| What port does it listen on? | **3000** (configurable via `PORT` env var) |
| Does it need Python? | **No** |
| Does it need a database? | **No** — database is entirely on the backend |
| Does it need Redis / queues? | **No** |
| Does NIC server need to make outbound calls? | **No** — all API calls come from the user's browser |
| Does it need special Linux packages? | **No** — only Node.js |
| Is a reverse proxy needed? | **Yes — Nginx recommended** for HTTPS on port 443 |
| Total disk space needed | ~500 MB including `node_modules` and build; ~150 MB runtime-only |
| Can it be statically exported? | Partially — informational pages yes; booking/payment pages require the Node.js server |

---

*Document prepared by: SMVD Frontend Development Team*  
*For technical queries, contact the project lead prior to deployment on NIC infrastructure.*
