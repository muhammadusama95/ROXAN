import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { CtaButton } from "@/components/shared/cta-button";

/**
 * ClosingCTA — the risk-reversed ask. Buyer wins even if they say no (they
 * leave with a number). Highest-intent converters land here. copy/01 §7.
 */
export function ClosingCTA() {
  return (
    <Section width="content">
      <Reveal>
        <div className="rounded-xl border border-line-subtle bg-surface-subtle p-8 md:p-12">
          <h2 className="max-w-2xl text-balance text-heading-1 font-semibold text-ink max-md:text-heading-2">
            See what one workflow could save you.
          </h2>
          <p className="mt-4 max-w-2xl text-body-lg text-ink-secondary">
            A discovery call is 30 minutes. We&apos;ll map one high-volume workflow, size the
            savings, and tell you honestly if Atlas is a fit. No slide deck, no obligation —
            you&apos;ll leave with a real number whether or not we work together.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaButton location="closing" size="lg" />
            <Link
              href="/roi-estimator"
              className="inline-flex items-center gap-1.5 text-body-md font-medium text-ink-link hover:underline"
            >
              Or size it yourself first <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
