"use client";

import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { brand } from "@/config/brand";
import { ctaCopy, getInsightUrl } from "@/config/site";

/**
 * Representative sample grounded in Insight GrowthAssessmentReport fixture
 * data (phone + form + review findings; prioritizedAction
 * "Make calling your business effortless"). Labeled illustrative only —
 * not a live customer record. Insight does not compute numeric scores;
 * the ring shows opportunities found vs FindingCategory areas reviewed.
 *
 * temporary product preview until the Insight application design is finalized
 */
const ILLUSTRATIVE_ASSESSMENT = {
  areasReviewed: 5,
  opportunitiesFound: 3,
  /** All five Insight FindingCategory values; status from fixture findings. */
  categories: [
    {
      key: "lead-capture",
      label: "Lead capture",
      icon: "phone" as const,
      status: "opportunity" as const,
      statusLabel: "Opportunity",
    },
    {
      key: "conversion",
      label: "Conversion",
      icon: "cursor" as const,
      status: "clear" as const,
      statusLabel: "No issue found",
    },
    {
      key: "trust",
      label: "Trust",
      icon: "shield" as const,
      status: "opportunity" as const,
      statusLabel: "Opportunity",
    },
    {
      key: "local-visibility",
      label: "Local visibility",
      icon: "map" as const,
      status: "clear" as const,
      statusLabel: "No issue found",
    },
    {
      key: "content-clarity",
      label: "Content clarity",
      icon: "doc" as const,
      status: "clear" as const,
      statusLabel: "No issue found",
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
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-6 xl:gap-7">
        <div className="relative z-10 max-w-xl lg:max-w-none">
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

        <div className="relative isolate flex justify-center lg:justify-end">
          {/* Diffused teal mist + faint grid — no photo crop, no hard edge. */}
          <div
            aria-hidden="true"
            className="insight-showcase-ambient pointer-events-none absolute -inset-x-6 -inset-y-8 sm:-inset-x-8 lg:-inset-y-10"
          />

          <div
            role="img"
            aria-label="Illustrative Growth Assessment preview. Not a live customer result."
            className="glass-panel relative z-10 w-full max-w-xl px-4 py-4 pointer-events-none select-none sm:px-5 sm:py-5 lg:max-w-none"
          >
            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <BrandMark className="size-8" />
                <div className="min-w-0">
                  <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-ink uppercase">
                    {brand.productName}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold tracking-tight text-ink">
                    Growth Assessment
                  </p>
                </div>
              </div>
              <p className="inline-flex rounded-full border border-navy/15 bg-white px-2.5 py-1 text-[0.62rem] leading-4 font-semibold tracking-[0.1em] text-ink uppercase">
                Illustrative assessment
              </p>
            </div>

            <div className="mt-4 flex items-center gap-4 sm:gap-5">
              <OpportunityRing
                opportunities={ILLUSTRATIVE_ASSESSMENT.opportunitiesFound}
                areas={ILLUSTRATIVE_ASSESSMENT.areasReviewed}
              />
              <div className="min-w-0">
                <p className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                  Opportunities found
                </p>
                <p className="mt-1 text-sm leading-6 text-ink">
                  across {ILLUSTRATIVE_ASSESSMENT.areasReviewed} areas reviewed
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-2.5">
              {ILLUSTRATIVE_ASSESSMENT.categories.map((category) => (
                <li
                  key={category.key}
                  className="flex items-center gap-3 rounded-xl px-1 py-0.5"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-navy/10 bg-white/50 text-teal">
                    <CategoryGlyph type={category.icon} />
                  </span>
                  <p className="min-w-0 flex-1 text-sm font-semibold text-ink">
                    {category.label}
                  </p>
                  <span
                    className={
                      category.status === "opportunity"
                        ? "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-teal/40 bg-white px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.08em] text-ink uppercase"
                        : "inline-flex shrink-0 rounded-full border border-navy/15 bg-white px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.08em] text-ink uppercase"
                    }
                  >
                    {category.status === "opportunity" ? (
                      <span
                        className="size-1.5 rounded-full bg-teal"
                        aria-hidden="true"
                      />
                    ) : null}
                    {category.statusLabel}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-teal/30 bg-white/55 px-3.5 py-3 sm:px-4">
              <span
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-teal"
                aria-hidden="true"
              >
                <SparkleGlyph />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-ink uppercase">
                  {ILLUSTRATIVE_ASSESSMENT.recommended.label}
                </p>
                <p className="mt-1 text-sm font-semibold leading-5 text-ink">
                  {ILLUSTRATIVE_ASSESSMENT.recommended.title}
                </p>
              </div>
              <span
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-white/70 text-teal-deep"
                aria-hidden="true"
              >
                <CtaArrow />
              </span>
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
  const size = 108;
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(1, opportunities / areas);
  const dash = circumference * progress;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="size-[5.5rem] shrink-0 sm:size-[6.75rem]"
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="rgba(255,255,255,0.42)"
        stroke="rgba(20,48,73,0.1)"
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
        y="46%"
        dominantBaseline="central"
        textAnchor="middle"
        fill="var(--brand-navy)"
        style={{ fontSize: "2rem", fontWeight: 800 }}
      >
        {opportunities}
      </text>
      <text
        x="50%"
        y="66%"
        dominantBaseline="central"
        textAnchor="middle"
        fill="var(--brand-slate)"
        style={{ fontSize: "0.72rem", fontWeight: 600 }}
      >
        {`/ ${areas} areas`}
      </text>
    </svg>
  );
}

function CategoryGlyph({
  type,
}: {
  type: "phone" | "shield" | "map" | "cursor" | "doc";
}) {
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

  if (type === "map") {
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

  if (type === "cursor") {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <path
          d="M4.2 3.2 12 7.4l-3.2.7-.7 3.2L4.2 3.2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path
        d="M4.2 2.8h5.2L11.8 5.2v8H4.2V2.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 2.9V5.2h2.4M5.8 8h4.4M5.8 10.4h4.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SparkleGlyph() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
      <path
        d="M8 2.2 8.9 6.1 12.8 7 8.9 7.9 8 11.8 7.1 7.9 3.2 7l3.9-.9L8 2.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 10.2 12.6 11.8 14.2 12.2 12.6 12.6 12.2 14.2 11.8 12.6 10.2 12.2l1.6-.4.4-1.6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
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
