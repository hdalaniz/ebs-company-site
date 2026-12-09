"use client";

import { ScenicPhoto } from "@/components/brand/ScenicPhoto";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { SpotlightNew } from "@/components/ui/spotlight-new";
import { brand } from "@/config/brand";
import { ctaCopy, getInsightUrl } from "@/config/site";
import { GET_STARTED_LINKS } from "@/lib/attribution";

export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden lg:min-h-[28rem]">
      <div className="absolute inset-0 motion-safe:origin-center motion-safe:animate-photo-settle">
        <ScenicPhoto
          src={brand.assets.heroLandscape}
          alt={brand.photography.heroLandscapeAlt}
          priority
          objectPosition="object-[center_35%]"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
        <SpotlightNew duration={16} xOffset={32} />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="max-w-2xl motion-safe:animate-fade-up">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            About RiseCurrent
          </p>
          <h1 className="mt-4 text-[2.15rem] leading-[1.12] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
            Practical help for home-service businesses.
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-7 text-ink/80 sm:text-lg sm:leading-8">
            RiseCurrent helps owners turn missed demand into booked revenue —
            starting with a free, evidence-backed look at the website customers
            see first.
          </p>
        </div>
      </div>
    </section>
  );
}

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20"
    >
      <h2
        id="about-intro-heading"
        className="max-w-2xl text-2xl font-bold tracking-tight text-ink sm:text-3xl"
      >
        Simple for the customer. Reliable underneath.
      </h2>
      <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-ink/75 sm:text-[1.05rem] sm:leading-8">
        <p>
          We build for HVAC, plumbing, and other home-service operators who need
          clearer next steps — not another generic marketing pitch.
        </p>
        <p>
          RiseCurrent Insight is our free assessment product. Personalized
          assistance is available when you want a human to help interpret the
          findings and decide what to do next.
        </p>
        <p>
          We are not a website agency, a CRM replacement, or an “AI for
          everything” shop. We focus on demand capture and conversion where
          evidence can guide the work.
        </p>
      </div>
    </section>
  );
}

export function AboutFinalCta() {
  return (
    <section
      aria-labelledby="about-final-cta-heading"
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
            id="about-final-cta-heading"
            className="text-3xl font-bold tracking-tight text-on-dark sm:text-4xl"
          >
            Start with Insight.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-on-dark/85">
            Run a free assessment, or request a consultation if you prefer to
            talk first.
          </p>
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-x-5">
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
              className="w-full justify-center text-on-dark hover:text-teal sm:w-auto"
            >
              {ctaCopy.getStarted}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Legacy exports kept so older imports do not break during simplification. */
export const AboutWhyExists = AboutIntro;
export const AboutProductJourney = AboutIntro;
export const AboutAudience = AboutIntro;
export const AboutApproach = AboutIntro;
export const AboutPositioning = AboutIntro;
export const AboutBrandStory = AboutIntro;
