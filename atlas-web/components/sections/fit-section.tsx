import * as React from "react";
import { Check, Minus } from "lucide-react";
import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { CtaButton } from "@/components/shared/cta-button";
import { fitFor, fitNotFor } from "@/lib/content";

/**
 * FitSection — the honesty multiplier. Public disqualification = trust spike +
 * call-quality protection. Icon + text (never color alone). copy/01 §6.
 */
export function FitSection() {
  return (
    <Section tone="subtle" width="content">
      <Reveal>
        <h2 className="text-heading-2 font-semibold text-ink">
          Atlas isn&apos;t for everyone. Here&apos;s how to tell.
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal delay={0.06}>
          <div className="h-full rounded-lg border border-line-subtle bg-surface p-6">
            <h3 className="text-heading-4 font-semibold text-ink">Atlas is a strong fit if:</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {fitFor.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
                  <span className="sr-only">Yes:</span>
                  <span className="text-body-md text-ink-secondary">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="h-full rounded-lg border border-line-subtle bg-surface p-6">
            <h3 className="text-heading-4 font-semibold text-ink">Atlas is the wrong call if:</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {fitNotFor.map((f) => (
                <li key={f} className="flex gap-3">
                  <Minus className="mt-0.5 size-5 shrink-0 text-ink-muted" aria-hidden />
                  <span className="sr-only">Not a fit:</span>
                  <span className="text-body-md text-ink-secondary">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.16}>
        <div className="mt-8 flex flex-col items-start gap-4">
          <p className="max-w-2xl text-body-lg text-ink">
            Not sure which side you&apos;re on? That&apos;s what the discovery call is for.
            In 30 minutes we&apos;ll map one workflow and tell you honestly whether Atlas is
            worth your time.
          </p>
          <CtaButton location="fit-section" size="lg" />
        </div>
      </Reveal>
    </Section>
  );
}
