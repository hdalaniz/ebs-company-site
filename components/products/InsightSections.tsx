"use client";

import { ScenicPhoto } from "@/components/brand/ScenicPhoto";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { ProductStatusBadge } from "@/components/marketing/ProductStatusBadge";
import { SpotlightNew } from "@/components/ui/spotlight-new";
import { brand } from "@/config/brand";
import { ctaCopy, getInsightUrl } from "@/config/site";
import { GET_STARTED_LINKS } from "@/lib/attribution";

const whoItHelps = [
  "HVAC and plumbing businesses",
  "Home-service owners with roughly 3–30 technicians",
  "Teams that already have a public website to review",
] as const;

const opportunities = [
  {
    title: "Lead capture",
    detail: "Whether callers and form visitors can take a clear next step.",
  },
  {
    title: "Trust signals",
    detail: "Reviews, credentials, and proof that help visitors feel confident.",
  },
  {
    title: "Usability",
    detail: "Clarity of services, service areas, and mobile experience.",
  },
  {
    title: "Conversion gaps",
    detail: "Friction that can keep interested visitors from becoming booked work.",
  },
] as const;

const customersReceive = [
  "A free website growth assessment — no registration required",
  "Evidence-backed findings tied to publicly available pages",
  "Prioritized opportunities and recommended next actions",
  "A path to request personalized assistance when helpful",
] as const;

const assessmentSteps = [
  {
    title: "Share a public website",
    detail: "Enter the business website you want RiseCurrent to review.",
  },
  {
    title: "Review the findings",
    detail:
      "Insight returns prioritized opportunities with supporting evidence from public pages.",
  },
  {
    title: "Choose how to act",
    detail:
      "Take free actions yourself, or request personalized assistance from RiseCurrent.",
  },
] as const;

export function InsightHero() {
  return (
    <section className="relative isolate overflow-hidden lg:min-h-[36rem]">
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
          <h1 className="mt-4 text-[2.15rem] leading-[1.12] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            Evidence-backed website growth assessments for home-service
            businesses.
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-7 text-ink/80 sm:text-lg sm:leading-8">
            Insight reviews publicly available website experience, highlights
            where demand may be leaking, and recommends clear next actions —
            without inventing revenue promises.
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

export function InsightWho() {
  return (
    <section
      aria-labelledby="insight-who-heading"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
        Who it helps
      </p>
      <h2
        id="insight-who-heading"
        className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
      >
        Built for home-service operators who need a clearer next step.
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {whoItHelps.map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-border bg-white px-5 py-5 text-sm leading-6 text-ink/80"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function InsightOpportunities() {
  return (
    <section
      aria-labelledby="insight-opportunities-heading"
      className="section-sky relative overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
          What Insight evaluates
        </p>
        <h2
          id="insight-opportunities-heading"
          className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          Website opportunities that affect booked work.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink/75">
          Insight focuses on conversion-relevant signals from public pages —
          not a live Growth Score, full-site SEO audit, or outcome guarantee.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {opportunities.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border bg-white/80 px-5 py-5 sm:px-6"
            >
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InsightReceive() {
  return (
    <section
      aria-labelledby="insight-receive-heading"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
        What customers receive
      </p>
      <h2
        id="insight-receive-heading"
        className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
      >
        Useful findings you can act on.
      </h2>
      <ul className="mt-8 space-y-3">
        {customersReceive.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-base leading-7 text-ink/80"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function InsightHowItWorks() {
  return (
    <section
      aria-labelledby="insight-how-heading"
      className="section-sky relative overflow-hidden"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
          How the assessment works
        </p>
        <h2
          id="insight-how-heading"
          className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          Free to run. Clear about scope.
        </h2>
        <ol className="mt-10 grid gap-6 lg:grid-cols-3">
          {assessmentSteps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-border bg-white/80 px-5 py-6"
            >
              <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                Step {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">{step.detail}</p>
            </li>
          ))}
        </ol>

        <aside className="mt-10 rounded-2xl border border-navy/15 bg-white px-5 py-5 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
            Public-homepage assessment limitation
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/80 sm:text-base sm:leading-7">
            Insight reviews the business&apos;s{" "}
            <strong className="font-semibold text-ink">public homepage</strong>{" "}
            and related publicly available page content for call, form, trust,
            and usability gaps. It does not access private customer systems,
            CRMs, or field-service tools, and it does not promise rankings,
            lead volume, or revenue outcomes.
          </p>
        </aside>
      </div>
    </section>
  );
}

export function InsightSample() {
  return (
    <section
      aria-labelledby="insight-sample-heading"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
        Sample assessment
      </p>
      <h2
        id="insight-sample-heading"
        className="mt-3 max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
      >
        A representative look at the kind of finding Insight surfaces.
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-ink/75">
        Clearly labeled sample — not a live customer record and not a promise of
        identical results for every website.
      </p>

      <figure className="ebs-card relative mt-10 overflow-hidden">
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-sky/35 px-5 py-3.5 sm:px-6">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
            <span className="size-1.5 rounded-full bg-teal" />
            Sample assessment excerpt
          </span>
          <span className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
            Illustrative only
          </span>
        </figcaption>
        <div className="bg-gradient-to-b from-white to-sky/25 px-5 py-7 sm:px-8 sm:py-9">
          <article className="rounded-2xl border border-teal/30 bg-white px-5 py-5 shadow-[0_18px_40px_-28px_rgba(14,36,56,0.35)] sm:px-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              Recommended next action
            </p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink sm:text-xl">
              Make after-hours contact paths obvious
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink/75 sm:text-[0.95rem] sm:leading-7">
              Evidence: the public homepage emphasizes services, but after-hours
              visitors may not see a clear call or form path when the business
              is closed.
            </p>
            <p className="mt-3 text-sm">
              Priority:{" "}
              <span className="inline-flex rounded-full bg-teal/12 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-muted uppercase">
                High
              </span>
            </p>
          </article>
        </div>
      </figure>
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
          <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            Ready when you are
          </p>
          <h2
            id="insight-final-cta-heading"
            className="mt-4 text-3xl font-bold tracking-tight text-on-dark sm:text-4xl"
          >
            Run the free assessment.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-on-dark/85">
            Start with Insight, then request a consultation if you want
            personalized assistance reviewing the findings.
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
