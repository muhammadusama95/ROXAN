import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { CtaButton } from "@/components/shared/cta-button";
import { Reveal } from "@/components/motion/reveal";

/**
 * Hero — Z-pattern. Headline states the buyer's job in 6 words; sub loads the
 * two differentiators ("90 days", "proven"); one Primary + one Secondary CTA.
 * copy/01-homepage.md §1.
 */
export function Hero() {
  return (
    <Section width="content" className="pt-16 md:pt-20 lg:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <h1 className="text-balance text-display-lg font-bold tracking-tight text-ink max-md:text-heading-1">
              Scale your operations without scaling headcount.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-xl text-pretty text-body-lg text-ink-secondary">
              Atlas turns your highest-volume workflows into AI-run processes — in
              production in 90 days, with the savings proven before you scale.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton location="hero" size="lg" />
              <Link
                href="/results"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-md border border-line-strong px-6 text-base font-medium text-ink transition-colors hover:bg-surface-subtle"
              >
                See a 90-day deployment
                <ArrowRight className="size-5" aria-hidden />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-8 flex items-center gap-2 text-body-sm text-ink-muted">
              <ShieldCheck className="size-4 text-success" aria-hidden />
              Trusted by operations leaders at companies from $100M to $3B in revenue.
            </p>
          </Reveal>
        </div>

        {/* Hero visual — schematic of a workflow being run by Atlas (design/08:
            diagram over decoration). Placeholder structure; swap for the final SVG. */}
        <Reveal delay={0.12} className="hidden lg:block">
          <div
            className="aspect-[4/3] w-full rounded-xl border border-line-subtle bg-surface-subtle p-6"
            role="img"
            aria-label="Diagram: a high-volume workflow routed through Atlas, with routine items automated and exceptions escalated to a person."
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-caption text-ink-muted">
                <span>Incoming volume</span>
                <span>Atlas</span>
                <span>Your team</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className={
                      i % 3 === 2
                        ? "h-10 rounded-md border border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-950"
                        : "h-10 rounded-md border border-line bg-surface"
                    }
                  />
                ))}
              </div>
              <p className="text-caption text-ink-muted">
                Routine items automated · exceptions escalated with context · every action logged.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
