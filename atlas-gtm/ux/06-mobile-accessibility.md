# 6. Mobile-First Thinking & Accessibility

## Part A — Mobile-first thinking

### Why mobile-first for a B2B enterprise site

Counter-intuitive but real: **COOs and VPs skim vendor sites on their phones** —
between meetings, on commutes, forwarded from a colleague's text. The *booking* often
finishes on desktop, but the **first impression and the go/no-go emotional read
happen on mobile.** If the mobile skim fails, there is no desktop visit. So we design
the constrained (mobile) experience first, then enhance for desktop.

### Mobile design principles

1. **Content priority = source of truth.** Mobile's single column forces a strict
   priority order. That order (headline → CTA → proof → method → fit → close) *is* the
   real information hierarchy; desktop just has room to breathe.
2. **Data before decoration.** On mobile the hero visual is demoted below the headline
   and CTA — words and proof outrank imagery when space is scarce.
3. **Thumb-zone CTAs.** Primary CTA is full-width and sits in the natural thumb arc.
   A **persistent bottom-pinned "Book a call" bar** rides the whole scroll.
4. **No hover-dependent anything.** All information and actions work on tap. Hover
   states are enhancements, never the only path to content.
5. **Tap targets ≥ 44×44px**, generous spacing to prevent mis-taps near the CTA.
6. **Performance is UX.** Executives on cellular abandon slow pages; a heavy hero
   animation that delays the headline is a conversion killer. Text and CTA must render
   first (perceived-performance priority), imagery after.

### Component adaptations (desktop → mobile)

| Desktop | Mobile adaptation | Why |
|---|---|---|
| 3-across proof stats | Vertical stack, **biggest number first** | Preserves the strongest proof at top of the stack |
| 4-column "Why Atlas" matrix | Stacked compare-cards OR horizontal-scroll table with pinned row labels | A 4-col table is unreadable at 380px; never shrink-to-fit |
| 2-column fit / not-fit | Stacked, "fit" first | Lead with inclusion, then the honest exclusion |
| Booking: side-by-side form + info | Info collapses above, form below; calendar full-width | Keep fields thumb-friendly, minimize scroll-to-submit |
| Sticky top nav | Hamburger + **pinned bottom CTA** | CTA stays reachable without opening the menu |
| Hero visual right of text | Below headline + CTA, or removed | Never push the CTA below the fold on mobile |

### Mobile fold discipline
On a 380px viewport, the fold must contain: **headline + one-line value + primary
CTA.** Sub-headline and visual can follow. If any of the three doesn't fit, the
headline shrinks — the CTA never drops below the fold.

---

## Part B — Accessibility (WCAG 2.2 AA target)

Accessibility is not just compliance — for an enterprise buyer it's a **procurement
requirement and a trust signal.** Many enterprise/gov buyers demand a **VPAT / ADA
conformance**; failing it can disqualify us in vendor security review. Accessibility
here is a *conversion* issue, not only an ethics one.

### Standards & commitments
- **Target: WCAG 2.2 Level AA** across all conversion-path pages.
- **Produce a VPAT** (Voluntary Product Accessibility Template) as a downloadable
  trust asset alongside the security packet — some buyers ask for it by name.

### Design-level accessibility requirements (UX, not code)

| Area | Requirement | Conversion relevance |
|---|---|---|
| **Color contrast** | ≥ 4.5:1 body text, ≥ 3:1 large text & UI — including the CTA | A low-contrast CTA is literally invisible to some buyers |
| **Never color-alone** | The "✓/✗" matrix and fit/not-fit must use text/icons + labels, not color only | Colorblind CIOs (~8% of men) must read the comparison |
| **Text sizing** | Legible base size; layout survives 200% zoom without loss | Older execs zoom; layout must not break |
| **Tap/click targets** | ≥ 44×44px, adequate spacing | Prevents rage-taps near the CTA |
| **Keyboard navigation** | Full site operable by keyboard; visible focus order follows reading order; CTA reachable | Screen-reader & motor-impaired users; also a QA signal |
| **Focus indicators** | Clear, visible focus state on all interactive elements | — |
| **Alt text** | Meaningful alt for proof/diagram images; decorative marked null | Screen-reader users still get the proof |
| **Forms (booking)** | Labels (not placeholder-only), clear errors, logical order | Broken forms = lost conversions for everyone, not just AT users |
| **Motion** | Respect reduced-motion preference; no essential info conveyed only via animation | Vestibular safety + focus retention |
| **Language & structure** | One H1/page, logical heading hierarchy, semantic landmarks | Screen-reader navigation + SEO |
| **Media** | Captions/transcripts for any case-study video | Testimonial proof reaches deaf/HoH + sound-off skimmers |

### The "sound-off / accessibility = everyone" insight
Most executives watch video **with sound off**. Captioning the case-study testimonial
isn't only an a11y feature — it's how the *majority* will consume our strongest social
proof. Accessible design here directly lifts conversion for able users too. This is the
core argument that accessibility and conversion are the same investment, not a tax.

### Accessibility as a trust asset
- Publish an **accessibility statement** + VPAT (linked in footer).
- Mention AA conformance in the security/trust packet.
- This preempts a procurement blocker and signals operational maturity — exactly the
  competence a risk-averse CIO is scanning for.

---

## Challenge & Resolution

**Objection:** *"Full WCAG 2.2 AA + VPAT is cost and time for a pre-launch startup
chasing discovery calls. Is this over-investment before product-market fit?"*

**Response:** For SMB, maybe. For **US mid-market/enterprise**, accessibility surfaces
in real procurement/security questionnaires; a failed accessibility review can kill a
deal late, after we've spent the sales effort. AA is also mostly a *design-discipline*
cost (contrast, structure, keyboard, labels) if built in from the wireframe — cheap
now, expensive to retrofit. And captioning/contrast lift conversion for *all* users.
**Resolution:** Commit to AA on the **conversion path** at launch (home, vertical
landers, how-it-works, results, security, booking); VPAT produced pre-first-enterprise-
deal, not necessarily pre-launch. Approved as a phased commitment.
