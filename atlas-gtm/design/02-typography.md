# Typography

Type does the heaviest lifting in a restrained, single-hue system. It carries
hierarchy, credibility, and the "calm operator" voice. Priorities: **legibility at a
skim, excellent numerals (we sell numbers), and a confident, non-trendy character.**

---

## Typeface selection

### Primary — UI, body, headings: **Inter** (or **Geist** as alternate)
- **Why:** Neutral, highly legible grotesque with superb screen rendering, a true
  tabular-figure set, and broad weight range. Reads as competent, not fashionable.
- **Fallback stack:** `Inter, "Geist", -apple-system, "Segoe UI", Roboto, Helvetica,
  Arial, sans-serif`.

### Display accent (optional) — large headlines: **Inter Display / Inter tight**
- Use the display optical size (tighter spacing) only at ≥32px. Keeps big headlines
  from feeling loose. If using a single family, apply tighter tracking instead.

### Monospace — data, code, technical, audit trails: **Geist Mono** (or **IBM Plex Mono**)
- **Why:** For metric callouts, audit-log samples, API/security docs. Signals
  engineering rigor to the CIO/CTO. Also used for the "cost per transaction" style
  figures where alignment matters.

**Licensing note:** Inter, Geist, IBM Plex are open-source (SIL OFL) — safe for
commercial web + self-hosting. Self-host (don't hotlink) for performance + privacy
(no third-party font CDN calls — a minor trust/privacy plus for security review).

---

## Type scale (modular, 16px base = 1rem)

Slightly-tightened major-third-ish scale. Line-heights tuned for reading, not density.

| Token | Size | Line-height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `display-xl` | 60px / 3.75rem | 64px (1.07) | 700 | −0.02em | Rare hero on landers |
| `display-lg` | 48px / 3rem | 52px (1.08) | 700 | −0.02em | Homepage hero H1 |
| `heading-1` | 40px / 2.5rem | 46px (1.15) | 700 | −0.015em | Page titles |
| `heading-2` | 32px / 2rem | 40px (1.25) | 600 | −0.01em | Section headlines |
| `heading-3` | 24px / 1.5rem | 32px (1.33) | 600 | −0.005em | Sub-sections, card titles |
| `heading-4` | 20px / 1.25rem | 28px (1.4) | 600 | 0 | Small headings, FAQ Q |
| `body-lg` | 18px / 1.125rem | 30px (1.67) | 400 | 0 | Lead paragraphs, hero sub |
| `body-md` | 16px / 1rem | 26px (1.63) | 400 | 0 | **Base body** |
| `body-sm` | 14px / 0.875rem | 22px (1.57) | 400 | 0 | Secondary, captions-in-flow |
| `label` | 14px / 0.875rem | 20px (1.43) | 500 | 0 | Form labels, UI labels |
| `caption` | 13px / 0.8125rem | 18px (1.38) | 400 | 0 | Helper text, footnotes |
| `overline` | 12px / 0.75rem | 16px (1.33) | 600 | +0.08em UPPER | Eyebrows, section kickers |

### Metric / stat display (proof numbers — a dedicated style)
| Token | Size | Weight | Feature |
|---|---|---|---|
| `metric-xl` | 56px | 700 | **tabular-nums**, tighter tracking −0.02em |
| `metric-lg` | 40px | 700 | tabular-nums |
| `metric-sm` | 24px | 600 | tabular-nums |

*Why a separate style:* Proof stats ("38%", "90 days", "4,000 hrs") are the highest-
conversion elements on the site. They get their own oversized, tabular treatment so a
skimmer's eye locks onto them (per the [eye-tracking prediction](../ux/05-heatmap-eyetracking.md)).

---

## Weight usage

| Weight | Token | Where |
|---|---|---|
| 400 Regular | `weight-regular` | Body, paragraphs |
| 500 Medium | `weight-medium` | Labels, buttons, emphasis, nav |
| 600 Semibold | `weight-semibold` | Headings H2–H4, stats |
| 700 Bold | `weight-bold` | Hero/display, metric-xl |

**Never use weights below 400** (thin/light) — they fail legibility and read as
"design-y," not credible. Rarely use 800/900.

---

## Numeral rules (we sell numbers)

- **Tabular figures ON** for all metrics, tables, ROI estimator, pricing, data — so
  digits align in columns and updating values don't jitter.
- **Proportional figures** acceptable in flowing body text.
- Use true minus (−) and proper thin-space thousands or comma grouping consistently.
- Percentages, deltas, and currency get consistent formatting site-wide (define once
  in the content style guide: `$1.2M`, `38%`, `−6% → −2%`).

---

## Measure (line length) & rhythm

- **Body measure: 60–75 characters** max (≈ 640–720px column). Longer lines lose the
  skimming exec.
- **Paragraph spacing:** vertical rhythm on the `space` scale (see
  [Spacing](03-spacing-layout.md)); paragraphs separated by `space-4` (16px), not
  indents.
- **Headings** get more space above than below (space-8 above / space-3 below) to
  group with the content they introduce.

---

## Responsive type behavior

- **Fluid clamp** between breakpoints for display/heading tiers so the hero scales
  smoothly (e.g. hero H1 clamps ~32px mobile → 48px desktop). Body stays fixed at
  16px (never scale body below 16px — accessibility + zoom).
- **Mobile caps:** `display-lg` → 32–36px on <640px; `heading-2` → 26–28px. Prevents
  hero text from wrapping awkwardly or overflowing.
- Line-height loosens slightly on mobile for touch reading.

---

## Accessibility

- Base body ≥ 16px; never rely on <14px for essential content.
- Line-height ≥ 1.5 for body (met: body-md = 1.63).
- Supports 200% zoom without loss of content or horizontal scroll.
- `letter-spacing`, `word-spacing`, `line-height` user overrides must not break layout
  (no fixed-height text containers).
- Sufficient contrast per [Color](01-color.md); large-text (≥24px or ≥19px bold)
  uses the 3:1 threshold, body uses 4.5:1.

---

## Challenge & Resolution

**Objection:** *"Inter is everywhere — it's the default 'safe' startup font. Doesn't a
premium enterprise brand need a distinctive, maybe custom or serif, typeface to stand
out and feel high-end?"*

**Response:** Distinctiveness at the cost of legibility or download weight is a bad
trade for a conversion site skimmed on mobile by executives. Inter's ubiquity *is*
trust — it renders perfectly everywhere and never distracts. If we want a signature,
we add it in the **display headline** (tighter optical size, considered tracking) and
in the **mono numerals**, not by risking a hard-to-read serif in body. A custom
typeface is a post-PMF brand investment, not a launch requirement.
**Resolution:** Inter primary + mono for data; revisit a custom display face later.
Approved.
