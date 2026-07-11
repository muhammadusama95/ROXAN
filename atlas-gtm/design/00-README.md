# Atlas — Design System (Internal)

**Discipline:** Product/visual design specification. **No implementation / no code.**
**Status:** DRAFT v1 — awaiting founder approval.

---

## Design philosophy

> **We are designing for belief, not delight.** Every visual decision must make a
> skeptical COO, CFO, or CIO trust us more. When "beautiful" and "credible" conflict,
> credible wins.

Three governing principles, in priority order:

1. **Clarity over decoration.** Nothing on screen exists to look nice. Whitespace,
   contrast, and hierarchy do the work. If an element doesn't aid comprehension or
   trust, it's removed.
2. **Restraint signals confidence.** One brand hue, a tight type scale, subtle
   elevation. Loud design reads as a startup compensating; quiet design reads as an
   institution. We choose institution.
3. **Data is the hero.** Numbers, proof, and structure get the strongest visual
   treatment — not illustrations or gradients. The design frames evidence.

This system is the visual expression of the [Brand Voice](../05-brand-voice.md)
("the calm, credible operator") and serves the [conversion goal](../ux/07-conversion-optimization.md).

## Token architecture

Tokens are layered so themes (light/dark) and future rebrands change one layer, not
every component.

```
Tier 1 — PRIMITIVES     raw values: color hex, px scale, font sizes
   (e.g. blue-600 = #2A4BD0, space-4 = 16px)
        │
Tier 2 — SEMANTIC       role-based aliases that components consume
   (e.g. color.action.primary, color.text.primary, color.surface.raised)
        │
Tier 3 — COMPONENT      component-scoped (optional)
   (e.g. button.primary.bg = color.action.primary)
```

**Rule:** Components reference **semantic** tokens only, never primitives directly.
Dark mode is a remap of Tier 2 → Tier 1; components don't change.

## Naming convention

- Primitives: `{category}-{scale}` → `neutral-100`, `blue-600`, `space-4`, `radius-md`
- Semantic: `{category}.{role}.{variant}.{state}` →
  `color.action.primary.hover`, `color.text.secondary`, `color.border.strong`
- All lowercase, dot-namespaced at the semantic tier, hyphenated at the primitive tier.

## Contents

1. [Color System & Dark Mode](01-color.md)
2. [Typography](02-typography.md)
3. [Spacing, Layout, Grid, Radius, Elevation](03-spacing-layout.md)
4. [Button System](04-buttons.md)
5. [Forms](05-forms.md)
6. [Cards & Component Library](06-components.md)
7. [Motion & Animation](07-motion.md)
8. [Icons, Illustration & Photography](08-icons-illustration-photography.md)
9. [Accessibility & Responsive Behavior](09-accessibility-responsive.md)

## Global constraints (non-negotiable)

- **WCAG 2.2 AA minimum** on every token pairing (see [Accessibility](09-accessibility-responsive.md)).
- **One primary brand hue.** No secondary brand color competing for the CTA.
- **The primary CTA is always the single highest-contrast interactive element** on any
  screen. Nothing out-shouts it.
- **No gradients as decoration**; gradients allowed only for functional depth (subtle
  surface separation) or data visualization.
- **Reduced-motion honored** everywhere; no animation is load-bearing for meaning.

Awaiting approval.
