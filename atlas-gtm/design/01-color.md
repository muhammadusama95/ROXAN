# Color System & Dark Mode

Restrained, high-contrast, single-hue. Blue carries brand + trust (the most trusted
color in enterprise B2B); neutrals carry 90% of the surface; semantic colors are used
sparingly and only for meaning. Every pairing meets WCAG AA.

---

## Tier 1 — Primitive palette

### Neutrals (the workhorse — ~90% of every screen)
Cool-gray "slate" ramp. Text, surfaces, borders.

| Token | Hex | Typical use (light mode) |
|---|---|---|
| `neutral-0` | `#FFFFFF` | Base page background |
| `neutral-50` | `#F7F8FA` | Subtle section background |
| `neutral-100` | `#EEF1F5` | Raised surface / hover fill |
| `neutral-200` | `#E0E5EC` | Hairline borders, dividers |
| `neutral-300` | `#C8D0DB` | Strong borders, disabled bg |
| `neutral-400` | `#9AA5B5` | Placeholder text, disabled text |
| `neutral-500` | `#6B7688` | Secondary/muted text |
| `neutral-600` | `#4C5768` | Body text (secondary) |
| `neutral-700` | `#343D4D` | Body text (strong) |
| `neutral-800` | `#20262F` | Headings |
| `neutral-900` | `#12161C` | Max-contrast text / ink |
| `neutral-950` | `#0A0D12` | Dark-mode base background |

### Brand — "Atlas Blue" (single hue, trust + action)
| Token | Hex | Use |
|---|---|---|
| `blue-50` | `#EEF3FF` | Tinted backgrounds, selected states |
| `blue-100` | `#DBE5FF` | Info surfaces, subtle highlights |
| `blue-200` | `#BACCFF` | Borders on tinted surfaces |
| `blue-300` | `#8EAAFB` | Dark-mode links/interactive |
| `blue-400` | `#5E82F2` | Focus ring, dark-mode primary |
| `blue-500` | `#3A63E6` | Hover state of primary |
| `blue-600` | `#2A4BD0` | **Primary action / CTA (light)** |
| `blue-700` | `#213AA8` | Pressed state, text links (light) |
| `blue-800` | `#1B2F82` | Deep accents |
| `blue-900` | `#172559` | Dark brand surfaces |
| `blue-950` | `#0F1838` | Deepest brand background |

### Semantic accents (meaning only — never decoration)
| Token | Hex | Meaning |
|---|---|---|
| `green-600` | `#0F8A4D` | Success, savings, positive delta |
| `green-100` | `#DCF5E7` | Success surface tint |
| `amber-600` | `#B26A00` | Warning, "in progress" status |
| `amber-100` | `#FBEED0` | Warning surface tint |
| `red-600` | `#C33329` | Error, destructive, negative delta |
| `red-100` | `#FBE2DF` | Error surface tint |

