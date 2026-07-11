# Accessibility & Responsive Behavior

Accessibility and responsiveness are not separate polish passes — they are baked into
every token and component above. This file is the consolidated spec + conformance
checklist. For this buyer, accessibility is also a **procurement requirement** (VPAT)
and a **conversion asset**, not only compliance (see [UX a11y rationale](../ux/06-mobile-accessibility.md)).

---

## PART A — Accessibility (WCAG 2.2 AA target)

### Color & contrast (enforced in [Color](01-color.md))
- Body text ≥ **4.5:1**; large text (≥24px, or ≥19px bold) ≥ **3:1**.
- UI components & focus indicators ≥ **3:1** against adjacent colors.
- Primary CTA text on `blue-600` = 6.4:1 ✓. All semantic tokens pre-verified.
- **Never color alone** conveys meaning: matrix cells, status badges, deltas, form
  errors, and chart series all pair color with **icon + text/label**.

### Focus & keyboard
- **Every interactive element keyboard-operable**; logical focus order = reading order.
- **Focus-visible ring** (3px `blue-400`, 2px offset, 3:1 contrast) on all controls;
  never removed. Distinct from hover.
- **Skip-to-content** link first in tab order.
- Modals/sheets/menus: focus-trapped, ESC to close, focus returns to trigger on close.
- No keyboard traps; custom widgets (tabs, accordion, dropdown, slider) implement
  correct roles/keys (arrow/enter/space/esc).

### Structure & semantics
- One `<h1>` per page; heading levels never skip; logical landmark regions
  (header/nav/main/footer).
- Native elements first (`<button>`, `<a>`, `<label>`, `<fieldset>`); ARIA only to
  fill gaps, never to replace semantics.
- Lists, tables (with headers + `scope`), and forms use correct semantics.
- Link text is descriptive ("Read the insurance case study", not "click here").

### Forms (detailed in [Forms](05-forms.md))
- Visible persistent labels; errors via `aria-describedby` + `aria-live`; required
  stated in text; inputs ≥16px; 44×44 targets.

### Media & motion
- Captions + transcripts on all testimonial/case-study video (also serves the
  sound-off majority — a conversion win).
- Meaningful images have descriptive alt; decorative marked null; **no text baked into
  images**.
- `prefers-reduced-motion` fully honored (see [Motion](07-motion.md)); nothing
  meaning-critical is motion-only.

### Targets & input
- Minimum **44×44px** touch/click targets (WCAG 2.2 Target Size), adequate spacing.
- Works with 200% zoom and 400% reflow (no horizontal scroll, no clipped content).
- No content requires hover-only or a specific device orientation.
- Respects OS text-size and contrast preferences.

### WCAG 2.2 specific additions
- Focus not obscured (sticky header must not hide the focused element — add scroll
  offset).
- Dragging alternatives (any slider has keyboard + numeric input).
- Accessible authentication (booking has no cognitive-test gates).
- Consistent help location (Contact/help in the same footer spot everywhere).

### Deliverables & governance
- Produce a **VPAT / accessibility conformance report** for procurement.
- Publish an **accessibility statement** (linked in footer) with a contact for issues.
- Accessibility is a **release gate** on the conversion path (home, landers,
  how-it-works, results, security, booking), audited before launch (automated + manual
  keyboard/SR pass).

---

## PART B — Responsive behavior

### Approach: mobile-first, content-priority
Base styles target ~375px; layers enhance upward. The single-column mobile order **is**
the true information hierarchy (per [UX](../ux/06-mobile-accessibility.md)). Design and
QA 375px and 1280px first.

### Breakpoint behavior summary (tokens in [Spacing/Layout](03-spacing-layout.md))

