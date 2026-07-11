/**
 * Site-wide configuration: canonical URL, nav, and the single CTA definition.
 * The primary CTA label lives here ONCE so it is identical on every surface
 * (design/04-buttons.md + copy/10-microcopy.md: one label for one action).
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://atlas.com"
).replace(/\/$/, "");

export const siteConfig = {
  name: "Atlas",
  tagline: "Scale operations without scaling headcount.",
  description:
    "Atlas turns your highest-volume workflows into AI-run processes — in production in 90 days, with the savings proven before you scale.",
  url: SITE_URL,
  ogImage: `${SITE_URL}/opengraph-image`,
  contactEmail: "hello@atlas.com",
} as const;

/** The one primary action, everywhere. */
export const PRIMARY_CTA = {
  label: "Book a discovery call",
  href: "/book",
  ariaLabel: "Book a 30-minute discovery call",
} as const;

export const primaryNav = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Results", href: "/results" },
  { label: "Security & Trust", href: "/security" },
  { label: "Company", href: "/company" },
] as const;

export const footerNav = {
  product: [
    { label: "How it works", href: "/how-it-works" },
    { label: "Results", href: "/results" },
    { label: "Security & Trust", href: "/security" },
    { label: "ROI estimator", href: "/roi-estimator" },
  ],
  company: [
    { label: "About", href: "/company" },
    { label: "Careers", href: "/company#careers" },
    { label: "Contact", href: `mailto:hello@atlas.com` },
  ],
  trust: [
    { label: "Security summary", href: "/security" },
    { label: "Accessibility", href: "/accessibility" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} as const;

/** Verticals drive the /solutions/[vertical] landers and generateStaticParams. */
export const verticals = ["insurance", "healthcare-rcm"] as const;
export type VerticalSlug = (typeof verticals)[number];
