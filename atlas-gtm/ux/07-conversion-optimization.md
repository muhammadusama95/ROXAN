# 7. Conversion Optimization & Experiment Plan

## The one metric that governs every decision

> **Held, qualified discovery calls booked.**

Not traffic. Not time-on-page. Not form-fills. A booked call that no-shows or is
out-of-ICP is a *negative*, because it consumes sales time and pollutes the signal.
Every optimization is judged against **held + qualified**, not raw conversion.

## The conversion equation we're optimizing

```
Qualified calls =  Right-ICP traffic
                 × Message-match (do they see themselves?)
                 × Trust earned (is it real & safe?)
                 × Friction removed (how easy to book?)
                 × Call-quality framing (do the right ones book?)
```
Each factor maps to a lever below. A weak factor caps the whole product — a beautiful
page with wrong-ICP traffic converts nothing.

## Conversion levers, ranked by expected impact

| # | Lever | Where it lives | Why it's high-impact |
|---|---|---|---|
| 1 | **Proof placement (high, §3)** | Wireframe/§3 | Proof seen by most; single biggest trust driver |
| 2 | **Message-match to ICP/vertical** | Vertical landers | "This is exactly my problem" → the resonance multiplier |
| 3 | **Booking friction (4 fields, expectation-set)** | Booking page | Every removed field/step lifts completion |
| 4 | **Risk-reversal framing of the call** | §7, booking | "No obligation, honest fit check" lowers the perceived cost of yes |
| 5 | **Disqualification (§6)** | §6, negative ICP | Raises *qualified* rate even if raw rate dips |
| 6 | **Security/trust depth (ungated)** | Security page | Clears the CIO gate that silently kills deals |
| 7 | **ROI estimator as accelerant** | Estimator page | Commitment + pre-qualification into the call |

## Friction audit — the booking flow

Target: **fewest steps from intent to confirmed call.**

```
CTA click → Booking page → pick time (calendar) → 4 fields → confirm → primer email
                          └─ no account, no long qual form, no "we'll email you" delay ─┘
```
- **Remove:** phone-number requirement (adds friction, low value pre-call), multi-step
  qualifying questionnaires, "request a demo → we'll reach out" async gaps.
- **Keep:** name, work email, company, role dropdown (4 fields — enough to route +
  personalize the call).
- **Add:** instant calendar confirmation + a primer email ("bring one workflow + its
  rough cost") to lift **show-rate** and call quality.

## Micro-conversions (the ladder for the not-ready ~95%)

| Micro-conversion | Commitment | Feeds |
|---|---|---|
| Read a case study | Low | Belief-building; retargeting seed |
| Complete ROI estimator | Medium | Pre-qualified lead + strong call intent |
| Download trust packet / VPAT | Medium (CIO) | Signals active diligence → sales alert |
| Subscribe to Insights | Low | Long-cycle nurture |

Each rung raises intent; the site should always offer the *next* rung, not only the
final ask.

## Trust-to-conversion mapping (which trust asset unblocks which fear)

| Buyer fear (conversion blocker) | Asset that removes it | Placement |
|---|---|---|
| "Another dead pilot" | 90-day production proof | §3, §4 |
| "AI will err on real work" | Human-in-loop + accuracy SLA | §4 inline |
| "IT/security will block it" | Ungated security page + packet | Nav, footer |
| "My team/HR will revolt" | Capacity framing + change mgmt | §6, voice |
| "Vendor lock-in / black box" | Own your data + audit trail | §4, security |
| "You don't know my industry" | Vertical proof | Vertical landers, §3 |
| "Is the call a sales trap?" | Risk-reversal framing | §7, booking |

## Experiment roadmap (post-launch, priority order)

**Phase 1 — Instrument & baseline (weeks 1–4)**
- Deploy scroll maps, click heatmaps, session replay (Clarity/Hotjar).
- Confirm/deny the [predictions](05-heatmap-eyetracking.md): does proof (§3) get seen
  by >70% of sessions? Where's the scroll drop-off?
- Baseline: visit→booked, booked→held, held→qualified, by traffic source & vertical.
- Run a 5-user moderated study (think-aloud) with in-ICP operators.

**Phase 2 — High-impact A/B tests (weeks 5–12), one variable at a time**
1. **Hero headline:** outcome ("scale without headcount") vs. proof-led ("38% lower
   cost-to-serve, in 90 days"). *Hypothesis: outcome wins on volume, proof on quality.*
2. **§2 Problem section:** present vs. removed. *Test the probationary section.*
3. **Proof format:** stat cards vs. single hero case study. 
4. **CTA label:** "Book a discovery call" vs. "Get your savings estimate." *Tests
   whether value-framing beats action-framing.*
5. **Estimator gating:** ungated vs. email-gated result. *Trade lead capture vs. flow.*
6. **Vertical lander vs. generic home** for ABM traffic. *Expected: lander wins big.*

**Phase 3 — Qualify-rate optimization (ongoing)**
- Tune §6 disqualification language to shift the booked→qualified ratio up.
- Adjust primer email to lift show-rate.
- Feed sales-call outcomes back into messaging (which objection recurs? → address on
  the page).

## Guardrail metrics (don't let a "win" cause a hidden loss)

| Primary | Guardrail (must not degrade) |
|---|---|
| Booked calls ↑ | Held-rate, qualified-rate must not fall |
| Time-on-page | (Ignored as a goal; only a diagnostic) |
| Estimator completions ↑ | Booked→qualified must hold |
| Traffic ↑ | Right-ICP % must hold |

## Anti-patterns we will not deploy (even if they "lift" a vanity metric)

- ❌ Fake scarcity / countdowns → destroys trust with this buyer permanently.
- ❌ Forced popups / exit-intent guilt modals → reads consumer-grade; lowers seniority.
- ❌ Gating trust content to capture emails → blocks the CIO; net-negative.
- ❌ Over-promising ROI numbers → lifts book-rate, tanks qualified-rate & sales trust.
- ❌ Confirm-shaming decline copy ("No, I don't want to save money") → offensive to
  executives; brand damage > conversion gain.

---

## Challenge & Resolution

**Objection:** *"Optimizing for 'qualified calls' is slower to measure than raw
form-fills — the feedback loop runs through sales, taking weeks. Won't that stall CRO
iteration?"*

**Response:** Yes, the true north-star lags — so we use **leading proxies** that
correlate with quality (ROI-estimator completion, security-page depth, vertical-lander
engagement, in-ICP traffic %) for fast iteration, and **reconcile against held+qualified
monthly.** Optimizing purely on the fast proxy (form-fills) is exactly how teams flood
sales with junk and think they're winning. We iterate fast on proxies, judge slow on
the metric that pays the bills.
**Resolution:** Dual-loop optimization — fast proxy loop + monthly quality reconcile.
Approved.

---

## Summary: the conversion thesis in one paragraph

Get the **right COO** on a page that **names their exact problem**, hits them with
**peer proof high on the scroll**, makes the method feel **finite and safe**, **wins
the comparison** they're already running, earns trust by **honestly disqualifying**,
and asks for a **low-risk, valuable call** with **near-zero friction** — while
**cutting everything** that doesn't serve that chain. That is the entire UX strategy.
