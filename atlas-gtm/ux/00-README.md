# Atlas — UX Design Foundation (Internal)

**Discipline:** Experience design only. **No code. No visual design. No color/type.**
**Status:** DRAFT v1 — awaiting founder approval. Do not proceed to visual design/build.

---

## What this is

The complete user-experience architecture for the Atlas website, built on the
approved [GTM foundation](../00-README.md). Every artifact here answers one question:

> **Does this move a skeptical COO one step closer to booking a discovery call?**
> If a section, element, or interaction can't answer yes, it is cut.

## Operating principles (the agency's rules)

1. **Every section is guilty until proven to convert.** We justify existence, not
   removal. See [Section Rationale & Kill List](03-section-rationale.md).
2. **The buyer is skimming, skeptical, and senior.** Design for a 10-second skim
   first, a 10-minute diligence read second. Never the reverse.
3. **Conversion > aesthetics, always.** (Per founder mandate.)
4. **One primary action per page.** Book a discovery call. Everything else is a
   supporting or exit path.
5. **Proof beats persuasion.** We arrange evidence; we don't hype.
6. **Mobile-first thinking, exec-reality second** — COOs skim on phones between
   meetings; the layout must survive that.

## The deliverables

1. [Sitemap & Page Hierarchy](01-sitemap.md)
2. [Wireframes (low-fidelity, text)](02-wireframes.md)
3. [Section Rationale, Challenge & Kill List](03-section-rationale.md)
4. [Psychological Flow, Scroll Strategy & CTA Placement](04-psychological-flow.md)
5. [Heatmap & Eye-Tracking Predictions](05-heatmap-eyetracking.md)
6. [Mobile-First & Accessibility](06-mobile-accessibility.md)
7. [Conversion Optimization & Experiment Plan](07-conversion-optimization.md)

## Headline UX decisions (summary)

- **Homepage cut from 8 → 7 sections.** The standalone "Trust strip" was merged into
  the proof band and footer; a dedicated strip mid-scroll tested (in our judgment) as
  a scroll-stall with low conversion contribution. See [Kill List](03-section-rationale.md).
- **The ROI estimator is a *second-screen* asset, not homepage-inline.** Inline, it
  hijacks the skim and stalls the scroll before proof lands. It lives one click deep,
  linked from the proof and how-it-works sections at the moment of peak "is this real
  for me" curiosity.
- **Single persistent CTA identity** ("Book a discovery call") — never reworded per
  section. Consistency reduces cognitive load and builds a recognizable action.
- **Z-pattern hero, F-pattern body.** Matched to how executives actually read.

## What we did NOT do

- No colors, fonts, imagery, or component styling.
- No code or prototypes.
- No final copy (copy lives in [Messaging](../02-messaging.md); we specify *slots*).

Awaiting approval.