| Range | Layout behavior |
|---|---|
| **< 640 (mobile)** | Single column; hamburger nav + **persistent bottom CTA bar**; section padding `space-16`; stats/cards stack; hero visual demoted below headline+CTA; matrix → stacked compare-cards |
| **640–1023 (tablet)** | 2-column where sensible (cards, fit/not-fit); nav may still collapse; padding `space-20`; container fluid with 40px margins |
| **1024–1279 (laptop)** | Full horizontal nav; 3-up stat/step grids; matrix as full table; padding `space-24` |
| **≥ 1280 (desktop)** | `container-default` 1200px centered; full multi-column layouts; `container-wide` for data bands |

### Component responsive rules

| Component | Mobile adaptation |
|---|---|
| **Header nav** | Collapse to hamburger + bottom CTA bar; logo + CTA persist |
| **Hero** | Headline → CTA → (visual below/removed); H1 clamps to 32–36px; CTA full-width, above the fold guaranteed |
| **Proof stats (3-up)** | Vertical stack, **biggest number first** |
| **How-it-works (3 steps)** | Vertical stack, numbered |
| **Comparison matrix** | Stacked compare-cards (Atlas emphasized) OR horizontal-scroll table with pinned row labels + scroll affordance |
| **Fit / not-fit (2-col)** | Stack, "fit" first |
| **Booking (form + info)** | Info collapses above, calendar + fields full-width below; submit sticky if long |
| **Footer (columns)** | Columns stack; trust line + CTA remain prominent |
| **Tables** | Horizontal scroll with sticky first column, or restructure to cards |

### Fluidity & units
- Fluid type via clamp for display/headings; **body fixed at 16px** (never scale below).
- Spacing scales by breakpoint token, not arbitrary values.
- Images responsive (multiple sizes), `object-fit` crops, lazy-loaded below fold.
- Layouts use flexible grids/flex; avoid fixed pixel widths that break at zoom.

### Performance (responsive = perceived speed = trust)
- **Critical path first:** hero text + CTA render before imagery/animation.
- Heavy assets (hero image, video, fonts) never block first meaningful paint;
  self-hosted fonts with fallback; images lazy-loaded and sized.
- Test on mid-tier mobile + throttled cellular — the real condition of a COO skimming
  between meetings. A slow page is a lost conversion regardless of design quality.

### Touch & mobile ergonomics
- Primary actions in the **thumb zone** (bottom CTA bar).
- 44×44 targets, generous spacing near the CTA to prevent mis-taps.
- No hover-dependent content; all info/action available on tap.
- Respect safe-area insets (notch/home-bar) on the sticky bottom bar.

---

## Conformance checklist (pre-launch gate)

- [ ] All token pairings pass AA (automated contrast audit).
- [ ] Full keyboard pass on the conversion path (no traps, visible focus, logical order).
- [ ] Screen-reader pass (labels, headings, landmarks, form errors announced).
- [ ] 200% zoom + 400% reflow: no loss/overlap/clipping.
- [ ] Reduced-motion: content complete and static.
- [ ] Target sizes ≥ 44px on the conversion path.
- [ ] Captions/transcripts on all video.
- [ ] Tested at 375px and 1280px + one tablet width.
- [ ] Mid-tier mobile performance budget met (hero text/CTA fast).
- [ ] VPAT + accessibility statement drafted.

---

## Challenge & Resolution

**Objection:** *"Full WCAG 2.2 AA + VPAT + performance budgets before launch is a lot
of overhead for a site whose only job is booking calls. Ship faster, retrofit later?"*

**Response:** Retrofitting accessibility and responsive/perf is far more expensive than
building it into the tokens and components from day one — which we've done here, so the
cost is mostly discipline, not extra work. And for US enterprise buyers, an
accessibility questionnaire or a slow mobile experience can silently kill a deal *after*
we've spent the sales effort. AA + perf are conversion protection, not gold-plating.
**Resolution:** AA + perf are launch gates on the conversion path; VPAT before first
enterprise procurement cycle. Approved (phased, matching [Risk R6/UX plan](../10-risk-analysis.md)).
