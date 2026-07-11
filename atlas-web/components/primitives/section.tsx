import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Section — a full-bleed band with consistent vertical rhythm and an inner
 * container. `width` maps to design/03 container tokens. `tone` swaps surface.
 */
export function Section({
  children,
  className,
  width = "content",
  tone = "base",
  ...props
}: React.ComponentProps<"section"> & {
  width?: "narrow" | "content" | "wide";
  tone?: "base" | "subtle" | "inverse";
}) {
  const toneClass =
    tone === "subtle"
      ? "bg-surface-subtle"
      : tone === "inverse"
        ? "bg-surface-inverse text-ink-inverse"
        : "bg-surface";
  const maxW =
    width === "narrow" ? "max-w-narrow" : width === "wide" ? "max-w-wide" : "max-w-content";

  return (
    <section className={cn("section-y", toneClass, className)} {...props}>
      <div className={cn("mx-auto w-full px-6 lg:px-12", maxW)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-narrow", className)}>
      {eyebrow && (
        <p className="mb-3 text-overline uppercase text-brand-600 dark:text-brand-300">
          {eyebrow}
        </p>
      )}
      <h2 className="text-balance text-heading-2 font-semibold text-ink">{title}</h2>
      {children && <div className="mt-4 text-body-lg text-ink-secondary">{children}</div>}
    </div>
  );
}
