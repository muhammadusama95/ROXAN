import * as React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { footerNav, siteConfig } from "@/lib/site";
import { CtaButton } from "@/components/shared/cta-button";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line-subtle bg-surface-subtle" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-content px-6 py-16 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="text-heading-4 font-bold text-ink">{siteConfig.name}</p>
            <p className="mt-2 max-w-xs text-body-sm text-ink-secondary">{siteConfig.tagline}</p>
            <div className="mt-6">
              <CtaButton location="footer" size="md" />
            </div>
          </div>

          <FooterCol title="Product" links={footerNav.product} />
          <FooterCol title="Company" links={footerNav.company} />
          <FooterCol title="Trust" links={footerNav.trust} />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line-subtle pt-8 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2 text-caption text-ink-secondary">
            <ShieldCheck className="size-4 text-success" aria-hidden />
            SOC 2 Type II · Your data is never used to train shared models · Deploys in your cloud or ours.
          </p>
          <p className="text-caption text-ink-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-label font-semibold text-ink">{title}</p>
      <ul className="mt-4 flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-body-sm text-ink-secondary transition-colors hover:text-ink">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
