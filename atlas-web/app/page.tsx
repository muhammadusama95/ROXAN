import type { Metadata } from "next";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { getFaqs } from "@/lib/content";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { ProofBand } from "@/components/sections/proof-band";
import { HowItWorksPreview } from "@/components/sections/how-it-works-preview";
import { WhyAtlas } from "@/components/sections/why-atlas";
import { FitSection } from "@/components/sections/fit-section";
import { ClosingCTA } from "@/components/sections/closing-cta";

export const metadata: Metadata = buildMetadata({
  title: "Home",
  description:
    "Atlas turns your highest-volume workflows into AI-run processes — in production in 90 days, with the savings proven before you scale. Book a discovery call.",
  path: "/",
});

export default function HomePage() {
  const faqs = getFaqs();
  return (
    <>
      {/* FAQ structured data feeds rich results from the same content as /how-it-works. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs.slice(0, 5))) }}
      />
      <Hero />
      <Problem />
      <ProofBand />
      <HowItWorksPreview />
      <WhyAtlas />
      <FitSection />
      <ClosingCTA />
    </>
  );
}
