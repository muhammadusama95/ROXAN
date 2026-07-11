# Cards & Component Library

The complete component inventory. Each entry: purpose, anatomy, states, and the
trust/conversion rationale. All consume semantic tokens; all inherit
[accessibility](09-accessibility-responsive.md) and [motion](07-motion.md) rules.

---

## CARDS

### Card foundations
- Default: `surface.base` + 1px `border.subtle` + `radius-lg` (12px) + `space-6`
  padding. **Border-defined, not shadowed** (elevation-0) — precise, enterprise.
- Interactive cards (clickable): add hover = `border.strong` + `elevation-1` + 1px
  rise; whole card is one target with a visible focus ring.
- Never nest more than one card level deep.

### Card variants

| Variant | Use | Distinct features |
|---|---|---|
| **Proof / stat card** | The 3 hero metrics (§3) | Oversized `metric-lg/xl` number (tabular), short label below, optional ▲/▼ delta in `green-600`/`red-600` with icon |
| **Case-study card** | Results index | Vertical tag (overline), headline result, 1-line context, "Read →" link; hover lifts |
| **Comparison column** | "Why Atlas" matrix on mobile | Stacked compare-card per option; Atlas card visually emphasized (border `blue-600`, subtle `blue-50` tint) |
| **Feature/step card** | How-it-works 3 steps | Numbered badge (①②③), heading-4 title, body-sm text |
| **Fit / not-fit card** | §6 | Two cards; "fit" uses `green-600` check list, "not-fit" uses `neutral-500` dash list — icon + text, never color-only |
| **Quote / testimonial card** | Peer proof | Larger quote text (`body-lg`), attribution with role+company, optional small avatar/logo; restrained, no giant quotation-mark graphics |
| **Pricing/plan card** *(if used)* | Pricing narrative | Not a price grid; "how pricing works" tiers, one emphasized |

### Card states
Default / Hover (interactive only) / Focus-visible / Pressed. Static content cards have
no hover state (don't imply clickability where there's none).

---

## NAVIGATION

### Top header (sticky)
- Height 64px (desktop), 56px (mobile). `surface.base`, 1px bottom `border.subtle`.
- On scroll past hero: gains `elevation-2` (or stronger border) to separate from
  content; may compress to 56px. 150ms transition.
- Left: logo (links home). Center/right: 4 nav links (`label` 15px/500,
  `text.secondary`, hover → `text.primary`, active → `text.primary` + 2px `blue-600`
  underline). Far right: Primary CTA button (`md`).
- **CTA always visible** in header at every scroll depth.

### Mobile nav
- Hamburger (44×44) → full-height sheet, `surface.base`, large 20px tap rows,
  focus-trapped, ESC/scrim to close.
- **Persistent bottom CTA bar** (`z-sticky`): full-width Primary "Book a discovery
  call", `surface.base` + top border + `elevation-2`, safe-area inset padding.

### Footer
- `surface.inverse` (neutral-900) or `surface.subtle` variant; 3–4 link columns
  (`body-sm`), trust line, legal row, footer CTA. Generous `space-16+` padding.

### Breadcrumbs (deep pages only)
- `caption` size, `text.muted`, `/` or chevron separators, current page not linked.

---

## FEEDBACK & OVERLAYS

| Component | Spec |
|---|---|
| **Toast / notification** | Top-right (desktop) / top (mobile), `elevation-3`, `radius-md`, icon + message + optional action; auto-dismiss 5s (pause on hover/focus); `aria-live`; success=green, error=red, info=blue accents (icon+text, not color-only) |
| **Modal / dialog** | Centered, `container-narrow` max, `surface.raised`, `radius-lg`, `elevation-3`; scrim `rgba(10,13,18,.5)`; focus-trapped; ESC + scrim close; title = heading-3; used sparingly (booking is a page, not a modal) |
| **Popover / dropdown** | `surface.raised`, `elevation-2`, `radius-md`, 8px item padding, 44px rows, keyboard nav, arrow optional |
| **Tooltip** | Dark `surface.inverse` chip, `caption` text, `radius-sm`, `z-tooltip`; on hover+focus; never the only source of essential info; delay ~300ms |
| **Banner (site-wide)** | Full-width strip for legal/announcement; low-key; dismissible; never covers CTA |

