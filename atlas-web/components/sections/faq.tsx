import * as React from "react";
import { Section, SectionHeading } from "@/components/primitives/section";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { getFaqs } from "@/lib/content";

/** FAQ — objection-handling in order of deal-killing power (copy/09). */
export function Faq({ limit }: { limit?: number }) {
  const faqs = limit ? getFaqs().slice(0, limit) : getFaqs();
  return (
    <Section width="narrow" tone="subtle">
      <SectionHeading eyebrow="Questions" title="The questions we get from operators like you." />
      <Accordion type="single" collapsible className="mt-8">
        {faqs.map((f, i) => (
          <AccordionItem key={f.question} value={`faq-${i}`}>
            <AccordionTrigger>{f.question}</AccordionTrigger>
            <AccordionContent>{f.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
