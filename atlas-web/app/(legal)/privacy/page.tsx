import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/primitives/page-header";
import { Section } from "@/components/primitives/section";

export const metadata: Metadata = buildMetadata({
  title: "Privacy",
  description: "How Atlas handles the information you share with us.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy notice." />
      <Section width="narrow">
        <p className="text-body-md text-ink-secondary">
          ⟦Replace with your reviewed privacy policy before launch.⟧ In short: we collect only
          what you submit to book a call (name, work email, company, role), use it solely to
          prepare for and confirm that call, never sell it, and never use your operational data
          to train shared models.
        </p>
      </Section>
    </>
  );
}
