import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/primitives/page-header";
import { Section } from "@/components/primitives/section";

export const metadata: Metadata = buildMetadata({
  title: "Accessibility",
  description:
    "Atlas conforms to WCAG 2.2 AA on customer-facing surfaces. A VPAT is available for procurement review.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader eyebrow="Accessibility" title="Accessibility statement." />
      <Section width="narrow">
        <div className="flex flex-col gap-4 text-body-md text-ink-secondary">
          <p>
            Atlas is committed to WCAG 2.2 Level AA conformance across customer-facing
            surfaces. We build accessibility into our design tokens and components rather than
            retrofitting it.
          </p>
          <p>
            A VPAT (Voluntary Product Accessibility Template) is available for your procurement
            review. If you encounter an accessibility barrier, email{" "}
            <a className="text-ink-link underline" href="mailto:accessibility@atlas.com">
              accessibility@atlas.com
            </a>{" "}
            and we&apos;ll respond within two business days.
          </p>
        </div>
      </Section>
    </>
  );
}
