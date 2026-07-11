import * as React from "react";
import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";

/** PageHeader — consistent top-of-page hero for interior pages. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Section width="content" className="pt-16 md:pt-20">
      <div className="max-w-3xl">
        <Reveal>
          {eyebrow && (
            <p className="mb-3 text-overline uppercase text-brand-600 dark:text-brand-300">
              {eyebrow}
            </p>
          )}
          <h1 className="text-balance text-heading-1 font-bold tracking-tight text-ink max-md:text-heading-2">
            {title}
          </h1>
        </Reveal>
        {children && (
          <Reveal delay={0.08}>
            <div className="mt-6 text-body-lg text-ink-secondary">{children}</div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
