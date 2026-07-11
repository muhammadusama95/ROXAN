import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/primitives/section";
import { PageHeader } from "@/components/primitives/page-header";
import { Reveal } from "@/components/motion/reveal";
import { Metric } from "@/components/motion/metric";
import { ClosingCTA } from "@/components/sections/closing-cta";
import { Badge } from "@/components/ui/badge";
import { getCaseStudies } from "@/lib/content";

export const metadata: Metadata = buildMetadata({
  title: "Results",
  description:
    "Proof in dollars and hours. Every Atlas result is tied to a workflow, a baseline, and a timeline you can scrutinize.",
  path: "/results",
});

export default function ResultsPage() {
  const studies = getCaseStudies();
  return (
    <>
      <PageHeader eyebrow="Results" title="Proof, in dollars and hours.">
        We don&apos;t publish vanity metrics. Every result below is tied to a workflow, a
        baseline, and a timeline you can scrutinize.
      </PageHeader>

      <Section width="content">
        <div className="flex flex-col gap-6">
          {studies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <article className="rounded-xl border border-line-subtle bg-surface-raised p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="brand">{c.workflow}</Badge>
                  {c.verified === false && (
                    <Badge variant="warning">Illustrative — pending verification</Badge>
                  )}
                </div>
                <h2 className="mt-4 text-heading-3 font-semibold text-ink">{c.headlineResult}</h2>
                <p className="mt-3 max-w-3xl text-body-md text-ink-secondary">{c.context}</p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="tabular block text-metric-sm font-bold text-ink">
                        {m.value}
                      </span>
                      <span className="mt-1 block text-body-sm text-ink-secondary">{m.label}</span>
                    </div>
                  ))}
                </div>

                <figure className="mt-8 border-l-2 border-brand-200 pl-5 dark:border-brand-800">
                  <blockquote className="text-pretty text-body-lg text-ink">
                    “{c.testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-3 text-body-sm text-ink-secondary">
                    — {c.testimonial.role}, {c.testimonial.company}
                  </figcaption>
                </figure>

                <Link
                  href="/book"
                  className="mt-6 inline-flex items-center gap-1.5 text-body-md font-medium text-ink-link hover:underline"
                >
                  Size the savings on your workflow <ArrowRight className="size-4" aria-hidden />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-3xl text-body-sm text-ink-muted">
            Where a customer can&apos;t be named, we share the full baseline, method, and
            results on a call — and connect you with a reference at the right stage. Specific
            and verifiable beats vague and named.
          </p>
        </Reveal>
      </Section>

      <ClosingCTA />
    </>
  );
}
