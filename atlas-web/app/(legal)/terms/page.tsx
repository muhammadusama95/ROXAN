import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/primitives/page-header";
import { Section } from "@/components/primitives/section";

export const metadata: Metadata = buildMetadata({
  title: "Terms",
  description: "The terms governing use of this website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms of use." />
      <Section width="narrow">
        <p className="text-body-md text-ink-secondary">
          ⟦Replace with your reviewed terms of use before launch.⟧
        </p>
      </Section>
    </>
  );
}
