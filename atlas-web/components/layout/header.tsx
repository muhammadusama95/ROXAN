"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { primaryNav, PRIMARY_CTA, siteConfig } from "@/lib/site";
import { CtaButton } from "@/components/shared/cta-button";
import { Button } from "@/components/ui/button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const firstLinkRef = React.useRef<HTMLAnchorElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile sheet on route change.
  React.useEffect(() => setOpen(false), [pathname]);

  // Lock body scroll + manage focus while the mobile sheet is open.
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      firstLinkRef.current?.focus();
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-[100] bg-surface/95 backdrop-blur transition-shadow duration-150",
        scrolled ? "shadow-elevation-2" : "border-b border-line-subtle"
      )}
    >
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-6 lg:px-12">
        <Link href="/" className="text-heading-4 font-bold tracking-tight text-ink" aria-label={`${siteConfig.name} — home`}>
          {siteConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {primaryNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-body-sm font-medium transition-colors",
                  active ? "text-ink" : "text-ink-secondary hover:text-ink"
                )}
              >
                {item.label}
                {active && <span className="absolute -bottom-[21px] left-0 h-0.5 w-full bg-action" aria-hidden />}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <CtaButton location="header" size="md" />
        </div>

        <Button
          ref={toggleRef}
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-16 z-[100] h-[calc(100dvh-4rem)] border-t border-line-subtle bg-surface md:hidden"
        >
          <nav className="flex flex-col gap-1 p-6" aria-label="Primary mobile">
            {primaryNav.map((item, i) => (
              <Link
                key={item.href}
                ref={i === 0 ? firstLinkRef : undefined}
                href={item.href}
                className="rounded-md px-2 py-3 text-heading-4 font-medium text-ink hover:bg-surface-subtle"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4">
              <CtaButton location="mobile-menu" size="lg" className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

/** Persistent bottom CTA bar — mobile only, thumb zone (ux/06). */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] border-t border-line-subtle bg-surface/95 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <CtaButton location="mobile-sticky-bar" size="lg" className="w-full" />
    </div>
  );
}

export { PRIMARY_CTA };
