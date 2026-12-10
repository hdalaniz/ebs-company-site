"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ScenicPhoto } from "@/components/brand/ScenicPhoto";
import { ButtonLink } from "@/components/marketing/ButtonLink";
import { SpotlightNew } from "@/components/ui/spotlight-new";
import { brand } from "@/config/brand";
import { ctaCopy, getInsightUrl } from "@/config/site";
import { GET_STARTED_LINKS } from "@/lib/attribution";
import { useIsClient } from "@/lib/use-is-client";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isClient = useIsClient();
  const parallax = isClient && !reduceMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], parallax ? [0, 36] : [0, 0]);
  const photoScale = useTransform(
    scrollYProgress,
    [0, 1],
    parallax ? [1.04, 1] : [1, 1],
  );

  return (
    <section
      ref={sectionRef}
      className="homepage-hero relative isolate overflow-hidden lg:min-h-[36rem]"
    >
      <motion.div
        className="absolute inset-0"
        style={{ y: photoY, scale: photoScale }}
      >
        <ScenicPhoto
          src={brand.assets.heroLandscape}
          alt={brand.photography.heroLandscapeAlt}
          priority
          /* Bring light granite/sky under the glass so blur has real detail. */
          objectPosition="object-[78%_30%]"
          showHeroScrim={false}
        />
      </motion.div>

      {/* Homepage-only light photo treatment — shared .photo-scrim-hero unused here. */}
      <div aria-hidden="true" className="homepage-hero-photo-scrim z-[1]" />
      <div aria-hidden="true" className="hero-readability-wash z-[1]" />

      <div className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
        <SpotlightNew />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-5 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-16 lg:min-h-[36rem] lg:pt-16 lg:pb-20">
        <div className="hero-glass-panel motion-safe:animate-fade-up">
          <p className="hero-glass-text-scrim max-w-[18rem] text-[0.6875rem] leading-4 font-semibold tracking-[0.14em] text-ink uppercase sm:max-w-none sm:text-xs sm:leading-none sm:tracking-[0.16em]">
            Built for home-service businesses
          </p>
          <h1 className="hero-glass-text-scrim hero-glass-text-scrim--headline mt-4 max-w-[8.15em] text-[clamp(2.2rem,5vw,3.65rem)] leading-[1.1] font-extrabold tracking-tight text-ink sm:leading-[1.08]">
            Turn missed demand into{" "}
            <span className="whitespace-nowrap text-teal-deep">
              booked revenue.
            </span>
          </h1>
          <p className="hero-glass-text-scrim mt-5 max-w-lg text-[1.0625rem] leading-7 text-ink sm:text-lg sm:leading-8">
            Discover where your website could be losing customers and know what
            to improve first.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-3">
            <ButtonLink
              href={getInsightUrl("/analyze")}
              className="hero-cta w-full min-h-12 px-6 py-3.5 text-base shadow-[var(--shadow-cta)] sm:w-auto"
              trackEvent="cta_insight_click"
            >
              {ctaCopy.insight}
            </ButtonLink>
            <ButtonLink
              href={GET_STARTED_LINKS.companyHeader.href}
              variant="ghost"
              className="hero-glass-text-scrim w-full text-ink sm:w-auto"
              trackEvent="cta_get_started_click"
              trackContext={GET_STARTED_LINKS.companyHeader}
            >
              {ctaCopy.getStarted}
            </ButtonLink>
          </div>
          <p className="hero-glass-text-scrim hero-glass-text-scrim--reassure mt-4 text-sm leading-6 text-ink">
            Free assessment · No account required.
          </p>
        </div>
      </div>
    </section>
  );
}
