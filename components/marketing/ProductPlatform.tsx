"use client";

import { ProductCard } from "@/components/marketing/ProductCard";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { SectionHeading } from "@/components/marketing/SectionHeading";
import { flagshipProduct } from "@/config/products";
import { ctaCopy, getInsightUrl } from "@/config/site";
import { GET_STARTED_LINKS } from "@/lib/attribution";

export function ProductPlatform() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-24 px-5 pt-4 pb-16 sm:px-8 sm:pt-6 sm:pb-20 lg:pt-8 lg:pb-24"
    >
      <SectionHeading
        headingId="products-heading"
        heading="RiseCurrent Insight"
        supporting="The flagship product for home-service businesses that want evidence-backed website growth assessments and actionable recommendations."
      />

      <div className="mt-10">
        <ProductCard product={flagshipProduct} featured />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
        <ButtonLink
          href={getInsightUrl("/analyze")}
          trackEvent="cta_insight_click"
          className="w-full sm:w-auto"
        >
          {ctaCopy.insight}
        </ButtonLink>
        <ButtonLink
          href={GET_STARTED_LINKS.direct.href}
          variant="ghost"
          trackEvent="cta_get_started_click"
          trackContext={GET_STARTED_LINKS.direct}
          className="w-full sm:w-auto"
        >
          {ctaCopy.getStarted}
        </ButtonLink>
      </div>

      <p className="mt-6 max-w-2xl text-sm leading-6 text-ink/70">
        Prefer a conversation? Personalized assistance is available as a
        service relationship — not a separate named software product. Request a
        consultation and we&apos;ll follow up based on what you share.
      </p>
    </section>
  );
}
