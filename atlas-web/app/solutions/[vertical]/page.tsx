import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getVertical, getVerticals } from "@/lib/content";
import { Section } from "@/components/primitives/section";
import { Reveal } from "@/components/motion/reveal";
import { CtaButton } from "@/components/shared/cta-button";
import { Faq } from "@/components/sections/faq";
import { ClosingCTA } from "@/components/sections/closing-cta";

type Params = { vertical: string };

/** Pre-render every vertical lander at build (fast, SEO-friendly). */
export function generateStaticParams(): Params[] {
  return getVerticals().map((v) => ({ vertical: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { vertical } = await params;
  const v = getVertical(vertical);
  if (!v) return buildMetadata({ title: "Solutions", description: "", noindex: true });
  return buildMetadata({
    title: v.name,
    description: v.hero.sub,
    path: `/solutions/${v.slug}`,
  });
}

export default async function VerticalPage({ params }: { params: Promise<Params> }) {
  const { vertical } = await params;
  const v = getVertical(vertical);
  if (!v) notFound();

  return (
    <>
      <Section width="content" className="pt-16 md:pt-20">
        <div className="max-w-3xl">
          <Reveal>
            <p className="mb-3 text-overline uppercase text-brand-600 dark:text-brand-300">{v.name}</p>
            <h1 className="text-balance text-display-lg font-bold tracking-tight text-ink max-md:text-heading-1">
              {v.hero.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 text-body-lg text-ink-secondary">{v.hero.sub}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaButton location={`vertical-${v.slug}-hero`} size="lg" />
              <Link
                href="/results"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-md border border-line-strong px-6 text-base font-medium text-ink transition-colors hover:bg-surface-subtle"
              >
                See the case study <ArrowRight className="size-5" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="subtle" width="content">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <h2 className="text-heading-2 font-semibold text-ink">The problem</h2>
            <p className="mt-4 text-body-lg text-ink-secondary">{v.problem}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid grid-cols-3 gap-4">
              {v.metrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-line-subtle bg-surface p-4">
                  <span className="tabular block text-metric-sm font-bold text-ink">{m.value}</span>
                  <span className="mt-1 block text-caption text-ink-secondary">{m.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section width="content">
        <div className="max-w-3xl">
          <Reveal>
            <h2 className="text-heading-2 font-semibold text-ink">How it works</h2>
            <p className="mt-4 text-body-lg text-ink-secondary">{v.how}</p>
            <p className="mt-6 text-body-md font-medium text-ink">{v.fit}</p>
          </Reveal>
        </div>
      </Section>

      <Faq limit={5} />
      <ClosingCTA />
    </>
  );
}