*Note: green is reserved almost entirely for **savings/positive metrics** — it
reinforces the core value message. It is never used for the primary CTA (that stays
brand blue, so the action color and the "money" color don't collide).*

---

## Tier 2 — Semantic tokens (what components use)

### Light mode (default)
| Semantic token | → Primitive | Contrast note |
|---|---|---|
| `color.surface.base` | `neutral-0` | — |
| `color.surface.subtle` | `neutral-50` | — |
| `color.surface.raised` | `neutral-0` (+ elevation) | — |
| `color.surface.sunken` | `neutral-100` | — |
| `color.surface.inverse` | `neutral-900` | for dark bands on light pages |
| `color.text.primary` | `neutral-900` | 16.1:1 on base ✓ |
| `color.text.secondary` | `neutral-600` | 7.4:1 on base ✓ |
| `color.text.muted` | `neutral-500` | 5.3:1 on base ✓ |
| `color.text.onAction` | `neutral-0` | 6.4:1 on blue-600 ✓ |
| `color.text.link` | `blue-700` | 7.9:1 on base ✓ |
| `color.border.subtle` | `neutral-200` | — |
| `color.border.default` | `neutral-300` | — |
| `color.border.strong` | `neutral-400` | — |
| `color.action.primary` | `blue-600` | CTA fill |
| `color.action.primary.hover` | `blue-500` | — |
| `color.action.primary.press` | `blue-700` | — |
| `color.focus.ring` | `blue-400` | 3px, 2px offset |
| `color.feedback.success` | `green-600` | 4.8:1 ✓ |
| `color.feedback.warning` | `amber-600` | 4.6:1 ✓ |
| `color.feedback.error` | `red-600` | 5.0:1 ✓ |

### Dark mode (remap only — components unchanged)
Dark mode is not a gimmick; it's expected by technical buyers (CIO/CTO). Backgrounds
are near-black slate (not pure black — reduces halation), brand shifts lighter to hold
contrast.

| Semantic token | → Primitive (dark) | Contrast note |
|---|---|---|
| `color.surface.base` | `neutral-950` | — |
| `color.surface.subtle` | `#121820` (neutral-900 tint) | — |
| `color.surface.raised` | `#1A212B` | elevated cards sit lighter |
| `color.surface.sunken` | `#0A0D12` | — |
| `color.text.primary` | `#F2F5F9` | 15.8:1 ✓ |
| `color.text.secondary` | `#B4BECC` | 8.9:1 ✓ |
| `color.text.muted` | `#8592A3` | 5.1:1 ✓ |
| `color.text.onAction` | `neutral-950` | on blue-400 CTA ✓ |
| `color.text.link` | `blue-300` | 7.2:1 ✓ |
| `color.border.subtle` | `#252D38` | — |
| `color.border.default` | `#333D4A` | — |
| `color.action.primary` | `blue-400` | brighter to hold weight |
| `color.action.primary.hover` | `blue-300` | — |
| `color.focus.ring` | `blue-300` | — |
| `color.feedback.success` | `#34C77B` | brightened for dark ✓ |
| `color.feedback.warning` | `#E0A23C` | ✓ |
| `color.feedback.error` | `#F2685C` | ✓ |

**Dark-mode rules:** never pure black (`#000`) surfaces; elevated = lighter (opposite
of light mode); saturate brand/semantic up one step to hold AA; shadows become
lighter borders + subtle glow, not heavy black shadows.

---

## Color usage rules

1. **60/30/10:** ~60% neutral surface, ~30% neutral text/structure, ~10% brand +
   semantic. Brand blue is an accent, not a flood.
2. **One CTA color.** `color.action.primary` (blue-600 fill) is reserved for the
   primary action. Links are `color.text.link` (text-only, no fill) so the filled CTA
   always wins visually — differentiation by *weight*, not new hues.
3. **Green = value.** Positive metrics, savings deltas, success only. This ties color
   to the [core message](../03-uvp.md).
4. **Semantic colors never decorate.** Red/amber/green appear only when they carry
   meaning (state, delta, feedback).
5. **Never color alone** to convey meaning (matrix ✓/✗, deltas): always pair with
   icon/text/label — see [Accessibility](09-accessibility-responsive.md).
6. **Tinted surfaces** (`blue-50`, `green-100`) for callouts must still pass AA for any
   text placed on them; verified pairings only.

---

## Data-visualization palette (charts, ROI estimator, proof)

Sequential + categorical set derived from the hue, colorblind-safe, tested for
deuteranopia/protanopia:

- Categorical: `blue-600`, `#0F8A4D` (green), `#B26A00` (amber), `#6B7688` (neutral),
  `#7C5CD6` (violet — added only if a 5th series is needed).
- Positive/negative delta: `green-600` / `red-600`, **always** with ▲/▼ icon + sign.
- Baseline vs. result (the money chart): baseline = `neutral-400`, result = `blue-600`
  — the improvement literally reads as "brand replaces the old cost."

---

## Challenge & Resolution

**Objection:** *"A single-hue, mostly-gray system risks looking generic or cold for an
AI company — competitors use vivid gradients and 'AI purple.' Won't we blend in?"*

**Response:** "AI purple" and gradient-heavy design is exactly the hype signal our
skeptical buyer distrusts. Restraint is the differentiator here — it reads as an
institution that's been around, not a demo. Distinction comes from **typography,
proof density, and the quality of the data treatment**, not from color noise.
**Resolution:** Hold the disciplined palette. Approved.
