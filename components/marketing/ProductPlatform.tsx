"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { brand } from "@/config/brand";
import { ctaCopy, getInsightUrl } from "@/config/site";

/**
 * Representative sample grounded in Insight e2e / GrowthAssessmentReport
 * fixture data (phone + form + review findings; prioritizedAction title
 * "Make calling your business effortless"). Labeled illustrative only —
 * not a live customer record. Insight does not compute a numeric score;
 * the ring shows opportunities found vs FindingCategory areas reviewed.
 */
const ILLUSTRATIVE_ASSESSMENT = {
  areasReviewed: 5,
  opportunitiesFound: 3,
  categories: [
    {
      key: "lead-capture",
      label: "Lead capture",
      icon: "phone" as const,
      status: "opportunity" as const,
      /** Highest severity among fixture findings in this category (high). */
      attention: 1,
    },
    {
      key: "trust",
      label: "Trust",
      icon: "shield" as const,
      status: "opportunity" as const,
      /** Fixture review finding severity (medium). */
      attention: 0.66,
    },
    {
      key: "local-visibility",
      label: "Local visibility",
      icon: "map" as const,
      status: "clear" as const,
      attention: 0.12,
    },
  ],
  recommended: {
    label: "Recommended next action",
    title: "Make calling your business effortless",
    action:
      "Add a prominent clickable phone number or Call Now action to the homepage, especially for mobile visitors.",
  },
} as const;

