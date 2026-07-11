# Forms

Forms are where conversion is won or lost — the booking form is the final step before
a discovery call. Design goal: **effortless, trustworthy, error-forgiving.** Every
field removed and every error humanized lifts completion.

---

## Field anatomy (text input, default)

```
Label (always visible, above field)          ← label 14/500, text.primary
┌────────────────────────────────────────┐
│  Value / placeholder                     │  ← input, body-md 16px (never <16px:
└────────────────────────────────────────┘     prevents iOS zoom-on-focus)
Helper text or error message                  ← caption 13px, text.muted / error
```

- **Labels are always visible and above the field** — never placeholder-as-label
  (fails accessibility, causes errors, disappears on focus).
- **Input text ≥ 16px** (prevents mobile auto-zoom; aids readability).
- Placeholder is an *example*, not the label ("e.g. jane@company.com").

---

## Input spec

| Property | Value |
|---|---|
| Height | 44px (`md`), 52px (`lg` for hero/booking) |
| Padding | 12px vertical / 14px horizontal |
| Border | 1px `color.border.default` |
| Radius | `radius-sm` (4px) — inputs slightly tighter than buttons |
| Fill | `surface.base`; `surface.subtle` if on white-card = raised |
| Text | `text.primary` 16px; placeholder `text.muted` |
| Label gap | `space-2` (8px) label→field; `space-2` field→helper |
| Field gap | `space-5` (20px) between stacked fields |

---

## States

| State | Treatment |
|---|---|
| **Default** | 1px `border.default` |
| **Hover** | border → `border.strong` |
| **Focus** | 2px `blue-500` border + 3px `focus.ring` (blue-400) at 2px offset; `elevation-1` |
| **Filled** | `text.primary` value, default border |
| **Error** | 2px `red-600` border, error icon (trailing), `red-600` helper text below |
| **Success** | 2px `green-600` border + check (only when validation matters, e.g. email verified) |
| **Disabled** | `surface.sunken` fill, `border.subtle`, `text.muted`, not-allowed cursor |
| **Read-only** | No border, `text.secondary`, distinct from disabled |

---

## Field types & components

| Component | Spec notes |
|---|---|
| **Text / email / company** | As above. Email uses `type=email`, inputmode, autocomplete tokens |
| **Select / dropdown** (role) | Native-first for reliability; custom must keep keyboard + screen-reader parity; chevron icon trailing; 44px rows |
| **Textarea** (optional note) | Min 3 rows, resizable vertical only, same border system |
| **Checkbox** | 20×20, `radius-sm`, `blue-600` when checked, white check; 44px hit area; label right, clickable |
| **Radio** | 20×20 circle, `blue-600` dot when selected; grouped with fieldset/legend |
| **Toggle** (e.g. dark mode, estimator assumptions) | 44×24 track, animated 150ms; ON = `blue-600`; label + state text |
| **Date/time (booking calendar)** | Embed styled to tokens; times in visitor timezone; selected = `blue-600`, available = `text.primary`, unavailable = `text.muted` disabled |
| **Slider / stepper (ROI inputs)** | Track `neutral-200`, filled `blue-600`, thumb 20px with focus ring; numeric input pairs with slider for precision |

---

## Validation & error handling (trust-critical)

1. **Validate on blur / on submit, not on every keystroke** — don't yell while they
   type.
2. **Inline, field-level errors** — message directly under the offending field, never
   only a top-of-form summary (though also provide a summary for screen readers on
   submit).
3. **Human, blameless copy** (see [Microcopy](../copy/10-microcopy.md)): "That email
   doesn't look right — mind checking it?" not "Invalid input."
4. **Never clear the form on error.** Preserve all entered values.
5. **Error state uses icon + text + color**, never color alone.
6. **Success confirmation** is explicit and reassuring (see booking success copy).

---

## The booking form (the money form) — specific rules

- **Exactly 4 fields:** Full name, Work email, Company, Role (select). No phone, no
  "how did you hear," no qualifying gauntlet.
- Calendar and fields visible together; **no multi-step wizard** for 4 fields.
- Submit button: `lg` Primary, full-width on mobile, "Confirm my call".
- Under-form privacy microcopy reduces friction ("We'll only use this to prepare…").
- On submit: button → loading state (preserve width), then success screen (no blank
  flash).
- Autocomplete enabled (`name`, `email`, `organization`) — respect the browser's
  memory to reduce typing.

---

## Layout & responsive

- **Single column always** (multi-column forms increase errors and cognitive load).
- Labels top-aligned (fastest completion, best for mobile + i18n).
- Full-width fields within `container-narrow` or the booking card (max ~440px field
  width for comfortable target).
- Mobile: fields full-width, 16px text, generous 20px gaps, sticky submit if long.

---

## Accessibility

- Every field: programmatic `<label for>`, not placeholder-only.
- Errors linked via `aria-describedby`; error announced via `aria-live="polite"`.
- Required fields marked in text ("required"), not asterisk-alone.
- Focus order matches visual order; focus visible on all controls.
- Grouped controls (radios) in `<fieldset><legend>`.
- Sufficient contrast for placeholder (`text.muted` passes) and error text.
- 44×44 min target for checkboxes/radios/toggles including label.

---

## Challenge & Resolution

**Objection:** *"Four fields with no phone number and no qualifying questions means
sales gets under-qualified calls and can't prep. Shouldn't we capture more up front?"*

**Response:** Every added field measurably drops completion at the highest-intent
moment on the site. Qualification happens *on the call* (that's what discovery *is*),
and role + company + work email give sales enough to research and route. Phone adds
friction with little pre-call value. If lead quality proves low, we add ONE field
(e.g. company size) and A/B it — we don't front-load a form and bleed conversions on a
hunch.
**Resolution:** Hold at 4 fields; treat any addition as an A/B test with a completion
guardrail. Approved.
