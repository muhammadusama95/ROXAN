# Atlas — Website

The marketing site engineered as Atlas's highest-performing salesperson: convert a
skeptical COO/CIO into a booked discovery call. Built on the approved strategy, UX,
copy, and design-system foundations in `../atlas-gtm/`.

## Stack

- **Next.js 15** (App Router, RSC) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS 3.4** with design-system tokens as CSS variables
- **shadcn/ui**-style primitives (Radix under the hood)
- **Framer Motion** (reduced-motion aware)
- **react-hook-form + Zod** for forms and the server API

## Architecture

```
app/                 App Router pages, route handlers, SEO files
  api/lead/          Server-side lead intake (CRM token stays server-side)
  solutions/[vertical]  Statically-generated ABM landers
  (legal)/           Route group for legal pages
components/
  ui/                Primitives (button, input, card, accordion, badge, field)
  primitives/        Section, PageHeader layout primitives
  sections/          Composed page sections (hero, proof, why-atlas, fit, ...)
  motion/            Reveal + Metric (Framer Motion)
  forms/             BookingForm, ROIEstimator (client)
  layout/            Header, Footer, Analytics
lib/
  content/           CMS-ready typed content layer (swap point: cms.ts)
  site.ts seo.ts analytics.ts validation.ts utils.ts
```

### Design decisions
- **Tokens over hex.** Components use semantic Tailwind utilities (`bg-surface`,
  `text-ink`, `bg-action`). Light/dark is a variable remap in `app/globals.css`.
- **One CTA.** The primary action ("Book a discovery call") is defined once in
  `lib/site.ts` and routed through `CtaButton`, which fires the analytics event.
- **CMS-ready.** UI reads `lib/content` getters, never hard-coded copy. Point
  `CMS_PROVIDER` at a headless CMS and implement `lib/content/cms.ts`.
- **Analytics-ready.** `lib/analytics.ts` is provider-agnostic and typed; swap
  GA4/PostHog/Segment via env with zero component changes.
- **Security.** CSP + security headers in `next.config.mjs`; lead token server-only;
  honeypot + Zod validation on the API route.

## Getting started

```bash
cp .env.example .env.local   # fill in as needed
npm install
npm run dev                  # http://localhost:3000
npm run typecheck            # strict TS, no emit
npm run build                # production build
```

## Before launch (blocking)
- Replace every `⟦…⟧` placeholder and every `verified: false` metric with audited data.
- Wire `NEXT_PUBLIC_BOOKING_URL` (calendar embed) and `LEAD_INTAKE_ENDPOINT` (CRM).
- Confirm SOC 2 / cert claims are true; publish only what's held.
- Run the accessibility conformance gate (see `../atlas-gtm/design/09`).
