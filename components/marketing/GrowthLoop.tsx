"use client";

import Link from "next/link";
import {
  JourneyReveal,
  JourneyStep,
} from "@/components/ui/journey-reveal";
import { customerJourney } from "@/config/products";
import { trackCta } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export function GrowthLoop() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-sky section-topo relative scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-warm/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-warm/70 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 max-w-xl text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[2.15rem]"
          >
            Assess. Review. Act.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/75 sm:text-[1.05rem] sm:leading-8">
            Start with a free assessment. Use the findings yourself, or request
            personalized assistance.
          </p>
        </div>

        <JourneyReveal className="relative mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {customerJourney.map((step, index) => {
            const content = (
              <>
                <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                  {step.name}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-ink/85">
                  {step.action}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-ink/75">
                  {step.support}
                </p>
              </>
            );

            return (
              <JourneyStep key={step.key} className="group/step">
                {"external" in step && step.external ? (
                  <a
                    href={step.href}
                    rel="noopener noreferrer"
                    className={cn(
                      "relative z-10 block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal",
                    )}
                    onClick={() => trackCta("cta_insight_click")}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    href={step.href}
                    className="relative z-10 block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
                    onClick={() => {
                      if (step.key === "assist") {
                        trackCta("cta_get_started_click");
                      }
                    }}
                  >
                    {content}
                  </Link>
                )}
              </JourneyStep>
            );
          })}
        </JourneyReveal>
      </div>
    </section>
  );
}
