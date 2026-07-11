# Spacing, Layout, Grid, Radius, Elevation

Generous, consistent spacing is how a restrained system signals premium/enterprise.
Everything sits on a **4px base unit** so rhythm is mathematically consistent.

---

## Spacing scale (base unit = 4px)

| Token | px | rem | Typical use |
|---|---|---|---|
| `space-0` | 0 | 0 | Reset |
| `space-1` | 4 | 0.25 | Icon-to-text gaps, tight |
| `space-2` | 8 | 0.5 | Inline gaps, chip padding |
| `space-3` | 12 | 0.75 | Compact control padding |
| `space-4` | 16 | 1 | **Base rhythm**, paragraph gap |
| `space-5` | 20 | 1.25 | Button padding (v), input padding |
| `space-6` | 24 | 1.5 | Card padding, grid gutter |
| `space-8` | 32 | 2 | Between related blocks |
| `space-10` | 40 | 2.5 | Sub-section spacing |
| `space-12` | 48 | 3 | Component group spacing |
| `space-16` | 64 | 4 | Section padding (mobile) |
| `space-20` | 80 | 5 | Section padding (tablet) |
| `space-24` | 96 | 6 | Section padding (desktop) |
| `space-32` | 128 | 8 | Major section separation / hero |

**Rules:** only values on this scale are permitted — no arbitrary `13px`, `27px`.
Section vertical padding scales by breakpoint: `space-16` (mobile) → `space-24`
(desktop). Whitespace is a feature; when in doubt, add one step more.

---

## Layout grid

- **12-column grid**, desktop.
- **Max content width (container):** `1200px` (primary). A wide variant `1320px` for
  full-bleed data sections; a narrow `720px` for long-form reading (body measure).
- **Outer margins (gutters at edge):** 24px (mobile), 40px (tablet), auto-centered with
  min 48px (desktop).
- **Column gutter:** 16px (mobile), 24px (desktop).
- **Baseline alignment:** vertical rhythm snaps to 4px; text baselines align across
  columns in proof/comparison sections.

### Container tokens
| Token | Max width | Use |
|---|---|---|
| `container-narrow` | 720px | Long-form copy, FAQ, legal |
| `container-default` | 1200px | Most sections |
| `container-wide` | 1320px | Data bands, comparison matrix, full proof |

---

## Breakpoints

| Token | Min width | Target |
|---|---|---|
| `bp-sm` | 640px | Large phone / small tablet |
| `bp-md` | 768px | Tablet portrait |
| `bp-lg` | 1024px | Tablet landscape / small laptop |
| `bp-xl` | 1280px | Desktop |
| `bp-2xl` | 1536px | Large desktop |

**Mobile-first:** base styles target ~375px; enhancements layer up. Design and QA the
375px and 1280px cases first (the two dominant real-world widths).

---

## Corner radius

Moderate, consistent radii — soft enough to feel modern, restrained enough to feel
serious. No pill-shaped everything (reads consumer).

| Token | px | Use |
|---|---|---|
| `radius-none` | 0 | Data tables, full-bleed |
| `radius-sm` | 4 | Inputs, small chips, badges |
| `radius-md` | 8 | **Buttons, cards (default)** |
| `radius-lg` | 12 | Large cards, modals, media |
| `radius-xl` | 16 | Hero panels, feature cards |
| `radius-full` | 9999 | Avatars, status dots, pill tags only |

---

## Elevation (shadows) — deliberately subtle

Enterprise = quiet depth. Shadows are soft and low-spread; heavy drop-shadows read
consumer/dated. Elevation communicates layering, not drama.

| Token | Spec (light mode) | Use |
|---|---|---|
| `elevation-0` | none (border only) | Flat surfaces, most cards |
| `elevation-1` | `0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.10)` | Raised cards, inputs on focus |
| `elevation-2` | `0 4px 8px rgba(16,24,40,.06), 0 2px 4px rgba(16,24,40,.08)` | Dropdowns, popovers |
| `elevation-3` | `0 12px 24px rgba(16,24,40,.10), 0 4px 8px rgba(16,24,40,.06)` | Modals, sticky nav on scroll |
| `elevation-4` | `0 24px 48px rgba(16,24,40,.14)` | Rare — command palette, overlays |

**Dark mode:** shadows lose most of their value; replace with a **1px lighter border**
(`color.border.default`) + a very subtle ambient glow. Layering is shown by lighter
surface color, not shadow.

**Preference:** default to **border-defined cards (`elevation-0` + `border.subtle`)**
over shadowed cards. Borders read more precise/enterprise than floating shadows.

---

## Z-index scale (layering order)

| Token | Value | Layer |
|---|---|---|
| `z-base` | 0 | Page content |
| `z-sticky` | 100 | Sticky header, mobile bottom CTA bar |
| `z-dropdown` | 200 | Menus, selects, popovers |
| `z-overlay` | 300 | Modal scrim |
| `z-modal` | 310 | Modal/dialog content |
| `z-toast` | 400 | Toasts/notifications |
| `z-tooltip` | 500 | Tooltips (always on top) |

---

## Border tokens

| Token | Value | Use |
|---|---|---|
| `border-width-hairline` | 1px | Default borders, dividers |
| `border-width-strong` | 1.5px | Focused inputs, active states |
| `border-width-focus` | 3px | Focus ring (with 2px offset) |

---

## Layout rhythm principles

1. **Vertical rhythm = predictability = trust.** Consistent section padding makes the
   page feel engineered, not assembled.
2. **Group by proximity.** Related elements sit `space-3/4` apart; unrelated groups
   `space-10+`. The eye should never guess what belongs together.
3. **One idea per band.** Each full-width section owns one message with breathing room
   around it (supports the [scroll strategy](../ux/04-psychological-flow.md)).
4. **Alignment discipline.** Everything aligns to the grid or a clear optical edge; no
   floating, un-anchored elements. Precision reads as competence.
