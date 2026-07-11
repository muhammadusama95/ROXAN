import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Section } from "@/components/primitives/section";
import { BookingForm } from "@/components/forms/booking-form";

export const metadata: Metadata = buildMetadata({
  title: "Book a discovery call",
  description:
    "30 minutes. One workflow. A real number to take back to your team. We'll map one workflow, size the savings, and tell you honestly if Atlas is a fit.",
  path: "/book",
});

export default function BookPage() {
  return (
    <Section width="content" className="pt-16 md:pt-20">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-balance text-heading-1 font-bold tracking-tight text-ink max-md:text-heading-2">
            Book your discovery call.
          </h1>
          <p className="mt-4 text-body-lg text-ink-secondary">
            30 minutes. One workflow. A real number to take back to your team.
          </p>

          <h2 className="mt-10 text-heading-4 font-semibold text-ink">Here&apos;s exactly what we&apos;ll do:</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {[
              "We map one workflow — you bring your most painful high-volume process.",
              "We size the savings — a real estimate against your baseline, not a pitch.",
              "We tell you honestly if it's a fit — and if it isn't, we'll say so.",
            ].map((x) => (
              <li key={x} className="flex gap-3 text-body-md text-ink-secondary">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden />
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-body-md text-ink">
            No slide deck. No obligation. You&apos;ll leave with something useful either way.
          </p>

          <div className="mt-8 rounded-lg border border-line-subtle bg-surface-subtle p-5">
            <p className="flex items-center gap-2 text-caption text-ink-secondary">
              <ShieldCheck className="size-4 text-success" aria-hidden />
              SOC 2 Type II · Your data is never used to train shared models
            </p>
            <blockquote className="mt-3 text-body-sm text-ink">
              “Worth the 30 minutes even before we signed anything — we left with a number we
              didn&apos;t have before.” <span className="text-ink-secondary">— VP Operations</span>
            </blockquote>
          </div>
        </div>

        <div className="lg:pl-4">
          <div className="rounded-xl border border-line-subtle bg-surface-raised p-6 md:p-8">
            <BookingForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
