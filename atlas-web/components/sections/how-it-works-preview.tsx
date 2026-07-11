import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { getSteps } from "@/lib/content";

/** How-it-works preview — the finite plan (StoryBrand), 3 steps. copy/01 §4. */
export function HowItWorksPreview() {
  const steps = getSteps();
  return (
    <Section tone="subtle" width="content">
      <SectionHeading eyebrow="How it works" title="From workflow to production in 90 days.">
        One clear plan. We do the heavy lifting — you approve each step.
      </SectionHeading>

      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal as="li" key={s.n} delay={i * 0.08}>
            <div className="flex h-full flex-col rounded-lg border border-line-subtle bg-surface p-6">
              <span className="tabular flex size-9 items-center justify-center rounded-full bg-brand-50 text-body-sm font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                {s.n}
              </span>
              <h3 className="mt-4 text-heading-4 font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-body-md text-ink-secondary">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal delay={0.1}>
        <p className="mt-8 text-body-sm text-ink-secondary">
          Human-in-the-loop by default. Full audit trail on every action. Works with the
          systems you already run.
        </p>
      </Reveal>
      <Reveal delay={0.14}>
        <Link
          href="/how-it-works"
          className="mt-4 inline-flex items-center gap-1.5 text-body-md font-medium text-ink-link hover:underline"
        >
          See the full method <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Reveal>
    </Section>
  );
}
