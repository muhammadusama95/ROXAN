# 10. Risk Analysis

Honest accounting of what could cause this website — and this GTM foundation — to
fail to generate discovery calls, or to generate the *wrong* ones. Ordered by
severity × likelihood.

## Legend
**Severity:** how badly it hurts if it happens. **Likelihood:** how probable.
**Owner:** who must resolve it before/at build.

---

### R1 — The 90-day guarantee is unbounded and gets weaponized in procurement
- **Severity:** High · **Likelihood:** High
- **Risk:** A vague "we guarantee the outcome" invites legal/procurement to demand
  open-ended liability; one public miss on a marquee logo collapses the UVP.
- **Mitigation:** The guarantee must be **specific, bounded, and pre-negotiated**:
  a single agreed success metric on a bounded phase-1 workflow, with a defined remedy
  (e.g. "you don't pay to scale," not uncapped damages). Qualify out deals that can't
  fit the 90-day envelope during discovery. Legal-reviewed guarantee language before
  it goes on the site.
- **Owner:** CTO + Legal + CRO. **Gate:** blocking for launch.

### R2 — "Cost/headcount efficiency" triggers internal political resistance
- **Severity:** High · **Likelihood:** Medium-High
- **Risk:** If messaging reads as "replace your workforce," HR/comms/works-councils/
  employee morale kill the deal, and the COO can't champion it.
- **Mitigation:** Enforce the [Brand Voice](05-brand-voice.md) "reclaimed capacity /
  grow without hiring" framing everywhere; ban "replace/eliminate staff"; include
  change-management in the 90-day model messaging. Frame Atlas as making teams more
  valuable, not smaller.
- **Owner:** Copywriter + CRO. **Gate:** blocking for all copy.

### R3 — We have no nameable proof at launch (credibility gap)
- **Severity:** High · **Likelihood:** Unknown (founder to confirm)
- **Risk:** A trust-led site with no referenceable customers is a trust-led site with
  nothing to prove. Anonymous "40% savings" reads as fabricated.
- **Mitigation:** If no named logos, launch with **anonymous-but-specific** proof
  ("a $600M US insurer") + a fully transparent, auditable **methodology** so the
  result is believable without the name. Prioritize converting 1–2 early customers
  into named references. Never fabricate.
- **Owner:** CEO/founder + CRO. **Gate:** blocking — this is [Open Decision #1](00-README.md).

### R4 — Positioned as consulting → valued/perceived as a low-multiple body shop
- **Severity:** Medium-High · **Likelihood:** Medium
- **Risk:** "Platform + services" drifts into "expensive consultants," hurting
  conversion (buyers fear lock-in to bodies) and, later, valuation.
- **Mitigation:** Every surface frames **software as the product, services as a
  fixed-scope on-ramp that recedes.** Emphasize the compounding asset and
  self-sufficiency-over-time. Watch services-revenue % as a strategic metric.
- **Owner:** CEO + BCG/McKinsey. **Gate:** monitor; messaging guardrail at launch.

### R5 — Narrow ICP starves top-of-funnel; not enough calls
- **Severity:** Medium · **Likelihood:** Medium
- **Risk:** Two beachheads + tight negative ICP shrinks reachable audience; call
  volume disappoints early.
- **Mitigation:** Keep **website narrative sharp** but run **broader paid + outbound
  + content** at the top of funnel. Instrument right-ICP traffic %. Expand verticals
  only after proof in the first two. Accept lower volume for higher win-rate early.
- **Owner:** CRO + GTM Lead. **Gate:** monitor post-launch.

### R6 — Security/compliance claims outrun reality (CIO kill-shot)
- **Severity:** High · **Likelihood:** Medium
- **Risk:** Claiming SOC 2 / HIPAA we don't hold = instant disqualification (and
  potential legal exposure) in CIO diligence.
- **Mitigation:** **Only claim certifications we hold.** State in-progress items
  honestly with dates. Prioritize SOC 2 Type II before or immediately after launch
  (table-stakes for this ICP). Downloadable, accurate trust packet.
- **Owner:** CTO/CISO. **Gate:** blocking for security page.

### R7 — ROI estimator over-promises and lowers call quality
- **Severity:** Medium · **Likelihood:** Medium
- **Risk:** A scary-big or naive number attracts unqualified buyers or triggers CFO
  skepticism, degrading held-call quality.
- **Mitigation:** Conservative ranges, transparent + adjustable assumptions, framed
  as "validate together on a call." Track booked→qualified rate; gate or cut if it
  drags quality.
- **Owner:** Product + CRO. **Gate:** monitor; guardrail at build.

### R8 — Differentiation is copyable by incumbents (durability risk)
- **Severity:** Medium · **Likelihood:** Medium (slow-moving)
- **Risk:** The 90-day / guarantee motion is a positioning moat, not a tech moat;
  incumbents could announce a lookalike.
- **Mitigation:** Build the real moat — **workflow-archetype library + outcome
  dataset** — fast, so our cost-to-deliver falls below anyone rebuilding bespoke.
  Externally sell system + track record, not unprovable "proprietary tech."
- **Owner:** CTO + CEO. **Gate:** strategic, not a launch blocker.

### R9 — Message-to-market mismatch: buyer wants a tool, we sell transformation
- **Severity:** Medium · **Likelihood:** Medium
- **Risk:** Some in-market buyers want a cheap point tool, not a transformation
  engagement; they bounce or book unqualified calls.
- **Mitigation:** The honest "who this is NOT for" section self-selects them out
  *before* they book, protecting call quality. This is a feature, not a leak.
- **Owner:** Copywriter + CRO. **Gate:** at build.

### R10 — Over-reliance on the website as the whole funnel
- **Severity:** Medium · **Likelihood:** Medium
- **Risk:** High-ACV consultative sales rarely convert cold off a website alone;
  treating the site as the entire engine under-delivers on call volume.
- **Mitigation:** Position the site as the **conversion layer of an ABM + outbound +
  thought-leadership system**, not a standalone lead machine. Set founder
  expectations accordingly.
- **Owner:** CRO + GTM Lead. **Gate:** expectation-setting now.

### R11 — Founder unavailable/undefined inputs stall the build
- **Severity:** Medium · **Likelihood:** Medium
- **Risk:** The four [Open Decisions](00-README.md) (proof, pricing posture,
  verticals, services tolerance) are unresolved; building before they're set causes
  rework.
- **Mitigation:** Resolve all four before design begins. This document set is
  explicitly paused pending founder approval and those answers.
- **Owner:** Founder. **Gate:** blocking for next phase.

---

## Residual disagreements (team not fully unanimous)

The team reached consensus on all ten deliverables. Two items remain **conditional
on founder inputs**, not internal disagreements:

1. **Pricing transparency** — the team split on whether to publish a starting ACV.
   *Recommendation (majority):* keep pricing off the public site given the
   consultative, ROI-based model, but publish a clear "how pricing works" narrative
   (phased, outcome-linked) to reduce friction without anchoring. **Founder decides.**
2. **Beachhead verticals** — team recommends insurance/financial-services ops +
   healthcare RCM; **founder must confirm** based on existing relationships and
   proof access.

## Go / No-Go for proceeding to design

**Blocking items that must be resolved before design starts:**
- [ ] R1 — guarantee language legal-reviewed and bounded
- [ ] R3 — proof strategy decided (named vs. anonymous-specific)
- [ ] R6 — security claims verified true
- [ ] R11 — four open decisions answered

Until these are cleared and the founder approves this foundation, **we do not
proceed to design or build.**