export function ProductPlatform() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="relative z-10 max-w-xl">
          <p className="text-[0.6875rem] font-semibold tracking-[0.14em] text-ink uppercase sm:text-xs sm:tracking-[0.16em]">
            RiseCurrent Insight
          </p>
          <span
            aria-hidden="true"
            className="mt-3 block h-0.5 w-10 rounded-full bg-teal"
          />
          <h2
            id="products-heading"
            className="mt-5 max-w-[14ch] text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] font-extrabold tracking-tight text-ink sm:max-w-none sm:leading-[1.1]"
          >
            Turn more website visitors{" "}
            <span className="text-teal-deep whitespace-nowrap">
              into customers.
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-[1.0625rem] leading-7 text-ink sm:text-lg sm:leading-8">
            Discover potential barriers to customer inquiries and know what to
            improve first.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
            <ButtonLink
              href={getInsightUrl("/analyze")}
              trackEvent="cta_insight_click"
              className="hero-cta group w-full min-h-12 gap-2 px-6 py-3.5 text-base shadow-[var(--shadow-cta)] sm:w-auto"
            >
              {ctaCopy.insight}
              <CtaArrow />
            </ButtonLink>
            <Link
              href="/products/insight"
              className="inline-flex min-h-11 items-center justify-center px-1 py-2 text-sm font-semibold text-ink underline decoration-teal/40 underline-offset-4 transition-colors hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
            >
              Learn how Insight works
            </Link>
          </div>
          <p className="mt-4 text-sm leading-6 text-ink">
            Free assessment · No account required.
          </p>
        </div>

        <div className="relative isolate min-h-[22rem] sm:min-h-[24rem]">
          {/* Soft landscape + mist behind the glass card only; feathers into warm. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-3 inset-y-0 overflow-hidden rounded-[1.75rem] sm:-inset-x-4 lg:-right-2 lg:left-0"
          >
            <Image
              src={brand.assets.heroLandscape}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-[78%_32%] opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-warm via-warm/70 to-warm/25" />
            <div className="absolute inset-0 bg-gradient-to-b from-warm/80 via-warm/20 to-warm/90" />
            {/* Feathers a lighter plane under the glass so navy/teal type clears AA. */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 78% 72% at 52% 42%, rgba(255,255,255,0.72) 0%, rgba(246,243,238,0.42) 42%, rgba(246,243,238,0.12) 68%, transparent 82%)",
              }}
            />
          </div>

          {/*
            temporary product preview until the Insight application design is finalized
          */}
          <div
            role="img"
            aria-label="Illustrative Growth Assessment preview. Not a live customer result."
            className="glass-panel relative z-10 mx-auto w-full max-w-md px-5 py-5 pointer-events-none select-none sm:px-6 sm:py-6 lg:ml-auto lg:mr-0"
          >
            <div className="flex items-center gap-2.5">
              <BrandMark className="size-8" />
              <div className="min-w-0">
                <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase">
                  {brand.productName}
                </p>
                <p className="mt-0.5 text-sm font-semibold tracking-tight text-ink">
                  Growth Assessment
                </p>
              </div>
            </div>

            <p className="mt-4 inline-flex rounded-full border border-teal/35 bg-white/55 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-ink uppercase">
              <span className="mr-1.5 size-1.5 self-center rounded-full bg-teal" aria-hidden="true" />
              Illustrative assessment
            </p>

            <div className="mt-5 flex items-center gap-4">
              <OpportunityRing
                opportunities={ILLUSTRATIVE_ASSESSMENT.opportunitiesFound}
                areas={ILLUSTRATIVE_ASSESSMENT.areasReviewed}
              />
              <div className="min-w-0">
                <p className="text-2xl font-bold tracking-tight text-ink tabular-nums">
                  {ILLUSTRATIVE_ASSESSMENT.opportunitiesFound}
                </p>
                <p className="text-sm font-semibold text-ink">
                  opportunities found
                </p>
                <p className="mt-1 text-xs leading-5 text-ink">
                  {ILLUSTRATIVE_ASSESSMENT.areasReviewed} areas reviewed
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-3.5">
              {ILLUSTRATIVE_ASSESSMENT.categories.map((category) => (
                <li key={category.key} className="flex items-center gap-3">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-navy/10 bg-white/55 text-ink">
                    <CategoryGlyph type={category.icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">
                        {category.label}
                      </p>
                      <p className="text-[0.7rem] font-semibold tracking-wide text-ink uppercase">
                        {category.status === "opportunity"
                          ? "Opportunity"
                          : "Clear"}
                      </p>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-navy/10">
                      <div
                        className={
                          category.status === "opportunity"
                            ? "h-full rounded-full bg-teal"
                            : "h-full rounded-full bg-navy/25"
                        }
                        style={{
                          width: `${Math.round(category.attention * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border border-teal/30 bg-white/55 px-3.5 py-3.5 sm:px-4">
              <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-ink uppercase">
                {ILLUSTRATIVE_ASSESSMENT.recommended.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold leading-5 text-ink">
                {ILLUSTRATIVE_ASSESSMENT.recommended.title}
              </p>
              <p className="mt-1.5 text-xs leading-5 text-ink">
                {ILLUSTRATIVE_ASSESSMENT.recommended.action}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OpportunityRing({
  opportunities,
  areas,
}: {
  opportunities: number;
  areas: number;
}) {
  const size = 72;
  const stroke = 6;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, opportunities / areas);
  const dash = circumference * progress;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="shrink-0"
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="rgba(255,255,255,0.35)"
        stroke="rgba(20,48,73,0.12)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--brand-teal)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference - dash}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        className="fill-ink text-[1.15rem] font-bold"
        style={{ fontSize: "1.15rem", fontWeight: 700 }}
      >
        {opportunities}
      </text>
    </svg>
  );
}

function CategoryGlyph({ type }: { type: "phone" | "shield" | "map" }) {
  const className = "size-4";

  if (type === "phone") {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <path
          d="M5.2 2.8h2.1l.7 2.1-1.1 1.1a8.2 8.2 0 0 0 3.1 3.1l1.1-1.1 2.1.7v2.1a1.2 1.2 0 0 1-1.3 1.2A9.7 9.7 0 0 1 2.8 4.1 1.2 1.2 0 0 1 4 2.8Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <path
          d="M8 2.4 12.4 4v3.2c0 2.7-1.8 5.1-4.4 5.9C5.4 12.3 3.6 9.9 3.6 7.2V4L8 2.4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <path
          d="M6.2 7.6 7.5 9l2.5-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        d="M8 13.2s4.2-3.2 4.2-6.2A4.2 4.2 0 0 0 8 2.8 4.2 4.2 0 0 0 3.8 7c0 3 4.2 6.2 4.2 6.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle
        cx="8"
        cy="7"
        r="1.35"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function CtaArrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="cta-arrow size-3.5 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5"
      aria-hidden="true"
    >
      <path
        d="M3.5 8h9M8.5 4.5 12.5 8 8.5 11.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
