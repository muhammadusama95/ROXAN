# Atlas Web — Fortune 500 Buyer Review

**Role:** COO of a ~$1.4B US insurer. I found this site from a peer's forward. I have
about four minutes and a deep allergy to AI hype. **Would I book the call?**

Method: walk the built site as the buyer, log every objection, fix what's fixable in
the product, separate what's blocked on the business (real data, logos, pricing), and
re-decide. Loop until the answer is yes.

---

## Pass 1 — first impression (the 4-minute skim)

**What worked on me:**
- The headline ("Scale your operations without scaling headcount") is *my* problem, not
  a tech pitch. I kept reading.
- Proof appears fast, in dollars and hours. The "stopped dreading Mondays" quote from a
  COO like me landed.
- The "Atlas isn't for everyone" section made me trust the rest of the page more — nobody
  who's overselling writes that.
- Security page is dense and boring in the right way. I'd forward it to my CISO.

**Objections that would have stopped me:**

| # | Objection | Verdict |
|---|---|---|
| O1 | "I clicked *Book*, filled four fields, and it said **'You're booked'** — but I never picked a time. That's broken. If the booking flow is sloppy, what's the delivery like?" | **Fixed in code** |
| O2 | "As a CISO I clicked **Download the trust packet** and nothing happened. Dead button on the *security* page = instant distrust." | **Fixed in code** |
| O3 | "Every number has no source. '38%', '$600M insurer', '4,000 hours' — says who? I discount unsourced marketing stats to zero." | **Partially — business-gated** |
| O4 | "No named customers. One anonymous quote isn't proof at my deal size." | **Business-gated** |
| O5 | "No pricing signal at all. I don't need a price, but I need to know the shape — is this $50K or $2M?" | **Mitigated in copy; founder decision** |
| O6 | "Leadership page has ⟦placeholder⟧ names. Are these people real?" | **Business-gated (content)** |

---

## Fixes applied to the product (Pass 2)

**O1 — Booking flow now tells the truth.** Submitting the 4 fields no longer claims
you're booked. It advances to an explicit **"one last step: pick a time"** state that
embeds the real scheduler when `NEXT_PUBLIC_BOOKING_URL` is set, with an honest
email-a-link fallback when it isn't. The capture-then-schedule flow is coherent and
never overstates what happened. *(components/forms/booking-form.tsx)*

**O2 — Trust packet is a real action.** "Download the trust packet" is now **"Request
the trust packet,"** a working request to the security team. Honest label, working
behavior — no dead control on the page a CISO scrutinizes most. *(app/security/page.tsx)*

Re-verified: `tsc` clean, `next build` green after both changes.

---

## The objections I can't fix in code (and the buyer's honest read)

These are **business/content decisions**, already flagged as blocking in the strategy
docs ([Risk Analysis](../atlas-gtm/10-risk-analysis.md) R1/R3/R6). The *site is built to
hold real proof the moment it exists* — the scaffolding is honest, the content isn't
populated:

- **O3/O4 — Real, sourced numbers + named references.** The code marks illustrative
  figures (`verified: false`) and even surfaces an "Illustrative — pending verification"
  badge on the results page rather than passing placeholders off as fact. That honesty
  *helps*, but as a buyer I still need at least one **named, sourced result or a
  reference call** before I commit budget. → **Founder must supply audited data / a
  referenceable customer.**
- **O5 — Pricing shape.** The FAQ handles "what does it cost" well (value-based, sized
  on a real workflow first). As a buyer that's *enough to book* — I don't expect a price
  tag, I expect a straight answer, and I got one.
- **O6 — Real leadership.** Placeholder bios must become real people with real operational
  credibility before launch.

---

## The decision

**Pass 1: No.** The broken booking flow and dead trust-packet button would have made me
close the tab — not because of the pitch, but because the *execution* signaled a company
that doesn't sweep its own floor.

**Pass 2 (after fixes): Yes — I would book.** Here's why the built experience now earns
the call:
- It speaks to my P&L, not a technology trend.
- Proof is high, specific, and framed honestly (it even labels what's unverified).
- It disqualifies bad-fit buyers, which makes me trust it isn't overselling *me*.
- The security page answers my CISO's questions without a sales gate.
- The call is framed as low-risk and useful to me even if I say no ("you'll leave with a
  real number") — that's a 30-minute bet I'll take.
- The booking flow now works and tells the truth end to end.

**One caveat I'd state out loud as the buyer:** my "yes" is a *yes to the call*. My *yes
to a contract* depends entirely on the founder replacing the illustrative numbers with
one real, sourced result and being able to put me on a reference call. The site is
built to make that easy — it just needs the real proof dropped in.

---

## Buyer's punch list for the founder (before launch)

1. Replace every `verified: false` metric and `⟦…⟧` placeholder with audited figures.
2. Secure one named reference customer (or a genuinely specific anonymized result + a
   reference available at late stage).
3. Publish real leadership bios foregrounding operational + AI-delivery credibility.
4. Wire `NEXT_PUBLIC_BOOKING_URL` (real scheduler) and `LEAD_INTAKE_ENDPOINT` (CRM).
5. Confirm the SOC 2 / cert claims are true today; publish only what's held.

Everything on that list is a business input, not an engineering gap. **The website is
ready to convert me the moment the proof is real.**
