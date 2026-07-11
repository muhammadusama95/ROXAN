import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/primitives/section";
import { PageHeader } from "@/components/primitives/page-header";
import { ROIEstimator } from "@/components/forms/roi-estimator";

export const metadata: Metadata = buildMetadata({
  title: "ROI estimator",
  description:
    "Answer three questions and see a conservative estimate of what an AI-run version of one workflow could save. A starting point to pressure-test on a call.",
  path: "/roi-estimator",
});

export default function RoiEstimatorPage() {
  return (
    <>
      <PageHeader eyebrow="ROI estimator" title="Size the savings on one workflow.">
        Answer a few questions and we&apos;ll show a conservative estimate of what an AI-run
        version of one workflow could save. It&apos;s a starting point — we&apos;ll
        pressure-test it together on a call.
      </PageHeader>
      <Section width="content">
        <ROIEstimator />
      </Section>
    </>
  );
}
