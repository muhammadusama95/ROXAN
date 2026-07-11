# Microcopy — Buttons, Nav, Forms, States, Footer

*Every small string on the site. Consistency is a trust signal: one label for one
action, everywhere. No cleverness that adds friction.*

---

## Buttons (the complete set)

| Context | Label |
|---|---|
| Primary CTA (everywhere) | `Book a discovery call` |
| Hero secondary | `See a 90-day deployment →` |
| Proof → case study | `Read the full case study →` |
| Proof → estimator | `Size the savings on your workflow →` |
| How-it-works link | `See the full method →` |
| Security primary | `Download the trust packet` |
| Security secondary | `Book a technical call` |
| Estimator step | `Next` |
| Estimator final | `See my estimate` |
| Estimator recalc | `Update estimate` |
| Booking submit | `Confirm my call` |
| Closing secondary | `Or size it yourself first →` |
| Careers | `See open roles →` |

**Rule:** The primary action is **always** worded "Book a discovery call." Never "Get
started," "Request demo," "Contact sales," or "Learn more" — each of those is either
vague, high-commitment-sounding, or off-strategy.

---

## Navigation

- Primary: `How it works` · `Results` · `Security & Trust` · `Company`
- Mobile menu toggle (aria-label): `Open menu` / `Close menu`
- Skip link (accessibility): `Skip to main content`

---

## Footer

**Columns:**
> **Atlas**
> Scaling operations without scaling headcount.
>
> **Product:** How it works · Results · Security & Trust · ROI estimator
> **Company:** About · Insights · Careers · Contact
> **Trust:** SOC 2 Type II ⟦VERIFY⟧ · Accessibility (WCAG 2.2 AA) · Trust packet · Status

**Trust line:**
> Your data is never used to train shared models. Deploys in your cloud or ours.

**Legal row:**
> © ⟦year⟧ Atlas. All rights reserved. · Privacy · Terms · Security summary

**Footer CTA:** `Book a discovery call`

---

## Form labels & helper text (site-wide standard)

| Field | Label | Helper |
|---|---|---|
| Name | `Full name` | — |
| Email | `Work email` | `Use your work email so we can prepare for the right company.` |
| Company | `Company` | — |
| Role | `Your role` | `This helps us bring the right person from our side.` |
| Optional note | `Anything we should look at first? (optional)` | — |

**Rule:** Labels are always visible (never placeholder-only) — placeholder-only labels
fail accessibility and cause errors that cost conversions.

---

## Success messages

| Event | Message |
|---|---|
| Call booked | `You're booked. Talk soon.` (+ details — see [Booking](08-booking.md)) |
| Trust packet downloaded | `Sent to your inbox. Forward it to your security team whenever you're ready.` |
| Estimator complete | `Here's your estimate. Bring it to a call and we'll pressure-test it together.` |
| Insights subscribe | `You're in. We only send something when it's worth your time.` |
| Contact form sent | `Got it. A real person will reply within one business day.` |

---

## Error messages (never blame the user)

| Event | Message |
|---|---|
| Invalid email | `That email doesn't look right — mind checking it?` |
| Empty required field | `We'll need this to move forward.` (or field-specific) |
| No time selected | `Pick a time above and you're all set.` |
| Submission failed | `Something went wrong on our end — not yours. Try again, or email ⟦hello@atlas.com⟧ and we'll sort it out.` |
| Page not found (404) | `That page moved or never existed. Here's the way back.` + `Go to homepage` · `Book a discovery call` |
| Server error (500) | `Something broke on our side. We're on it. Try again in a moment, or reach us at ⟦hello@atlas.com⟧.` |
| Estimator missing input | `Add a rough number to see your estimate — a guess is fine.` |
| Rate-limited / duplicate | `Looks like that already went through. Check your inbox — no need to resend.` |

---

## Empty states

| Screen | Copy |
|---|---|
| Results (no case studies yet for a vertical) | `We're preparing a case study for this industry. In the meantime, book a call and we'll walk you through results from operators like you.` |
| Insights (no articles yet) | `First piece is on the way. Want it when it lands?` + subscribe |
| Search (no results) | `Nothing matched that. Try another term, or just book a call and ask us directly.` |

---

## Tooltips & inline microcopy

- Estimator assumptions: `We apply savings conservatively — better to under-promise.`
- "Human-in-the-loop": `You decide which steps always need a person.`
- "Baseline": `The real cost of the workflow today — hours, errors, cost per item.`
- Data toggle: `Your data trains your process, and nothing else.`
- Privacy note (under forms): `We use this only to prepare for your call. No spam,
  ever.`

---

## Cookie / consent banner (if required)

> We use a few cookies to understand what's useful on this site. Nothing creepy, no
> selling your data. `Accept` · `Only essentials` · `Details`

---

## Accessibility strings (aria-labels / alt patterns)

- Primary CTA aria-label: `Book a 30-minute discovery call`
- Logo alt: `Atlas — home`
- Proof stat images alt: `⟦describe the stat, e.g. "38 percent lower cost per claim"⟧`
- Decorative visuals: marked as decorative (empty alt) — no screen-reader noise.
- Video captions required on all testimonial video (also serves sound-off skimmers).

*Why microcopy gets this much attention:* Microcopy is where trust is won or lost in the
small moments — a cold error message or a vague button undoes a page of good persuasion.
Every string here is written to keep the buyer feeling respected and in control.
