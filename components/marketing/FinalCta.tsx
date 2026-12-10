"use client";

import { ScenicPhoto } from "@/components/brand/ScenicPhoto";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { brand } from "@/config/brand";
import { ctaCopy, getInsightUrl } from "@/config/site";
import { GET_STARTED_LINKS } from "@/lib/attribution";

const REASSURANCE = [
  "Free assessment",
  "No account required",
  "Clear next steps",
] as const;

/**
 * Homepage closing CTA — open panoramic composition (no content card).
 * Other pages keep their own *FinalCta sections unchanged.
 */
export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="final-cta relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <ScenicPhoto
          src={brand.assets.closingCtaSunrise}
          alt={brand.photography.closingCtaSunriseAlt}
          variant="cta"
          showCtaScrim={false}
          priority
          /*
            Desktop: center keeps dark left / sunrise right.
            Mobile: keep the sun in-frame on the right while leaving darker
            valley tones under the centered copy for contrast.
          */
          objectPosition="object-[48%_44%] sm:object-[50%_42%] lg:object-center"
        />
      </div>

      {/* Light readability + footer blend only — must not haze the panorama. */}
      <div className="final-cta-scrim" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[58rem] px-5 py-10 text-center sm:px-8 sm:py-12 lg:py-14">
        <div className="flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-6 bg-teal sm:w-10" />
          <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-teal uppercase sm:text-xs sm:tracking-[0.18em]">
            Your next step starts here
          </p>
          <span aria-hidden="true" className="h-px w-6 bg-teal sm:w-10" />
        </div>

        <h2
          id="final-cta-heading"
          className="mx-auto mt-5 inline-block max-w-full text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-on-dark"
        >
          Find your opportunities.
          <br />
          Take your <span className="text-teal">next step.</span>
        </h2>

        <p className="final-cta-support mx-auto mt-5 w-fit max-w-[40rem] text-pretty text-base leading-7 text-on-dark sm:text-lg sm:leading-8 lg:max-w-none lg:whitespace-nowrap">
          Discover what could be holding your website back and know what to
          improve next.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-3">
          <ButtonLink
            href={getInsightUrl("/analyze")}
            className="hero-cta w-full min-h-11 px-6 py-3.5 text-base shadow-[var(--shadow-cta-dark)] sm:w-auto"
            trackEvent="cta_insight_click"
          >
            {ctaCopy.insight}
            <span aria-hidden="true" className="ml-1.5">
              →
            </span>
          </ButtonLink>
          <ButtonLink
            href={GET_STARTED_LINKS.direct.href}
            variant="secondary"
            className="final-cta-glass-btn w-full min-h-11 justify-center rounded-xl border-white/55 px-6 py-3.5 text-base text-white shadow-none sm:w-auto"
            trackEvent="cta_get_started_click"
            trackContext={GET_STARTED_LINKS.direct}
          >
            {ctaCopy.getStarted}
          </ButtonLink>
        </div>

        <ul className="mx-auto mt-7 flex max-w-xl flex-wrap items-center justify-center gap-x-0 gap-y-2 text-sm text-on-dark sm:mt-8 sm:gap-y-2.5">
          {REASSURANCE.map((item, index) => (
            <li key={item} className="flex items-center">
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="mx-3 hidden h-4 w-px bg-on-dark/30 sm:mx-4 sm:block"
                />
              ) : null}
              <span className="inline-flex items-center gap-2 px-2 sm:px-0">
                <CheckCircleIcon />
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 shrink-0 text-teal"
      aria-hidden="true"
    >
      <circle
        cx="8"
        cy="8"
        r="6.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5.2 8.15 7.05 10l3.75-4.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
