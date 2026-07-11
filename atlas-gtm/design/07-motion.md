# Motion & Animation

Motion has one job here: **make the interface feel responsive and guide attention** —
never to entertain. For a trust-first enterprise brand, restraint is the whole point.
Excessive animation reads as a startup demo; calm, purposeful motion reads as a
polished, reliable product.

---

## Motion principles

1. **Functional, not decorative.** Every animation communicates state, causality, or
   spatial relationship. If it only "looks cool," it's cut.
2. **Fast and subtle.** Enterprise users move quickly; slow animation wastes their
   time. Most transitions are 120–250ms.
3. **Natural easing.** Ease-out for entrances, ease-in-out for movement; nothing
   linear (feels robotic) except spinners.
4. **Nothing load-bearing.** No meaning is conveyed *only* through motion — required
   for [accessibility](09-accessibility-responsive.md) and reduced-motion.
5. **No motion on the critical path delay.** Hero text and CTA render immediately;
   animation never delays comprehension or the ability to click.

---

## Duration tokens

| Token | Value | Use |
|---|---|---|
| `motion-instant` | 80ms | Micro-feedback (button press, checkbox) |
| `motion-fast` | 150ms | **Default** — hovers, focus, small transitions |
| `motion-medium` | 250ms | Dropdowns, accordions, card reveals |
| `motion-slow` | 400ms | Modal/scrim, larger surface transitions |
| `motion-deliberate` | 600ms | Rare — hero scroll reveals, number count-ups |

## Easing tokens

| Token | Curve | Use |
|---|---|---|
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, appearing elements |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Movement, position changes |
| `ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exits, disappearing elements |
| `linear` | linear | Spinners only |

---

## Specific animations (the approved catalogue)

| Interaction | Motion |
|---|---|
| **Button hover** | Fill color shift + 1px rise + `elevation-1`, `motion-fast` ease-out |
| **Button press** | Scale 0.98 + darker fill, `motion-instant` |
| **Focus ring** | Instant appear (no delay — accessibility); no fade |
| **Input focus** | Border color + ring, `motion-fast` |
| **Card hover** | Border + subtle lift, `motion-fast` |
| **Accordion open/close** | Height + chevron rotate, `motion-medium` ease-in-out |
| **Dropdown/popover** | Fade + 4px translate-down, `motion-fast` ease-out |
| **Modal** | Scrim fade + content 8px rise/scale-from-0.98, `motion-slow` |
| **Toast** | Slide-in from edge + fade, `motion-medium`; auto-dismiss fade-out |
| **Sticky header on scroll** | Elevation/height change, `motion-fast` |
| **Mobile nav sheet** | Slide + scrim fade, `motion-medium` |
| **Scroll reveal (sections)** | Subtle fade + 12–16px rise as section enters viewport, `motion-deliberate`, **once**, low distance. Never stagger-heavy or bouncy |
| **Metric count-up** | Proof numbers count up once on first view (`motion-deliberate`) — draws the eye to the stat (the highest-conversion element). Respects reduced-motion (shows final number instantly) |
| **Page transitions** | Minimal — quick content fade (`motion-fast`); no elaborate route animations that delay content |

---

## What we explicitly do NOT do

- ❌ Parallax scrolling (gimmicky, hurts performance + accessibility).
- ❌ Auto-playing carousels / rotating testimonials (steal fixation, hide content).
- ❌ Looping background animations, floating particles, animated gradients.
- ❌ Scroll-jacking / pinned scroll sequences (fights the user's control = distrust).
- ❌ Bouncy/springy overshoot easings (playful ≠ credible for this buyer).
- ❌ Entrance animations on every element (cognitive noise; only key sections reveal).
- ❌ Motion that delays the hero CTA or hides content until animated in.

---

## Reduced motion (`prefers-reduced-motion: reduce`)

- Disable all non-essential transitions and scroll reveals; content appears
  immediately in final state.
- Count-ups show the final number instantly.
- Spinners → static "Working…" text or a non-spinning indicator.
- Essential feedback (focus, error appearance) remains, but without movement (color
  change only).
- **No functionality or information is lost** with motion off.

---

## Performance guardrails

- Animate only `transform` and `opacity` (GPU-friendly, no layout thrash).
- Never animate `width`/`height`/`top`/`left` on scroll-frequent elements.
- Scroll reveals use an intersection trigger, run **once**, and never block the main
  thread.
- Total motion budget per view kept minimal — the page should feel *still and
  confident* at rest, not busy.

---

## Challenge & Resolution

**Objection:** *"A metric count-up borders on gimmick — didn't we ban decorative
motion? Why keep it?"*

**Response:** It earns its place functionally: the proof stats are the single
highest-conversion elements (per eye-tracking), and a one-time, subtle count-up directs
the skimmer's fixation exactly where we want it, at the moment the section enters view.
It's attention-guidance, not decoration — and it fully degrades to a static number
under reduced-motion. If A/B testing shows no lift (or a distraction cost), it's cut.
**Resolution:** Keep as a testable, reduced-motion-safe attention cue. Approved.
