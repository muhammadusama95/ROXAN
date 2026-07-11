/**
 * Content types — the contract between the UI and the content source.
 * The UI imports these types and the getters in ./index; it never hard-codes
 * copy. To move to a headless CMS, implement ./cms.ts returning these shapes
 * and switch the export in ./index. Nothing in components/ changes.
 */

export interface Metric {
  value: string; // display string, e.g. "38%" — kept as string for units
  label: string;
  /** Optional numeric for count-up animation; falls back to no animation. */
  countTo?: number;
  suffix?: string;
  prefix?: string;
  verified?: boolean; // false = illustrative placeholder (copy/00-README)
}

export interface Step {
  n: number;
  title: string;
  body: string;
}

export interface MatrixRow {
  label: string;
  // per column: true | false | "partial"
  consultancy: boolean | "partial";
  pointTools: boolean | "partial";
  buildIt: boolean | "partial";
  atlas: boolean | "partial";
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  verified?: boolean;
}

export interface CaseStudy {
  slug: string;
  vertical: string;
  workflow: string;
  headlineResult: string;
  context: string;
  metrics: Metric[];
  testimonial: Testimonial;
  verified?: boolean;
}

export interface Vertical {
  slug: string;
  name: string;
  hero: { headline: string; sub: string };
  problem: string;
  metrics: Metric[];
  how: string;
  fit: string;
  caseStudySlug?: string;
}
