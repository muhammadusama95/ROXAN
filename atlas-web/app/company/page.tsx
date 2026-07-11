import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/primitives/section";
import { PageHeader } from "@/components/primitives/page-header";
import { Reveal } from "@/components/motion/reveal";
import { Card, CardTitle, CardBody } from "@/components/ui/card";
import { ClosingCTA } from "@/components/sections/closing-cta";

export const metadata: Metadata = buildMetadata({
  title: "Company",
  description:
    "Atlas was founded by people who've run operations and shipped AI into production — and got tired of watching good AI die in pilot purgatory.",
  path: "/company",
});

// Replace with real leadership before launch (design/08: real people only).
const leaders = [
  { name: "⟦Founder name⟧", role: "CEO", cred: "Ran operations for a multi-thousand-person enterprise; ⟦verify⟧." },
  { name: "⟦Founder name⟧", role: "CTO", cred: "Shipped AI systems into production at ⟦company⟧; ⟦verify⟧." },
];

export default function CompanyPage() {
  return (
    <>
      <PageHeader eyebrow="Company" title="We've run operations. That's why we built Atlas.">
        Atlas was founded by people who&apos;ve sat in the operator&apos;s chair — and who
        got tired of watching good AI die in pilot purgatory.
      </PageHeader>

      <Section width="narrow">
        <Reveal>
          <SectionHeading title="The next decade of operations won't be run by more headcount." />
        </Reveal>
        <Reveal delay={0.06}>
          <div className="mt-6 flex flex-col gap-4 text-body-lg text-ink-secondary">
            <p>
              For thirty years, the answer to more volume was more people. That math has
              broken: talent is scarce, costs are up, and the work that&apos;s growing fastest
              is the repetitive kind that burns people out.
            </p>
            <p>
              AI can finally take that work — but only if it reaches production, stays
              governed, and proves its value in dollars. Most companies never get past the
              pilot. We built Atlas to close that last, hardest mile: from a promising demo to
              a process that runs, saves, and compounds.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section tone="subtle" width="content">
        <SectionHeading title="The people you'll actually work with." />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {leaders.map((l, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <Card>
                <CardTitle>{l.name}</CardTitle>
                <p className="mt-1 text-body-sm font-medium text-brand-600 dark:text-brand-300">
                  {l.role}
                </p>
                <CardBody className="mt-3">{l.cred}</CardBody>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section width="narrow" id="careers">
        <SectionHeading title="We're hiring operators and builders.">
          If you&apos;ve run operations or shipped AI into production and you&apos;re tired of
          pilots that never land, we should talk.
        </SectionHeading>
        <Reveal delay={0.06}>
          <a
            href="mailto:careers@atlas.com"
            className="mt-6 inline-flex text-body-md font-medium text-ink-link hover:underline"
          >
            See open roles →
          </a>
        </Reveal>
      </Section>

      <ClosingCTA />
    </>
  );
}
