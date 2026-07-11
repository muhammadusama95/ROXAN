import * as React from "react";
import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";

/** Problem — PAS mirror. Kept tight (copy/01 §2, on probation for length). */
export function Problem() {
  const points = [
    "Hiring can't keep pace with volume — and headcount is the first thing finance questions.",
    "The automation backlog grows faster than anyone can clear it.",
    "Your last AI pilot stalled between “interesting demo” and “running in production.”",
  ];
  return (
    <Section tone="subtle" width="narrow">
      <Reveal>
        <h2 className="text-balance text-heading-2 font-semibold text-ink">
          You&apos;re being asked to do more with the same team — or less.
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <p className="mt-4 text-body-lg text-ink-secondary">
          The volume keeps climbing. Hiring can&apos;t keep up, and every open role costs
          more than the last. You know which work should be automated — it&apos;s been on
          the list for a year. And the last time you tried AI, it looked promising in a
          demo and never made it into production.
        </p>
      </Reveal>
      <ul className="mt-8 flex flex-col gap-4">
        {points.map((p, i) => (
          <Reveal as="li" key={i} delay={0.08 + i * 0.06} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink-muted" aria-hidden />
            <span className="text-body-md text-ink-secondary">{p}</span>
          </Reveal>
        ))}
      </ul>
      <Reveal delay={0.3}>
        <p className="mt-8 text-body-lg font-medium text-ink">
          That gap — between a promising pilot and a process that actually runs — is
          exactly what Atlas closes.
        </p>
      </Reveal>
    </Section>
  );
}
