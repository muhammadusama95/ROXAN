# 5. Heatmap & Eye-Tracking Predictions

Predictive models of visual attention and interaction, used to **validate placement
before build.** These are hypotheses to confirm with real heatmap/session tools
(Hotjar/Clarity) and, ideally, a small moderated eye-tracking study post-launch.

Notation: 🔴 hottest (highest attention/clicks) · 🟠 hot · 🟡 warm · 🔵 cool · ⚪ cold

---

## Eye-tracking prediction — HERO (Z-pattern)

Executives scan a hero in a **Z**: top-left → top-right → diagonal → bottom-left →
bottom-right (the CTA).

```
① ▓▓Headline ●───────────────────────────► ② Hero visual
   (first fixation, 🔴)                       (🟠 — glanced, not read)
        │
        │  ╲  (diagonal saccade across sub-headline — skimmed 🟡)
        ▼      ╲
③ Sub-head start ●─────────────────────────► 
        │
        ▼
④ [[Book a call]] ●──────► ⑤ [secondary] ──► trust logos
   (🔴 terminal fixation — where the eye rests)
```

**Predictions & design responses:**
- **First fixation = headline left.** → The 6 most load-bearing words must be first:
  *"Scale your operations without scaling headcount."* Front-load meaning; don't waste
  the first fixation on "Welcome to Atlas."
- **Hero visual gets a glance, not study.** → It must communicate "AI running a real
  workflow" at a glance; no fine detail the buyer must decode. Decorative-only visuals
  waste the strongest real estate — the visual must *say something* or shrink.
- **Terminal fixation = primary CTA.** → CTA belongs bottom-left-of-text / left of
  center, in the Z's endpoint. A CTA floating top-right fights the natural path.
- **Sub-headline is skimmed, not read.** → It must survive partial reading; the
  differentiator ("90 days," "proven") must be in the first clause.

## Eye-tracking prediction — BODY (F-pattern)

Below the fold, users switch to an **F**: read the first line, drop, read less of the
next, then scan the left edge vertically.

```
Section headline ●══════════════════════►  (full read — 🔴)
First line/stat  ●═══════════════►          (partial — 🟠)
Left-edge scan   ●═══►                       (🟡)
                 ●═►                         (🔵)
                 ●                           (⚪ — right side of lower lines rarely seen)
```

**Predictions & design responses:**
- **Left edge is prime real estate.** → Section headlines, the biggest proof number,
  and bullet-starts must live left. Never bury a key claim on the right of a lower line.
- **Right side of paragraphs goes unread.** → Keep critical words out of line-ends;
  short lines beat long ones.
- **Headlines carry the whole message for skimmers.** → Section headlines must be
  self-sufficient claims (e.g. "Consultants leave slides. Atlas ships."), readable
  as a standalone story if the buyer reads *only* the headlines top to bottom.

## Heatmap prediction — CLICK/TAP attention

| Element | Predicted heat | Design response |
|---|---|---|
| **Sticky header CTA** | 🔴 | Persistent, distinct; catches the ready-buyer anytime |
| **Hero primary CTA** | 🔴 | Endpoint of Z; largest tap target |
| **Proof stats (§3)** | 🟠 | Users hover/tap big numbers seeking the source → link the case study *from* the stats |
| **Case study link (§3)** | 🟠 | High-intent click; make it obviously clickable |
| **Comparison matrix "Atlas" column (§5)** | 🟠 | Eye locks to the all-✓ column → visually anchor it |
| **Fit / not-fit columns (§6)** | 🟡 | Scanned side-by-side; readers hunt their own row |
| **Closing CTA (§7)** | 🔴 | Highest-intent converters |
| **Nav "Security & Trust"** | 🟡 | CIO/technical readers seek it directly → keep in top nav |
| **Footer trust packet** | 🟡 | Diligence readers → make downloadable, no gate |
| **Hero decorative visual** | 🔵 | Glanced; don't over-invest; must earn its space |
| **Body paragraph text** | 🔵 | Read only by high-intent minority; keep it scannable |

## The "attention leak" audit (what steals focus from the CTA)

Anything that competes with the primary action for the 🔴 zones is a leak we design out:

- ❌ **Multiple equal-weight buttons** in one viewport → only one primary per screen.
- ❌ **Animated/auto-playing hero elements** → pull the eye from headline+CTA; banned.
- ❌ **Carousel of logos/testimonials** → movement steals fixation and hides most
  content; use a static row instead.
- ❌ **Popups/interstitials** on the conversion path → kill the eye-path entirely.
- ❌ **A second navigation (mega-menu)** → dilutes the top-left authority fixation.

## Predicted scroll heatmap (attention by depth)

```
Depth   Attention   Note
─────   ─────────   ─────────────────────────────────────────────
Hero    🔴🔴🔴🔴🔴  ~100% — must qualify + offer CTA
§2      🔴🔴🔴🔴    ~90% — brief, keeps momentum
§3      🔴🔴🔴🔴    ~75% — PROOF MUST LAND HERE (before drop-off)
§4      🟠🟠🟠      ~55% — diligence readers
§5      🟠🟠        ~40% — high intent
§6      🟡🟡        ~30% — near-converts
§7      🔴 (small)   ~25% — low volume, HIGHEST intent → convert hard
Footer  🟡          ~20% — safety-net CTA + trust
```
**Governing rule:** because attention decays with depth, **the single most persuasive
asset (proof) must sit high (§3), and the strongest-framed CTA must sit where intent is
highest (§7), not where volume is highest.** Volume ≠ value.

## Fold analysis

- **Above the fold must stand alone as a conversion unit:** headline (what),
  sub-headline (why us), CTA (act), trust line (safe). A visitor who reads *only* the
  fold should be able to book.
- **The "false floor" risk:** a hero that looks visually complete can signal "page
  ends here," suppressing scroll. → We include a visible **scroll cue / peek of §2**
  at the fold line so the eye knows there's more.

---

## Challenge & Resolution

**Objection:** *"These are predictions, not data. Designing to a predicted heatmap can
bake in wrong assumptions and over-fit to conventional patterns."*

**Response:** Agreed — these are **priors, not proof.** Their value is (1) catching
obvious attention leaks *before* spending build budget, and (2) generating **specific,
falsifiable hypotheses** to test on day one (e.g. "proof at §3 will be seen by >70% of
sessions"). We instrument real heatmaps + scroll maps at launch and a moderated
5-user eye-tracking study within 30 days, then correct. Predictions are the starting
line, not the finish.
**Resolution:** Use predictions to de-risk layout; commit to real measurement in the
[Conversion Optimization](07-conversion-optimization.md) plan. Approved.
