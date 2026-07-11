import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/primitives/section";
import { Metric } from "@/components/motion/metric";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { getHomeProof } from "@/lib/content";

/**
 * ProofBand — the conversion engine. Placed high (§3) so ~75% of sessions see
 * it before scroll drop-off (ux/05). Stats stack biggest-first on mobile.
 */
export function ProofBand() {
  const proof = getHomeProof();
  return (
    <Section width="wide">
      <SectionHeading eyebrow="Proof" title="Results, not pilots." />
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {proof.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.08}>
            <Card className="h-full">
              <Metric metric={m} />
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <figure className="mt-10 max-w-3xl">
          <blockquote className="text-pretty text-heading-3 font-medium text-ink">
            “We processed the same claim volume with a third fewer hours — and my team
            stopped dreading Mondays.”
          </blockquote>
          <figcaption className="mt-4 text-body-sm text-ink-secondary">
            — COO, $600M US insurer
          </figcaption>
        </figure>
      </Reveal>

      <Reveal delay={0.16}>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/results"
            className="inline-flex items-center gap-1.5 text-body-md font-medium text-ink-link hover:underline"
          >
            Read the full case study <ArrowRight className="size-4" aria-hidden />
          </Link>
          <span className="hidden text-ink-muted sm:inline" aria-hidden>
            ·
          </span>
          <Link
            href="/roi-estimator"
            className="inline-flex items-center gap-1.5 text-body-md font-medium text-ink-link hover:underline"
          >
            Size the savings on your workflow <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
