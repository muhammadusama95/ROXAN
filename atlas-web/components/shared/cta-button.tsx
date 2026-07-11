"use client";

import * as React from "react";
import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";
import { PRIMARY_CTA } from "@/lib/site";
import { track } from "@/lib/analytics";

/**
 * CtaButton — the primary "Book a discovery call" action. Wraps Button as a
 * Link, fires the analytics event with its placement, and enforces the single
 * canonical label/href. Every CTA on the site routes through here.
 */
export function CtaButton({
  location,
  label = PRIMARY_CTA.label,
  href = PRIMARY_CTA.href,
  size = "lg",
  variant = "primary",
  className,
}: {
  location: string;
  label?: string;
  href?: string;
  size?: ButtonProps["size"];
  variant?: ButtonProps["variant"];
  className?: string;
}) {
  return (
    <Button
      asChild
      size={size}
      variant={variant}
      className={className}
    >
      <Link
        href={href}
        aria-label={label === PRIMARY_CTA.label ? PRIMARY_CTA.ariaLabel : label}
        onClick={() => track("cta_click", { location, label })}
      >
        {label}
      </Link>
    </Button>
  );
}
