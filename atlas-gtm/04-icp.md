# 4. Ideal Customer Profile (ICP)

## Firmographic core

| Attribute | Target |
|---|---|
| **Geography** | United States (primary); English-language ops |
| **Company size** | 500–10,000 employees (mid-market → lower enterprise) |
| **Revenue** | ~$100M–$3B |
| **Growth posture** | Growing or under margin pressure — needs more output, can't hire fast enough or can't afford to |
| **Ops intensity** | High-volume, repeatable operational workflows (the more transactions, the better the ROI) |
| **Tech maturity** | Has cloud + core systems (ERP/CRM/ticketing); has *tried* AI pilots that stalled |

**Why this band, not F500-first:** The BCG and McKinsey partners argued for chasing
the largest logos for prestige. The Stripe Product Lead and CRO won the debate:
mid-market ($100M–$3B) has **shorter sales cycles, a single reachable economic buyer
(the COO), acute cost pain, and less procurement drag** — the fastest path to
*booked discovery calls*, which is the stated goal. We land mid-market, then move
up-market on proof.

## Beachhead verticals (lead with 1–2, not all)

We recommend leading with verticals where operational workflows are **high-volume,
rules-heavy but judgment-dependent, and expensive to staff**:

1. **Financial services / insurance ops** — claims, underwriting support, KYC/AML,
   reconciliation. High cost-to-serve, regulated (governance is a *feature* for us).
2. **Healthcare / RCM & back-office** — prior auth, coding, eligibility, billing.
   Chronic staffing shortages, huge volume, clear per-transaction economics.

Secondary expansion: logistics/supply-chain ops, financial back-office (AP/AR,
close), customer operations at scale.

> **Open decision:** founder to confirm the two beachheads. See [README](00-README.md).

## Buying committee (who's in the room)

| Role | Their question | Our answer targets |
|---|---|---|
| **COO / VP Ops** *(champion + economic buyer)* | "Will this cut my cost-to-serve without breaking my ops or my team?" | Reclaimed capacity, 90-day proof, change mgmt |
| **CFO** *(approver)* | "What's the payback and is the spend predictable?" | ROI model, <12mo payback, phased commit |
| **CIO / CTO** *(gatekeeper)* | "Is it secure, governed, and integrable?" | SOC 2, deploys in-VPC, RBAC, audit trail |
| **CEO** *(sponsor, larger deals)* | "Is this a strategic edge or a science project?" | Operating-model narrative, competitive threat |
| **Process/functional lead** *(user/blocker)* | "Will this make my life worse?" | Human-in-loop, removes the worst work |
| **Procurement / Legal** *(friction)* | "Is the contract and the guarantee safe?" | Bounded SLA, standard security paper |

## Trigger events (when they're in-market)

- New COO / VP Ops in seat (first 6–12 months → mandate to improve ops).
- Margin compression / cost-reduction mandate from board.
- Hiring freeze or inability to hire into a critical ops function.
- A failed or stalled internal AI pilot ("we tried, it didn't reach production").
- M&A integration creating duplicate/overloaded operational workflows.
- Volume surge outpacing headcount (growth without proportional hiring budget).

## Negative ICP (who we politely decline)

Disqualifying is a conversion tool — it protects the 90-day promise and our win rate.

- **< 200 employees / < $50M revenue** — insufficient workflow volume for ROI;
  services cost dominates.
- **No repeatable high-volume workflow** — bespoke/artisanal work has weak AI ROI.
- **"We want to build it ourselves" platform buyers** — that's a different product
  and ICP; we don't win a horizontal-infra bake-off.
- **Regulated orgs with an absolute no-AI-in-workflow stance** — long education,
  low close rate; nurture, don't pursue.
- **Innovation-lab / "explore AI" budgets with no P&L owner** — pilots that never
  scale. We want an operator with a cost line, not a lab with curiosity.

## The single best-fit customer (the bullseye)

> A **$300M–$1.5B US insurer or healthcare-services company**, **1,000–5,000
> employees**, with a **new-ish COO under board pressure to improve margin**, a
> **high-volume ops function they can't hire fast enough for**, and a **stalled AI
> pilot** that made leadership want the outcome but distrust the hype.

Everything on the website should feel written for that person.

---

## Challenge & Resolution

**Strongest objection (Enterprise CRO):**
*"Two verticals + a tight negative ICP shrinks the top of funnel. For a company that
needs discovery calls *now*, are we starving pipeline?"*

**Response (OpenAI GTM Lead):**
Narrow ICP **raises** booked-call rate and win rate, even if raw traffic drops. A
COO in our bullseye who sees a page that names their exact workflow and shows a
peer's result converts far better than a generic "AI for enterprise" page seen by
everyone. We can run a broader *paid/nurture* top-of-funnel while the *website
narrative* stays sharp. Depth of resonance > breadth of reach for high-ACV,
consultative sales.

**Resolution (unanimous):** Website messaging is **vertical-sharp** (beachhead-led),
demand gen can be broader. Approved. Founder confirms the two beachheads.
