"use client";

import { ScenicPhoto } from "@/components/brand/ScenicPhoto";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { ProductStatusBadge } from "@/components/marketing/ProductStatusBadge";
import { SpotlightNew } from "@/components/ui/spotlight-new";
import { brand } from "@/config/brand";
import { ctaCopy, getInsightUrl } from "@/config/site";
import { GET_STARTED_LINKS } from "@/lib/attribution";

/**
 * Representative sample grounded in Insight e2e fixture
 * `analyze-success.json` prioritizedAction (phone finding).
 * Labeled sample only — not a live customer record.
 */
const SAMPLE_PRIMARY = {
  label: "Primary opportunity",
  title: "Make calling your business effortless",
  evidence: [
    "No tel: phone link was detected in the homepage HTML.",
    "A plain-text phone number was present without a matching clickable link.",
  ],
  whyItMatters:
    "Without a clickable phone number on the homepage, visitors may have a harder time calling, especially from a phone.",
  homepageImprovement:
    "Add a prominent clickable phone number or Call Now action to the homepage, especially for mobile visitors.",
} as const;

export function InsightHero() {
  return (
    <section className="relative isolate overflow-hidden lg:min-h-[32rem]">
      <ScenicPhoto
        src={brand.assets.heroLandscape}
        alt={brand.photography.heroLandscapeAlt}
        priority
        objectPosition="object-[center_35%]"
      />
      <div className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
        <SpotlightNew duration={16} xOffset={36} />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="max-w-2xl motion-safe:animate-fade-up">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              RiseCurrent Insight
            </p>
            <ProductStatusBadge status="available" label="Available" />
          </div>
          <h1 className="mt-4 text-[2.15rem] leading-[1.12] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
            A free website growth assessment for home-service businesses.
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-7 text-ink/80 sm:text-lg sm:leading-8">
            Insight reviews your public homepage, highlights conversion gaps with
            evidence, and points to a clear next action — without inventing
            scores or revenue promises.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
            <ButtonLink
              href={getInsightUrl("/analyze")}
              className="w-full sm:w-auto"
              trackEvent="cta_insight_click"
            >
              {ctaCopy.insight}
            </ButtonLink>
            <ButtonLink
              href={GET_STARTED_LINKS.direct.href}
              variant="ghost"
              className="w-full sm:w-auto"
              trackEvent="cta_get_started_click"
              trackContext={GET_STARTED_LINKS.direct}
            >
              {ctaCopy.getStarted}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InsightOverview() {
  return (
    <section
      aria-labelledby="insight-overview-heading"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <h2
        id="insight-overview-heading"
        className="max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
      >
        What Insight looks at — and what you receive.
      </h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-ink">
            Public homepage signals
          </h3>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-ink/80 sm:text-base sm:leading-7">
            <li>Lead capture — calls, forms, and clear next steps</li>
            <li>Trust signals — reviews, credentials, proof</li>
            <li>Usability — services, service areas, mobile clarity</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-ink">
            Your results
          </h3>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-ink/80 sm:text-base sm:leading-7">
            <li>A primary opportunity with supporting evidence</li>
            <li>Homepage improvement guidance you can act on</li>
            <li>A path to request personalized assistance</li>
          </ul>
        </div>
      </div>
      <aside className="mt-10 rounded-2xl border border-navy/15 bg-sky/40 px-5 py-5 sm:px-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
          Public-homepage assessment limitation
        </p>
        <p className="mt-3 text-sm leading-6 text-ink/80 sm:text-base sm:leading-7">
          Insight reviews publicly available homepage content. It does not
          access private systems, CRMs, or field-service tools, and it does not
          promise rankings, lead volume, or revenue outcomes.
        </p>
      </aside>
    </section>
  );
}

export function InsightSample() {
  return (
    <section
      aria-labelledby="insight-sample-heading"
      className="section-sky relative overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
          Sample assessment
        </p>
        <h2
          id="insight-sample-heading"
          className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          Representative of a real Insight primary opportunity.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink/75">
          Sample excerpt grounded in Insight&apos;s public assessment format —
          not a live customer record, and not a promise of identical findings
          for every site.
        </p>

        <figure className="ebs-card relative mt-10 overflow-hidden">
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-sky/35 px-5 py-3.5 sm:px-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
              <span className="size-1.5 rounded-full bg-teal" />
              Sample · Primary opportunity
            </span>
            <span className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
              Illustrative only
            </span>
          </figcaption>
          <div className="bg-gradient-to-b from-white to-sky/25 px-5 py-7 sm:px-8 sm:py-9">
            <article className="rounded-2xl border border-border bg-white px-5 py-5 sm:px-6 sm:py-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                {SAMPLE_PRIMARY.label}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                {SAMPLE_PRIMARY.title}
              </h3>
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink">Evidence</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink/75">
                  {SAMPLE_PRIMARY.evidence.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink">Why this matters</p>
                <p className="mt-2 text-sm leading-6 text-ink/75">
                  {SAMPLE_PRIMARY.whyItMatters}
                </p>
              </div>
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink">
                  Homepage improvement
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/75">
                  {SAMPLE_PRIMARY.homepageImprovement}
                </p>
              </div>
            </article>
          </div>
        </figure>
      </div>
    </section>
  );
}

export function InsightFinalCta() {
  return (
    <section
      aria-labelledby="insight-final-cta-heading"
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 motion-safe:origin-center motion-safe:animate-photo-settle">
        <ScenicPhoto
          src={brand.assets.ctaValley}
          alt={brand.photography.ctaValleyAlt}
          variant="cta"
          objectPosition="object-[center_45%]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
        <SpotlightNew duration={16} xOffset={32} />
      </div>
      <div className="relative z-10 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto w-[min(820px,calc(100%-48px))] rounded-[1.75rem] border border-on-dark/15 bg-on-dark/[0.09] px-6 py-7 text-center shadow-[0_28px_60px_-34px_rgba(0,0,0,0.5)] backdrop-blur-lg sm:rounded-[2rem] sm:px-10 sm:py-10">
          <h2
            id="insight-final-cta-heading"
            className="text-3xl font-bold tracking-tight text-on-dark sm:text-4xl"
          >
            Run the free assessment.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-on-dark/85">
            Share a public website address to get started. Request a
            consultation afterward if you want personalized help.
          </p>
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-x-5">
            <ButtonLink
              href={getInsightUrl("/analyze")}
              className="w-full sm:w-auto"
              trackEvent="cta_insight_click"
            >
              {ctaCopy.insight}
            </ButtonLink>
            <ButtonLink
              href={GET_STARTED_LINKS.direct.href}
              variant="ghost"
              className="w-full justify-center text-on-dark hover:text-teal sm:w-auto"
              trackEvent="cta_get_started_click"
              trackContext={GET_STARTED_LINKS.direct}
            >
              {ctaCopy.getStarted}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** @deprecated Prefer InsightOverview — kept for import stability during simplification. */
export const InsightWho = InsightOverview;
/** @deprecated Prefer InsightOverview */
export const InsightOpportunities = InsightOverview;
/** @deprecated Prefer InsightOverview */
export const InsightReceive = InsightOverview;
/** @deprecated Prefer InsightOverview */
export const InsightHowItWorks = InsightOverview;