---

## DATA & CONTENT COMPONENTS

### Metric / stat display
- `metric-xl/lg` number (tabular), `overline` or `body-sm` label, optional delta
  chip. The single most emphasized data element. Green for positive value deltas.

### Comparison matrix ("Why Atlas") — desktop
- Table: row labels left, 4 option columns, **Atlas column emphasized** (subtle
  `blue-50` fill, `blue-600` top accent, semibold header).
- Cells use **icon + text**: ✓ = check icon + `green-600`; — = dash + `neutral-400`;
  ~ = "partial" label. **Never color/icon alone without accessible text.**
- Mobile: collapses to stacked compare-cards or horizontal-scroll with pinned row
  labels (see [Responsive](09-accessibility-responsive.md)).

### Data table (security, technical, orders-style)
- `body-sm`, tabular numerals, 44px+ rows, zebra optional (`surface.subtle`),
  sticky header, left-aligned text / right-aligned numbers, sortable headers with
  clear affordance + `aria-sort`.

### Accordion (FAQ)
- Full-width rows, `heading-4` question, chevron rotates 180° on open (150ms),
  answer in `body-md`; one or multiple open; button semantics + `aria-expanded`;
  focus-visible on the whole header.

### Tabs (e.g. vertical switch, security sections)
- Underline-style tabs (`blue-600` active indicator), `text.secondary` inactive;
  keyboard arrow-nav, `role=tablist`; content panels labelled.

### Badge / tag / chip
- `caption`/12px, `radius-full` (pill) or `radius-sm`, `space-2` padding.
- Status badges: `green-100`/`green-600` (live/certified), `amber-100`/`amber-600`
  ("in progress"), `neutral-100`/`neutral-600` (default). Icon + text.

### Stepper / progress (ROI estimator, 90-day method)
- Numbered nodes on a connector line; complete = `blue-600` filled, current = ring,
  upcoming = `neutral-300`; label under each; `aria-current` on active.

### ROI estimator result block
- Large `metric` range, `green-600` for savings figure, transparent-assumptions
  disclosure (accordion), conservative framing; paired slider+numeric inputs.

### Logo / trust strip
- Grayscale logos at rest (`neutral-500` tint), equal optical sizing, generous gaps;
  **static, never a carousel** (movement steals fixation per eye-tracking plan).

### Avatar
- `radius-full`, 24/32/40px; initials fallback on `neutral-200`; used only in
  testimonials/leadership, not decoratively.

---

## Component states checklist (every interactive component must define)

`default · hover · focus-visible · active/pressed · disabled · loading (if async) ·
error (if validatable) · selected/active (if stateful)` — plus dark-mode variants.

---

## Component governance

- **New component requires justification** against the [design philosophy](00-README.md)
  — does it aid comprehension or trust? If an existing component covers it, reuse.
- Prefer **composition of existing primitives** over new bespoke components.
- Every component ships with: anatomy, tokens used, all states, responsive behavior,
  a11y notes, and do/don't examples (in the eventual design-tool library).

---

## Challenge & Resolution

**Objection:** *"Border-defined, shadowless cards can look flat and cheap next to
competitors' glossy, shadowed, gradient cards. Are we under-designing?"*

**Response:** Flat, precise, bordered surfaces are the current language of *serious*
enterprise software (the tools CIOs already trust). Glossy shadow-and-gradient cards
read as consumer/marketing and, to this skeptical buyer, as style over substance.
Precision > polish. We reserve subtle elevation for genuinely floating layers
(modals, dropdowns), where it carries real meaning.
**Resolution:** Border-first cards stand. Approved.
