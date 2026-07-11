import type {
  Metric,
  Step,
  MatrixRow,
  Faq,
  CaseStudy,
  Vertical,
} from "./types";

/**
 * LOCAL content source (CMS_PROVIDER=local).
 * ⚠️ Every figure marked `verified: false` is an ILLUSTRATIVE PLACEHOLDER and
 * MUST be replaced with audited data before publish (copy/00-README.md).
 *
 * CMS swap point: to source from a headless CMS, implement getters in ./cms.ts
 * with identical signatures and re-export them below behind the CMS_PROVIDER env.
 */

export const homeProof: Metric[] = [
  { value: "38%", label: "lower cost-to-serve on the first workflow", countTo: 38, suffix: "%", verified: false },
  { value: "90 days", label: "from kickoff to running in production", verified: true },
  { value: "4,000+", label: "hours returned to the team each quarter", countTo: 4000, prefix: "", suffix: "+", verified: false },
];

export const howItWorksSteps: Step[] = [
  {
    n: 1,
    title: "Map & size",
    body: "We pick one high-volume workflow with you and baseline what it costs to run today. No baseline, no project — the number has to be real.",
  },
  {
    n: 2,
    title: "Deploy & prove",
    body: "We put the AI-run process into production and measure it against that baseline. You see the savings before you commit to more.",
  },
  {
    n: 3,
    title: "Scale & compound",
    body: "Once it's proven, we expand to the next workflow — faster and cheaper each time, because the foundation is already built.",
  },
];

export const whyAtlasMatrix: MatrixRow[] = [
  { label: "Owns the outcome", consultancy: true, pointTools: false, buildIt: true, atlas: true },
  { label: "In production in 90 days", consultancy: false, pointTools: true, buildIt: false, atlas: true },
  { label: "Compounds over time", consultancy: false, pointTools: false, buildIt: true, atlas: true },
  { label: "Handles judgment, not just rules", consultancy: true, pointTools: "partial", buildIt: "partial", atlas: true },
  { label: "Governed, secure, auditable", consultancy: true, pointTools: false, buildIt: "partial", atlas: true },
];

export const fitFor: string[] = [
  "You run high-volume, repeatable operations",
  "You're under real pressure on cost or margin",
  "You've tried AI and want the outcome — without the hype",
];

export const fitNotFor: string[] = [
  "You want a low-cost copilot for individuals, not a re-engineered process",
  "Your work is bespoke, with no repeatable volume",
  "You want to build it in-house and just need tooling",
];

export const faqs: Faq[] = [
  {
    question: "How is this different from hiring a consultancy?",
    answer:
      "Consultancies hand you recommendations and a bespoke build you then have to maintain. Atlas hands you a running process — in production in 90 days, not 12 to 18 months — and what we leave behind is software that keeps working and gets cheaper to extend, not a slide deck.",
  },
  {
    question: "We tried an AI pilot and it never made it to production. Why is this different?",
    answer:
      "Because we start where pilots die: production. We scope one workflow, deploy it into your real environment, and measure it against a baseline you agree to up front. The 90-day timeline and the guarantee exist to force the thing pilots never do — actually ship and prove value.",
  },
  {
    question: "Is this going to replace my team?",
    answer:
      "No. Atlas takes the high-volume, repetitive work that burns people out and pulls them off higher-value tasks. Your team keeps the judgment calls and exceptions. Most customers redeploy the reclaimed hours into work they were always too buried to get to. The goal is more output from the team you have.",
  },
  {
    question: "How do you handle AI mistakes on real work?",
    answer:
      "Human-in-the-loop by default. You decide which decisions require a person, and low-confidence cases escalate to your team automatically instead of being guessed. We set and monitor accuracy targets per workflow, and every action is logged, reviewable, and reversible.",
  },
  {
    question: "Will our security and IT teams approve this?",
    answer:
      "That's who we build for. Atlas deploys in your own cloud if you prefer, uses SSO and role-based access, and keeps a full audit trail. Your data is never used to train shared models. Send your security team our trust packet before the call.",
  },
  {
    question: "What does it cost?",
    answer:
      "Pricing depends on the workflow and the volume, and it's structured around the value we can prove — not a per-seat sticker. On the discovery call we size the savings on one workflow first, so any pricing conversation is grounded in a real number.",
  },
  {
    question: "What if it doesn't work for us?",
    answer:
      "We agree on a success metric before we start. If the first workflow doesn't hit it, you don't pay to scale. And if we don't think we can move the needle for you, we'll tell you on the discovery call rather than take the project.",
  },
  {
    question: "We're mid-sized, not a Fortune 500 — are we too small?",
    answer:
      "If you run high-volume, repeatable operations, size isn't the issue — volume is. Most of our best-fit customers are between $100M and $3B in revenue. If your volume is too low for the savings to justify a deployment, we'll tell you honestly on the call.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "insurer-claims-intake",
    vertical: "insurance",
    workflow: "Claims intake & triage",
    headlineResult: "38% lower cost-to-serve on claims intake, in 90 days",
    context:
      "A US insurer with roughly $600M in revenue was processing record claim volume with a team they couldn't expand fast enough. Overtime was climbing and a previous automation attempt had stalled on anything outside a rigid rule set.",
    metrics: [
      { value: "38%", label: "lower cost per claim", verified: false },
      { value: "6%→2%", label: "rework rate", verified: false },
      { value: "~4,000", label: "adjuster hours returned / quarter", verified: false },
      { value: "90 days", label: "to production", verified: true },
    ],
    testimonial: {
      quote:
        "I'd been burned by an AI project before, so I was skeptical. What sold me was that Atlas insisted on a baseline first. When they came back at day 90, the number was real — and my team was doing more of the work they actually trained for.",
      name: "—",
      role: "COO",
      company: "$600M US insurer",
      verified: false,
    },
    verified: false,
  },
];

