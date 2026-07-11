import Link from "next/link";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/shared/cta-button";

export default function NotFound() {
  return (
    <Section width="narrow" className="pt-20 text-center">
      <p className="text-overline uppercase text-brand-600 dark:text-brand-300">404</p>
      <h1 className="mt-3 text-heading-1 font-bold text-ink">That page moved or never existed.</h1>
      <p className="mt-4 text-body-lg text-ink-secondary">Here&apos;s the way back.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild variant="secondary" size="lg">
          <Link href="/">Go to homepage</Link>
        </Button>
        <CtaButton location="404" size="lg" />
      </div>
    </Section>
  );
}
