# 6. Funnel Strategy

**Single conversion goal:** a **booked, qualified discovery call** with a COO/VP Ops
(or a member of their buying committee). Every page, every CTA ladders to this.

## The funnel in one view

```
   Attention        →   Interest         →   Consideration     →   Conversion        →   (Sales)
   ─────────────        ──────────────       ────────────────      ───────────────       ──────────
   Cold visitor         Recognizes their     Believes it's real    Books discovery       Discovery
   (COO, referred,       cost/ops pain in     & low-risk to talk    call                  call →
    ad, content)         our words                                                        qualify
```

## Stage-by-stage

### Stage 1 — Attention (get the right COO on the page)
- **Sources:** targeted outbound (ABM to bullseye ICP), founder/executive thought
  leadership, vertical-specific paid, referrals/warm intros, analyst mentions.
- **Website job:** confirm in <3 seconds "this is for an operations leader like me."
  Hero + vertical proof does this.

### Stage 2 — Interest (self-qualification)
- The visitor sees **their workflow and their industry named**, and a **peer's
  result**. They think "these people understand my problem."
- **Key asset:** vertical-specific proof band + "operators like you" outcome ranges.

### Stage 3 — Consideration (de-risk the idea)
- The buyer's real question isn't "does AI work" — it's **"is this real, safe, and
  low-risk to even talk about?"**
- **Key assets:** how-it-works (90-day model), security/trust page, case study with
  method + numbers, honest "who this is NOT for" section.
- **Micro-conversions** offered *before* the big ask (see below).

### Stage 4 — Conversion (book the call)
- **Primary CTA everywhere:** `Book a discovery call`.
- **Risk-reducing framing:** "30 minutes. We'll map one workflow, size the savings,
  and tell you honestly if it's a fit. No obligation."
- **Frictionless booking:** calendar-embed (round-robin to right rep), minimal form,
  no gauntlet of qualifying questions on the public form (qualify on the call).

### Stage 5 — Post-conversion (the call itself)
- Not a website deliverable, but the site must **set expectations for the call** so
  the right people show up prepared: "bring one high-volume workflow and its rough
  cost." A pre-call primer email reinforces this.

## Conversion path design

**Two paths, by buyer readiness:**

1. **Ready-to-talk (high intent):** direct `Book a discovery call` — always visible,
   sticky header, end of every page.
2. **Not-ready (research mode):** low-commitment micro-conversions that keep them in
   orbit and capture intent:
   - **Interactive ROI / savings estimator** ("size the savings on one workflow")
     — our single highest-value micro-conversion; it does the CFO math for them and
     naturally leads to "book a call to validate this."
   - **Vertical case study** (gated lightly or ungated — see debate below).
   - **Executive brief / POV piece** (email capture → nurture sequence).

## Friction philosophy

- **Minimize form friction to book the call.** Name, work email, company, one
  dropdown (role). Nothing else. Every extra field costs conversions.
- **Do NOT gate the trust content.** Security, how-it-works, and proof must be
  ungated — gating them signals insecurity and blocks the CIO's diligence.
- **Gate only the "take-home" asset** (ROI report PDF, deep vertical playbook) if we
  need lead capture for nurture — and even then, offer an ungated view.

## Nurture (for the ~95% who don't book on visit 1)

High-ACV ops decisions have long consideration windows. We capture and nurture:
- Email sequence: proof-led (case studies), not drip-spam. One insight per email.
- Retargeting to the ROI estimator and vertical case studies.
- Quarterly executive briefing / benchmark report as a re-engagement anchor.

## Funnel metrics (what we instrument)

| Stage | Primary metric | Health signal |
|---|---|---|
| Attention | Right-ICP traffic % | Are we reaching COOs, not students/vendors? |
| Interest | Scroll depth to proof band, vertical page engagement | Resonance |
| Consideration | ROI estimator completions, security page views | Serious buyers |
| Conversion | **Discovery calls booked / booked-and-held** | THE number |
| Quality | Booked-call → qualified-opportunity rate | Is the funnel attracting fit? |

We optimize for **held, qualified calls**, not raw form-fills. A high book rate with
low show/qualify rate means the messaging is over-promising.

---

## Challenge & Resolution

**Strongest objection (Enterprise CRO):**
*"An ROI estimator on a services-led, consultative sale can backfire — it either
over-simplifies (and a CFO calls BS) or produces a scary-big number that reads as
hype. And self-serve tooling clashes with a high-touch motion."*

**Response (Stripe Product Lead + OpenAI GTM Lead):**
The estimator is not a pricing tool — it's an **engagement and qualification tool.**
It outputs a **conservative range** with visible assumptions the buyer can adjust,
and its real payload is *"book a call to pressure-test this with our team."* It also
**pre-qualifies**: someone who inputs a high-volume workflow is in-ICP; someone with
no volume self-selects out. Framed as "an estimate to validate together," it fits a
consultative motion rather than fighting it.

**Resolution (unanimous):** Ship the estimator as a **conversion accelerator into
the call**, with conservative, adjustable, assumption-transparent outputs — never as
a standalone self-serve price. If early data shows it lowers call quality, we gate or
cut it. Approved with that guardrail.

**Second objection (Enterprise Buyer):** *"Don't make me talk to sales to see if
you're secure."* → Confirmed: all trust/security content **ungated**. Logged in
[Trust Strategy](07-trust-strategy.md).
