import * as React from "react";
import { Section, SectionHeading } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { ComparisonMatrix } from "@/components/shared/comparison-matrix";
import { getMatrix } from "@/lib/content";

/** Why Atlas — win the comparison the buyer is already running. copy/01 §5. */
export function WhyAtlas() {
  const rows = getMatrix();
  return (
    <Section width="wide">
      <SectionHeading
        eyebrow="Why Atlas"
        title="Consultants leave slides. Tools leave you to integrate. Atlas ships."
      >
        You&apos;re already weighing your options. Here&apos;s the honest comparison.
      </SectionHeading>
      <Reveal delay={0.08} className="mt-10">
        <ComparisonMatrix rows={rows} />
      </Reveal>
    </Section>
  );
}
