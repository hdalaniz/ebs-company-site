"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand/BrandMark";
import { buttonLinkVariants } from "@/components/marketing/ButtonLink";
import { ctaCopy, site } from "@/config/site";
import { trackGetStartedClicked } from "@/lib/analytics";
import { GET_STARTED_LINKS } from "@/lib/attribution";
import { cn } from "@/lib/cn";

const navLinkClass =
  "text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal";

const primaryLinks = [
  { href: "/products/insight", label: "Insight" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuId = useId();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function closeMenus() {
    window.setTimeout(() => setMobileOpen(false), 0);
  }

  function onGetStartedClick() {
    trackGetStartedClicked(GET_STARTED_LINKS.companyHeader);
    closeMenus();
  }

  return (
    <header className="relative z-20 border-b border-navy/10 bg-white/90 shadow-[0_8px_24px_-18px_rgba(14,36,56,0.35)] backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-5 py-3.5 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label={site.shortName}
          className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal sm:gap-3"
          onClick={closeMenus}
        >
          <BrandMark className="size-8 shrink-0" priority decorative />
          <div className="min-w-0">
            <p className="whitespace-nowrap text-[0.95rem] font-semibold tracking-tight text-ink">
              {site.shortName}
            </p>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:col-start-2 lg:flex"
        >
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                navLinkClass,
                pathname === link.href && "text-ink",
              )}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={closeMenus}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center justify-self-end gap-4 lg:col-start-3 lg:flex">
          <Link
            href={site.getStartedHref}
            className={cn(buttonLinkVariants.primary, "px-4")}
            onClick={onGetStartedClick}
          >
            {ctaCopy.getStarted}
          </Link>
        </div>

        <div className="flex items-center justify-self-end gap-3 lg:hidden">
          <Link
            href={site.getStartedHref}
            className={cn(buttonLinkVariants.primary, "shrink-0 px-3.5")}
            onClick={onGetStartedClick}
          >
            Consult
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg border border-navy/15 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </div>

      <div
        id={mobileMenuId}
        hidden={!mobileOpen}
        className="border-t border-navy/10 bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-7xl space-y-1 px-5 py-4 sm:px-8">
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block min-h-11 rounded-md py-3 text-base text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={closeMenus}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
        <path
          d="M5 5 15 15M15 5 5 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
      <path
        d="M4 6h12M4 10h12M4 14h12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
