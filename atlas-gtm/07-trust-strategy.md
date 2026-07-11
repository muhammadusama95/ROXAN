# 7. Trust Strategy

Trust is the entire conversion mechanism for this buyer. A COO isn't deciding "do I
like Atlas" — they're deciding "**can I stake my reputation on putting these people
inside my operations.**" The website must retire that risk. Trust is not a page; it's
a property of every page.

## The trust hierarchy (what convinces this buyer, in order)

1. **Proof of outcome** — a peer got a measurable result. *(Strongest.)*
2. **Proof of safety** — security, governance, control, auditability.
3. **Proof of competence** — the team has done this before; the method is real.
4. **Proof of honesty** — we admit limits, disqualify bad fits, show the caveats.
5. **Proof of permanence** — we'll be here in 3 years; we're funded and stable.

## 1. Proof of outcome (the highest-leverage trust asset)

- **Vertical case studies** with: the workflow, the baseline, the result, the
  timeline, and — critically — **the method** (so it's credible, not a fluke).
- **Named customers and logos** *if we have permission.* (Open decision — see below.)
- **Quantified, conservative outcomes** stated as ranges tied to workflow type.
- **Reference customers** available on request for late-stage buyers.
- **Video/quote from an actual operator peer** (a COO trusts another COO far more
  than they trust us).

> **Open decision (founder):** Do we have nameable customers? If not, launch with
> **anonymized-but-specific** proof ("a $600M US insurer") + a credible, auditable
> methodology. Anonymous-but-specific >> vague-but-named-nothing. This gates the
> whole page. See [README](00-README.md).

## 2. Proof of safety (clears the CIO/CISO gate)

An ungated, exhaustive, deliberately boring **Trust/Security** section:
- **Certifications:** SOC 2 Type II (table-stakes; get it before launch if not
  held), roadmap to ISO 27001 / HIPAA where vertical demands.
- **Data handling:** deploys in the customer's VPC or Atlas cloud; "your data does
  not train shared models"; data residency; retention/deletion controls.
- **Access & governance:** SSO, RBAC, full audit trail on every AI action.
- **AI safety controls:** human-in-the-loop by default, accuracy SLAs, escalation
  paths, guardrails, and what happens on low-confidence outputs.
- **Reliability:** uptime posture, monitoring, incident response.
- **A downloadable security brief / trust packet** for the CIO's diligence file.

## 3. Proof of competence

- **Founder/leadership bios** foregrounding relevant operational + AI delivery
  experience (this buyer buys the *team*, not just the product).
- **The method, shown** — the 90-day deployment model laid out step by step. A
  visible, repeatable method reads as competence; a black box reads as risk.
- **Depth content** — a POV/playbook that proves we understand their operations at a
  level a generic vendor can't fake.

## 4. Proof of honesty (the counter-intuitive trust multiplier)

- **A "Who Atlas is NOT for" section.** Publicly disqualifying bad-fit buyers is the
  single most trust-building thing on the site — it signals we won't oversell.
- **Visible caveats and limits** on what AI does and where humans stay in control.
- **Honest CTA framing** — "we'll tell you honestly if it's a fit."
- **No fake urgency, no fabricated stats, no stock-photo "team."**

## 5. Proof of permanence

- **Funding / backing** stated with restraint (if investors add credibility).
- **Named partners / integrations** (cloud providers, core systems) as borrowed
  trust.
- **Analyst recognition** as it accrues.

## Anti-trust signals we must eliminate (audit checklist)

- ❌ Vague AI hype adjectives (see [Brand Voice](05-brand-voice.md) ban list).
- ❌ Claims without adjacent evidence.
- ❌ Gated security/how-it-works content.
- ❌ Stock photos of fake diverse teams pointing at whiteboards.
- ❌ A wall of unfamiliar logos with no story (implies quantity over depth).
- ❌ Countdown timers, "limited spots," or any consumer-grade urgency tactic.
- ❌ A chatbot that intercepts serious buyers before they can read.

## Sequencing note

Trust assets deploy in priority order. If forced to launch lean: **one deep,
credible vertical case study + a real security page + a visible method + an honest
"not for you" section** outperforms a dozen shallow logos.

---

## Challenge & Resolution

**Strongest objection (McKinsey Partner):**
*"A public 'Who Atlas is NOT for' section is unusual and could scare off borderline
buyers we could still win. Isn't it self-sabotage?"*

**Response (Enterprise Buyer + YC Partner):**
The opposite. Borderline buyers we "win" by being vague become the deals that miss
the 90-day promise and generate bad references — the exact thing that kills a
trust-based company. Disqualification **raises close rate on good-fit buyers** (it's
a credibility signal they'll cite internally) and **protects the outcome guarantee.**
Every strong enterprise brand that sells on trust does a version of this.

**Resolution (unanimous):** Keep the honest disqualification section. It is a
conversion asset, not a leak. Approved.

**Second objection (Fortune 500 CIO):** *"If you claim SOC 2 and don't have it,
you're dead on arrival in my diligence."* → Non-negotiable: **do not claim any
certification we don't hold.** If SOC 2 is in progress, say "in progress, expected
[date]" — honesty here is itself the trust signal. Logged in
[Risk Analysis](10-risk-analysis.md).