export const verticalsContent: Vertical[] = [
  {
    slug: "insurance",
    name: "Insurance & Financial Services",
    hero: {
      headline: "Process more claims without hiring more adjusters.",
      sub: "Atlas puts an AI-run claims workflow into production in 90 days — measured against your current cost per claim, proven before you scale.",
    },
    problem:
      "Claim volume is up. Adjusters are stretched, overtime is climbing, and every new hire takes months to get productive. Rules-based automation handles the easy claims and chokes on everything else — which is most of them.",
    metrics: [
      { value: "38%", label: "lower cost per claim", verified: false },
      { value: "90 days", label: "to production", verified: true },
      { value: "6%→2%", label: "rework rate", verified: false },
    ],
    how: "We baseline your true cost per claim, deploy an AI process that reads, checks, and routes each claim against policy, and escalate judgment calls to adjusters with the context already assembled. Live in 90 days, inside your environment.",
    fit: "Best fit if you process high claim volume and can't hire fast enough.",
    caseStudySlug: "insurer-claims-intake",
  },
  {
    slug: "healthcare-rcm",
    name: "Healthcare Revenue Cycle",
    hero: {
      headline: "Clear the RCM backlog without adding headcount.",
      sub: "Atlas deploys AI-run prior-auth, eligibility, and billing workflows into production in 90 days — proven against your current cost per transaction before you scale.",
    },
    problem:
      "Prior authorizations pile up. Denials rise when work is rushed. You can't hire coders and billers fast enough, and every delay pushes revenue further out. The AI tools you've tried never made it past a pilot.",
    metrics: [
      { value: "faster", label: "prior-auth turnaround", verified: false },
      { value: "90 days", label: "to production", verified: true },
      { value: "fewer", label: "denials", verified: false },
    ],
    how: "We baseline turnaround time and cost per transaction, deploy AI that handles eligibility checks, prior-auth submission, and claim prep, and escalate exceptions to your staff. HIPAA-supported, in your environment, live in 90 days.",
    fit: "Best fit if you run high-volume RCM operations under staffing pressure.",
  },
];

// ── Getters (the stable content API the UI consumes) ─────────────────────────
export const getHomeProof = () => homeProof;
export const getSteps = () => howItWorksSteps;
export const getMatrix = () => whyAtlasMatrix;
export const getFaqs = () => faqs;
export const getCaseStudies = () => caseStudies;
export const getCaseStudy = (slug: string) =>
  caseStudies.find((c) => c.slug === slug);
export const getVerticals = () => verticalsContent;
export const getVertical = (slug: string) =>
  verticalsContent.find((v) => v.slug === slug);
