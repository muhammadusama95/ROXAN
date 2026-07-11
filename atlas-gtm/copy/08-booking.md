# Booking Page — Copy

*The conversion event. Every word lowers the perceived cost of saying yes and raises
show-rate. Minimal fields. Full form labels, states, and confirmation copy below.*

---

## Page header

**Headline:**
> # Book your discovery call.

**Sub-headline:**
> 30 minutes. One workflow. A real number to take back to your team.

---

## What happens on the call (reassurance panel)

**Headline:**
> ## Here's exactly what we'll do:

**Body:**
> - **We map one workflow** — you bring your most painful high-volume process.
> - **We size the savings** — a real estimate against your baseline, not a pitch.
> - **We tell you honestly if it's a fit** — and if it isn't, we'll say so.
>
> No slide deck. No obligation. You'll leave with something useful either way.

**Trust strip:**
> SOC 2 Type II ⟦VERIFY⟧ · Your data is never used to train shared models
>
> "Worth the 30 minutes even before we signed anything — we left with a number we
> didn't have before." — **VP Operations, ⟦VERIFY⟧**

---

## The form

**Field labels:**
- `Full name`
- `Work email`
- `Company`
- `Your role` (dropdown: COO / VP Operations · CIO / CTO · CFO · CEO · Director,
  Transformation · Other)

**Calendar prompt:**
> `Pick a time that works for you` (calendar embed, times in the visitor's timezone)

**Submit button:** `Confirm my call`

**Under-form microcopy (friction reducers):**
> We'll only use this to prepare for and confirm your call. No newsletter, no sales
> blast. `Read our privacy note →`

---

## Field-level microcopy

- Work email helper: `Please use your work email so we can prepare for the right
  company.`
- Role helper: `This just helps us bring the right person from our side.`
- Optional note field (if included): `Anything you'd like us to look at before the
  call? (optional)`

---

## States

### Success (confirmation)
**Headline:**
> ## You're booked. Talk soon.

**Body:**
> Your call is confirmed for **⟦date/time⟧**. We've sent a calendar invite and a short
> primer to **⟦email⟧**.
>
> **To make the 30 minutes count:** bring one high-volume workflow and a rough sense of
> what it costs to run today. That's all we need to give you a real number.

**Secondary action:** `Add to calendar` · `See what to expect →`

### Validation errors (inline, specific, human)
- Empty name: `We'll need your name to set up the call.`
- Invalid email: `That email doesn't look right — mind checking it?`
- Personal email flagged (soft): `A work email helps us prepare — but personal is fine
  if you'd prefer.`
- Empty company: `Which company are you booking for?`
- No time selected: `Pick a time above and you're all set.`

### System / submission error
> **Something went wrong on our end — not yours.**
> Your call wasn't booked. Give it another try, or email us directly at
> ⟦hello@atlas.com⟧ and we'll set it up manually. We don't want to lose your spot.

### Rescheduling / cancellation
- Reschedule link: `Need a different time? Reschedule here.`
- Cancel confirmation: `Your call's been cancelled. No hard feelings — book again
  whenever the timing's better.`

*Why the states matter:* An error message that blames the user or a cold confirmation
leaks trust at the highest-intent moment on the entire site. Every state is written to
keep the buyer feeling in control and taken care of.
