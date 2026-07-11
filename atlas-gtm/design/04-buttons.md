# Button System

The primary button is the most important pixel on the site — it's the conversion
event. It must be **instantly findable at any scroll depth** and unmistakably *the*
action. The system is intentionally small: fewer variants = clearer hierarchy.

---

## Variants (only 5 — resist adding more)

| Variant | Purpose | Visual |
|---|---|---|
| **Primary** | The one action per screen: *Book a discovery call* | Solid `blue-600` fill, white text |
| **Secondary** | Supporting action: *See a 90-day deployment* | Outline, `border.strong`, `text.primary`, transparent fill |
| **Tertiary / Ghost** | Low-emphasis inline action | Text + subtle hover fill, no border |
| **Link** | Navigational inline action ("Read the case study →") | Text `text.link`, underline on hover, arrow icon |
| **Destructive** | Rare (cancel booking) | Solid `red-600` fill or red outline |

**Rule:** Only **one Primary per viewport**. If two actions compete, the lesser becomes
Secondary. There is never a second solid-blue button next to the CTA.

---

## Sizes

| Size | Height | Padding (h) | Text | Use |
|---|---|---|---|---|
| `sm` | 36px | `space-4` (16) | `label` 14/500 | Compact UI, table rows |
| `md` | 44px | `space-5` (20) | 15–16px/500 | **Default** (also meets 44px tap target) |
| `lg` | 52px | `space-6` (24) | 16–17px/600 | Hero CTA, closing CTA |

Icon-only buttons are square at each height (36/44/52) with the icon centered;
min 44×44 tap target enforced regardless of visual size.

---

## Anatomy & spec (Primary, `md`)

- Fill: `color.action.primary` (blue-600)
- Text: `color.text.onAction` (white), weight 500, no letter-spacing
- Radius: `radius-md` (8px)
- Padding: 12px vertical / 20px horizontal
- Optional leading/trailing icon: 20px, `space-2` (8px) gap from label
- Min width: 120px (prevents tiny, weak CTAs); never full-width on desktop except in
  forms/mobile

---

## States (all variants must define every state)

| State | Primary treatment | Notes |
|---|---|---|
| **Default** | `blue-600` fill | — |
| **Hover** | `blue-500` fill, `elevation-1`, subtle 1px rise | 150ms ease-out |
| **Focus-visible** | 3px `focus.ring` (blue-400) at 2px offset | Keyboard only; never remove |
| **Active/Pressed** | `blue-700` fill, remove elevation, 1px press-down | Immediate |
| **Loading** | Spinner replaces icon, label → "Booking…", disabled interaction | Preserve width (no layout shift) |
| **Disabled** | `neutral-300` fill, `neutral-500` text, no shadow, `not-allowed` cursor | Never disable the primary CTA without a visible reason |
| **Success (transient)** | Brief checkmark + "Booked ✓" then confirmation | For inline confirmations |

**Secondary/Ghost states** mirror the same logic with border/fill changes:
hover = `surface.subtle` fill; focus = same ring; pressed = `neutral-100`.

---

## Dark mode

- Primary: `blue-400` fill, `neutral-950` text (dark text on bright blue holds AA and
  makes the CTA "glow" as the brightest element — desirable).
- Secondary: `border.default` outline, `text.primary` label.
- Focus ring: `blue-300`.

---

## Icon usage in buttons

- **Trailing arrow (→)** for forward/navigational actions ("See the method →").
- **Leading icon** only when it aids recognition (calendar for "Book"), never
  decorative.
- Icon stroke matches text weight; icon color inherits text color.
- Loading spinner: 16–20px, matches text color, `prefers-reduced-motion` → static
  "Working…" label instead of spin.

---

## Accessibility

- All buttons are real buttons/links with accessible names (`aria-label` where the
  visible label is an icon only — see [Microcopy](../copy/10-microcopy.md)).
- Focus-visible ring is **never** removed; 3:1 contrast against adjacent colors.
- Min target 44×44 including padding, even for `sm` visually.
- Disabled buttons remain perceivable (not `opacity` alone) and, where possible, use a
  tooltip explaining why rather than a dead control.
- Loading state announces via `aria-live` ("Booking your call…").
- Hit area extends slightly beyond visible bounds on touch.

---

## Writing (label rules — cross-ref copy)

- Primary is **always** "Book a discovery call" (see [Microcopy](../copy/10-microcopy.md)).
- Verb-first, specific, low-commitment framing. Never "Submit," "Click here," "Learn
  more."
- Sentence case, no terminal punctuation, no ALL CAPS (caps hurt legibility + feels
  shouty — against voice).

---

## Challenge & Resolution

**Objection:** *"Only one primary per viewport is restrictive — the hero has two CTAs
(book + see deployment). Aren't we violating our own rule?"*

**Response:** No — the hero has **one Primary (solid book) + one Secondary (outline
'see deployment')**. That's exactly the intended hierarchy: a single dominant action
plus a lower-weight escape hatch for the not-ready. The rule is one *Primary* (solid
blue), not one button total. Two equal solid buttons is what we forbid.
**Resolution:** Rule stands as written. Approved.
