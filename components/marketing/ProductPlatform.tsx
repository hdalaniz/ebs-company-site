"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { ProductStatusBadge } from "@/components/marketing/ProductStatusBadge";
import { ctaCopy, getInsightUrl } from "@/config/site";

export function ProductPlatform() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
          RiseCurrent Insight
        </p>
        <ProductStatusBadge status="available" label="Available" />
      </div>
      <h2
        id="products-heading"
        className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[2.15rem]"
      >
        See where your homepage can make the next step clearer.
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-ink/75 sm:text-[1.05rem] sm:leading-8">
        Insight reviews your public homepage for lead-capture, trust, and
        usability gaps — then highlights a clear next action. Free. No account
        required.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
        <ButtonLink
          href={getInsightUrl("/analyze")}
          trackEvent="cta_insight_click"
          className="w-full sm:w-auto"
        >
          {ctaCopy.insight}
        </ButtonLink>
        <Link
          href="/products/insight"
          className="text-sm font-semibold text-ink underline decoration-teal/40 underline-offset-4 hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
        >
          Learn how Insight works
        </Link>
      </div>
    </section>
  );
}
