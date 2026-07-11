"use client";

import * as React from "react";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Wire to your error monitor (Sentry, etc.) here.
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <Section width="narrow" className="pt-20 text-center">
      <h1 className="text-heading-1 font-bold text-ink">Something broke on our side.</h1>
      <p className="mt-4 text-body-lg text-ink-secondary">
        We&apos;re on it. Try again in a moment, or reach us at{" "}
        <a className="text-ink-link underline" href="mailto:hello@atlas.com">
          hello@atlas.com
        </a>
        .
      </p>
      <div className="mt-8 flex justify-center">
        <Button size="lg" onClick={reset}>
          Try again
        </Button>
      </div>
    </Section>
  );
}
