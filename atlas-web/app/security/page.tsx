import type { Metadata } from "next";
import { ShieldCheck, Lock, KeyRound, Eye, Server, Accessibility } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/primitives/section";
import { PageHeader } from "@/components/primitives/page-header";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/shared/cta-button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = buildMetadata({
  title: "Security & Trust",
  description:
    "How Atlas handles your data, access, and governance. SOC 2 Type II, deploys in your cloud, SSO/RBAC, full audit trail, and your data is never used to train shared models.",
  path: "/security",
});

const groups = [
  {
    icon: ShieldCheck,
    title: "Certifications",
    items: [
      "SOC 2 Type II — full report available under NDA",
      "HIPAA supported for healthcare deployments",
      "ISO 27001 — roadmap available on request",
    ],
  },
  {
    icon: Lock,
    title: "Your data stays yours",
    items: [
      "Never used to train shared or public models",
      "Deploy in your own cloud (VPC) or in Atlas's environment",
      "Clear retention and deletion controls; remove your data on request",
    ],
  },
  {
    icon: KeyRound,
    title: "Access & governance",
    items: [
      "Single sign-on (SSO) and role-based access control (RBAC)",
      "Complete, exportable audit trail on every AI action",
      "Least-privilege by default; your admins control permissions",
    ],
  },
  {
    icon: Eye,
    title: "AI safety & control",
    items: [
      "Human-in-the-loop by default — you decide what needs a person",
      "Accuracy targets set and monitored per workflow",
      "Low-confidence cases escalate to your team; every action reversible",
    ],
  },
  {
    icon: Server,
    title: "Reliability",
    items: [
      "Availability targets with monitoring on every workflow",
      "Defined incident response and status communications",
    ],
  },
  {
    icon: Accessibility,
    title: "Accessible by design",
    items: ["WCAG 2.2 AA on customer-facing surfaces", "VPAT available for procurement review"],
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHeader eyebrow="Security & Trust" title="Built for the people who have to say yes to the risk.">
        If you&apos;re the one signing off on security, this page is for you. No marketing —
        just how Atlas handles your data, your access, and your governance.
      </PageHeader>

      <Section width="content">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <Reveal key={g.title} delay={(i % 3) * 0.06}>
                <div className="flex h-full flex-col rounded-lg border border-line-subtle bg-surface-raised p-6">
                  <Icon className="size-6 text-brand-600 dark:text-brand-300" aria-hidden />
                  <h2 className="mt-4 text-heading-4 font-semibold text-ink">{g.title}</h2>
                  <ul className="mt-3 flex flex-col gap-2">
                    {g.items.map((it) => (
                      <li key={it} className="text-body-sm text-ink-secondary">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-start gap-4 rounded-xl border border-line-subtle bg-surface-subtle p-8">
            <Badge variant="success">
              <ShieldCheck className="size-3.5" aria-hidden /> Enterprise-ready
            </Badge>
            <h2 className="text-heading-3 font-semibold text-ink">
              Everything your security team needs, in one file.
            </h2>
            <p className="max-w-2xl text-body-md text-ink-secondary">
              Certifications, data-flow diagrams, subprocessor list, and our security
              whitepaper — ready for your diligence.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" variant="secondary">
                <a href="mailto:security@atlas.com?subject=Atlas%20trust%20packet%20request">
                  Request the trust packet
                </a>
              </Button>
              <CtaButton location="security" size="lg" label="Book a technical call" />
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
