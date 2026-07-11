# Icons, Illustration & Photography

Visual assets are the biggest risk to a trust-first brand — the fastest way to look
like hype is a cheesy AI illustration or a stock photo of people high-fiving. This
direction keeps every asset **credible, restrained, and in service of comprehension.**

---

## ICONOGRAPHY

### Style
- **Line icons, 2px stroke, geometric, rounded joins.** Consistent, calm, legible at
  small sizes. Not filled (filled reads heavier/consumer), not hand-drawn.
- Optical consistency: designed on a **24×24 grid**, 2px keyline padding, 2px stroke.
- One family, one weight throughout. No mixing icon sets.

### Recommended set
- **Lucide** (open-source, MIT, huge coverage, 2px geometric line style) or
  **Phosphor** (regular weight). Both self-hostable, license-clean.
- Custom icons only for concepts the set lacks (e.g. an "AI-run workflow" glyph),
  drawn to match the same grid/stroke.

### Sizes
| Token | Size | Use |
|---|---|---|
| `icon-sm` | 16px | Inline with `body-sm`, dense UI |
| `icon-md` | 20px | **Default** — buttons, inputs, list items |
| `icon-lg` | 24px | Nav, section markers |
| `icon-xl` | 32–40px | Feature/step markers, empty states |

### Usage rules
- Icons **support text, rarely replace it.** Icon-only controls carry `aria-label`.
- Color inherits text color (`currentColor`); semantic icons take semantic colors
  (success check = `green-600`) always paired with text.
- Stroke weight stays 2px at all sizes (adjust grid, not weight).
- No emoji as UI icons. No multicolor/3D icons.
- Meaning never conveyed by icon shape alone for critical info (matrix, status) — pair
  with a text label.

---

## ILLUSTRATION DIRECTION

### The stance: minimal, abstract, structural — or none at all
For this buyer, **a clear diagram beats a decorative illustration every time.** We do
not use character illustrations, mascots, blobs, or "friendly AI robot" art.

### Where illustration IS used
1. **Process / workflow diagrams** — the 90-day method, "how a workflow becomes an
   AI-run process," AI-vs-human split. Clean, schematic, built from the same geometric
   language as the icons: nodes, connectors, clear labels. These *explain*, and are the
   primary "illustration" on the site.
2. **Data-driven visuals** — baseline-vs-result charts, ROI outputs. The chart *is* the
   art (see [data-viz palette](01-color.md)).
3. **Abstract structural motifs** (very sparingly) — subtle geometric line patterns
   evoking systems/connection, used as quiet backdrop texture at low contrast, never
   competing with content.

### Style rules for diagrams/illustration
- Line-based, geometric, aligned to the grid, 2px stroke to match icons.
- Palette: neutrals + a single `blue-600` accent for the "Atlas" element; `green-600`
  only for value/output. No rainbow, no gradients-as-decoration.
- Flat, precise, technical — like an engineering schematic, not marketing art.
- Every diagram must be **explainable in one sentence**; if it's ambiguous, it's a
  decoration and gets cut.
- Fully labelled with real text (not lorem shapes) and accessible descriptions.

### What we never use
- ❌ 3D-rendered robots, brains, glowing orbs, "AI" clichés.
- ❌ Cartoon characters / mascots / isometric people scenes.
- ❌ Gradient blobs, aurora backgrounds, generic "tech" swooshes.
- ❌ Decorative illustration with no explanatory purpose.

---

## PHOTOGRAPHY DIRECTION

### The stance: real, documentary, restrained — used only when it adds truth
Photography's job is to signal **real operations and real people**, not to decorate.
Bad stock photography actively *lowers* trust with this buyer. When in doubt, use fewer,
better images — or a diagram instead.

### Where photography IS used
1. **Leadership / team** (Company page) — real, professional, natural-light portraits
   of the actual people. Consistent framing, neutral backgrounds, direct and human
   (competent, approachable — not stiff corporate, not quirky).
2. **Customer / testimonial** — real operators where permitted (headshot or
   environment). A real face from a peer company is powerful proof.
3. **Operational context** (sparingly) — authentic environments (a real ops floor,
   real screens) if we have licensed, genuine imagery. Never generic "office people."

### Treatment
- **Natural, true-to-life color**; light, restrained grade consistent across the site.
  No heavy filters, no duotone gimmicks (a subtle brand-tint overlay is acceptable only
  if it stays realistic).
- Real depth and texture; avoid over-retouched, plastic stock look.
- Consistent aspect ratios and crop discipline; subjects at consistent eye-line.
- People look like actual operators (varied, real, mid-career professionals), not
  model-agency "diverse team pointing at a laptop."

### What we never use
- ❌ Generic stock: handshakes, high-fives, headset call-center smiles, glowing
  server rooms, hands typing on holograms.
- ❌ Staged "diversity" clichés or fake-candid laughter.
- ❌ Any image we couldn't caption truthfully ("this is our actual customer/team").

### Accessibility
- Meaningful images get descriptive `alt`; decorative images marked null (empty alt).
- Text is **never** baked into images (breaks zoom, translation, screen readers, and
  responsive reflow) — text stays as live text over/beside imagery.
- Sufficient contrast for any text overlaid on photography (scrim/overlay if needed).

---

## Asset governance

- Prefer **SVG** for icons/diagrams (crisp, tiny, themeable, accessible).
- Photography optimized + responsive (multiple sizes), lazy-loaded below the fold —
  never let a heavy hero image delay the headline/CTA ([performance = trust](09-accessibility-responsive.md)).
- One source of truth for icons/diagrams in the design library; no one-off assets.

---

## Challenge & Resolution

**Objection:** *"A site with almost no illustration and minimal photography risks
feeling sparse, corporate, and cold — competitors' rich, illustrated pages feel more
'AI-forward' and engaging. Are we too austere?"*

**Response:** "AI-forward" illustration (glowing brains, robot mascots, gradient orbs)
is exactly the hype aesthetic our buyer has learned to distrust — it signals demo, not
production. Engagement for this audience comes from **proof, clear diagrams, and real
faces**, not decorative art. Austerity here reads as confidence and substance. The
workflow diagrams and data-viz give us plenty of distinctive, *meaningful* visual
identity without a single cliché.
**Resolution:** Hold the restrained direction; invest in excellent diagrams + real
photography over decorative illustration. Approved.
