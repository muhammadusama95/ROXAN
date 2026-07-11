import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/primitives/section";
import { PageHeader } from "@/components/primitives/page-header";
import { Reveal } from "@/components/motion/reveal";
import { Faq } from "@/components/sections/faq";
import { ClosingCTA } from "@/components/sections/closing-cta";
import { Card, CardTitle, CardBody } from "@/components/ui/card";

export const metadata: Metadata = buildMetadata({
  title: "How it works",
  description:
    "A clear, four-stage method that puts one high-volume workflow into production in 90 days — measured against a baseline you agree to up front.",
  path: "/how-it-works",
});

const stages = [
  {
    label: "Weeks 1–2",
    title: "Map & size",
    body: "We sit with your team and pick one high-volume workflow where the math is clear. We map how it runs today and baseline its real cost — hours, error rates, cost per transaction. If the numbers don't support a project, we tell you now, not in month three.",
  },
  {
    label: "Weeks 3–10",
    title: "Deploy",
    body: "We build and deploy the AI-run process into your environment. Your team stays in the loop on every decision that matters. We integrate with the systems you already run — your ERP, your CRM, your ticketing — so nothing gets ripped out.",
  },
  {
    label: "Weeks 10–12",
    title: "Prove",
    body: "We run the new process against the baseline from Stage 1 and show you the difference in dollars and hours. You see the savings before you decide to scale. If we didn't hit the agreed target, that's on us.",
  },
  {
    label: "Ongoing",
    title: "Scale & compound",
    body: "With one workflow proven, the next is faster and cheaper — the integrations, governance, and playbook are already in place. Most teams go from one workflow to a portfolio within the first year.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader eyebrow="How it works" title="How a workflow becomes an AI-run process in 90 days.">
        No black box. No 18-month program. A clear, four-stage method you can follow — and
        hold us to.
      </PageHeader>

      <Section width="content">
        <ol className="grid gap-6 md:grid-cols-2">
          {stages.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-lg border border-line-subtle bg-surface-raised p-6">
                <p className="text-overline uppercase text-brand-600 dark:text-brand-300">{s.label}</p>
                <h2 className="mt-2 text-heading-3 font-semibold text-ink">
                  {i + 1}. {s.title}
                </h2>
                <p className="mt-3 text-body-md text-ink-secondary">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="subtle" width="content">
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal>
            <SectionHeading title="AI does the volume. Your people keep the judgment.">
              Atlas takes on the high-volume, repetitive work that burns out good people — the
              reading, sorting, checking, and routing. Your team handles exceptions, judgment
              calls, and the decisions that should never be automated. Every AI action is
              logged, reviewable, and reversible. You&apos;re never handing control to a black
              box.
            </SectionHeading>
          </Reveal>
          <Reveal delay={0.08}>
            <Card>
              <CardTitle>We prove the savings before you scale.</CardTitle>
              <CardBody className="mt-3">
                We agree on a success metric before Stage 1. If the first workflow doesn&apos;t
                hit it, you don&apos;t pay to scale to the next one. We&apos;d rather turn down a
                project we can&apos;t move the needle on than sell you a number we can&apos;t hit.
              </CardBody>
              <ul className="mt-4 flex flex-col gap-2">
                {[
                  "Deploys in your cloud or ours",
                  "Human-in-the-loop by default",
                  "Full audit trail on every action",
                ].map((x) => (
                  <li key={x} className="flex items-center gap-2 text-body-sm text-ink-secondary">
                    <Check className="size-4 text-success" aria-hidden /> {x}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Faq />
      <ClosingCTA />
    </>
  );
}
