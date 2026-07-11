# 1. Sitemap & Page Hierarchy

## Design principle: a shallow, conversion-shaped tree

Enterprise buyers punish complexity. A deep, sprawling site signals a sprawling,
hard-to-buy company. **Every page must earn its slot by serving the discovery-call
goal.** We keep the tree shallow (max 2 levels deep from home) and route all paths
back to one action.

## Complete sitemap

```
HOME  ● (primary conversion surface)
│
├── HOW IT WORKS  ● (proof of competence / method)
│     └── (no children — one strong page, not a section maze)
│
├── RESULTS  ● (proof of outcome)
│     ├── Case Study: [Vertical A — e.g. Insurance ops]
│     └── Case Study: [Vertical B — e.g. Healthcare RCM]
│
├── SECURITY & TRUST  ● (CIO/CISO diligence home)
│     └── Trust packet (downloadable) — asset, not a page
│
├── COMPANY  ○ (competence + permanence, lower intent)
│     ├── Leadership / About
│     └── Careers  (permanence signal; not a conversion page)
│
├── FOR [VERTICAL A]  ◑ (ABM/paid landing — mirrors home, vertical-specific)
├── FOR [VERTICAL B]  ◑ (ABM/paid landing)
│
├── ROI ESTIMATOR  ● (conversion accelerator / micro-conversion)
│
├── BOOK A DISCOVERY CALL  ●●● (THE conversion event)
│
└── INSIGHTS / POV  ○ (nurture + top-of-funnel credibility)
      └── [individual articles / executive briefs]

Utility (footer / legal, not in primary nav):
   Privacy · Terms · Security summary · Contact · Status
```

**Legend:** ●●● conversion event · ● high-intent conversion surface ·
◑ paid/ABM entry · ○ lower-intent / supporting

## Primary navigation (5 items + 1 button — deliberately minimal)

```
[ Atlas ]   How it works   Results   Security & Trust   Company        [ Book a discovery call ]
```

- **Why only 5:** Hick's Law — every added nav choice delays the decision we want
  (book the call). Insights, ROI Estimator, and Vertical pages are reached
  *contextually* (in-body links, ads, source-based routing), not from top nav.
- **The CTA button is visually distinct and persistent** in the header on every page.
- **No mega-menu, no dropdowns** on desktop primary nav — flat and confident.

## Page hierarchy by intent & priority

| Tier | Pages | Buyer intent | UX priority |
|---|---|---|---|
| **T0 — Convert** | Book a Discovery Call | Ready to act | Zero friction, max trust reinforcement |
| **T1 — Persuade** | Home, Vertical landers | Evaluating fit | Skim-optimized, proof-dense, CTA-saturated |
| **T2 — Validate** | How It Works, Results, Security & Trust, ROI Estimator | Diligence | Depth on demand, ungated, credibility-first |
| **T3 — Support** | Company, Insights, Careers | Context / nurture | Present, not prominent |
| **T4 — Utility** | Legal, Contact, Status | Compliance / edge cases | Footer only |

## Routing logic (how a visitor flows)

- **Cold, in-ICP (from outbound/ABM):** → Vertical lander → proof → How It Works →
  Book. (Vertical lander is the sharpest first impression.)
- **Cold, generic (from content/organic):** → Home → proof → How It Works → Book.
- **CIO/technical (referred by champion):** → Security & Trust → How It Works → Book
  (technical-call variant).
- **Researcher (not ready):** → ROI Estimator or Insights → email capture → nurture →
  return → Book.

## Pages we deliberately do NOT build (anti-bloat)

- ❌ **Separate "Features" / "Product" page** — this is a services-led, consultative
  sale; a feature catalog answers questions the buyer isn't asking and dilutes the
  outcome story. "How It Works" carries the necessary substance.
- ❌ **"Solutions by role/industry/use-case" matrix** — premature; creates thin,
  duplicative pages. Two vertical landers only, expanded on proof.
- ❌ **Pricing page** (pending founder decision) — if used, it's a "how pricing works"
  narrative, not a table.
- ❌ **Blog for SEO volume** — Insights is *quality POV*, not a content farm; a thin
  blog erodes the premium, credible positioning.
- ❌ **Resource library / gated content maze** — gating trust content contradicts the
  [Trust Strategy](../07-trust-strategy.md).

---

## Challenge & Resolution

**Objection (raised internally by the IA lead):**
*"Five nav items is aggressive for enterprise. Buyers expect Product, Solutions,
Resources, Pricing, Company, Contact. Won't a sparse nav feel like a thin startup and
hurt credibility?"*

**Response (conversion lead):**
Credibility for *this* buyer comes from **proof and security depth, not nav breadth.**
A bloated nav is the tell of a company still finding its story. The pages a skeptical
COO/CIO actually needs — how it works, results, security — are all one click away.
Every nav item we *don't* add is a decision we don't force on the buyer. We tested the
mental model against the buyer's real questions ("is it real? does it work? is it
safe? who are you?") and 5 items answer all four.

**Resolution:** Keep 5 + CTA. Depth lives *within* pages, not *across* nav. Approved.
