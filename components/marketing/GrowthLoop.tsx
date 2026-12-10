"use client";

/**
 * Homepage How It Works — Assess / Review / Act.
 * Illustrations are presentational only (aria-hidden); step meaning comes from
 * the headings and descriptions. Finding severities use Insight's real model
 * values: high | medium | low (not mockup "Opportunity" score labels).
 */

const STEPS = [
  {
    key: "assess",
    pill: "01 Assess",
    title: "Assess your website",
    description: "Enter your website address and run a free assessment.",
  },
  {
    key: "review",
    pill: "02 Review",
    title: "See what needs attention",
    description:
      "Discover prioritized findings and evidence-backed recommendations.",
  },
  {
    key: "act",
    pill: "03 Act",
    title: "Take the next step",
    description: "Make improvements yourself or request personalized help.",
  },
] as const;

/** Fixture-grounded Review rows — Insight FindingSeverity is high|medium|low. */
const REVIEW_FINDINGS = [
  {
    severity: "high" as const,
    label: "High",
    title: "No clickable phone number detected",
  },
  {
    severity: "medium" as const,
    label: "Medium",
    title: "No homepage inquiry form detected",
  },
  {
    severity: "low" as const,
    label: "Low",
    title: "No structured data detected",
  },
] as const;

/**
 * Recommended next-step titles from Insight ACTION_COPY / fixture prioritized
 * actions — open markers only (not completed checkmarks).
 */
const ACT_ACTIONS = [
  "Make calling your business effortless",
  "Strengthen visible trust",
  "Add a second contact path",
] as const;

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

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-6 bg-teal/70 sm:w-10"
            />
            <p className="text-[0.6875rem] font-semibold tracking-[0.18em] text-ink uppercase sm:text-xs">
              How it works
            </p>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-teal/70 sm:w-10"
            />
          </div>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-[clamp(1.7rem,3.4vw,2.65rem)] leading-[1.12] font-extrabold tracking-tight text-ink sm:mt-4"
          >
            Assess. Review. Act.
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-base leading-7 text-ink sm:mt-4 sm:text-lg sm:leading-8">
            Three simple steps toward a better-performing website.
          </p>
        </div>

        {/*
          Desktop (lg+): 4-row subgrid so illustration / pill / heading / description
          share identical y positions across equal-height cards. Mobile stays stacked flex.
        */}
        <div className="howitworks-grid relative mt-6 grid grid-cols-1 gap-3 sm:mt-12 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto] lg:gap-5 xl:gap-6">
          {STEPS.map((step, index) => (
            <article
              key={step.key}
              className="glass-panel relative z-10 flex h-full min-h-0 flex-col px-2.5 py-2.5 sm:px-5 sm:py-5 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-3"
            >
              {index < STEPS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="howitworks-connector pointer-events-none absolute z-20 hidden text-teal lg:block"
                >
                  <ConnectorArrow />
                </span>
              ) : null}

              <div
                aria-hidden="true"
                className="howitworks-illustration mb-2 flex min-h-0 flex-col sm:mb-3.5 lg:mb-0 lg:h-full"
              >
                {step.key === "assess" ? <AssessIllustration /> : null}
                {step.key === "review" ? <ReviewIllustration /> : null}
                {step.key === "act" ? <ActIllustration /> : null}
              </div>

              <p className="inline-flex w-fit shrink-0 rounded-full bg-teal px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.12em] text-on-teal uppercase">
                {step.pill}
              </p>
              <h3 className="mt-2 shrink-0 text-lg font-semibold tracking-tight text-ink sm:mt-3 sm:text-xl lg:mt-0">
                {step.title}
              </h3>
              <p className="mt-1 shrink-0 text-sm leading-6 text-ink sm:mt-2 sm:text-[0.95rem] sm:leading-7 lg:mt-0">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AssessIllustration() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-navy/10 bg-white/55 shadow-[0_8px_20px_-16px_rgba(14,36,56,0.35)]">
      <div className="flex h-5 shrink-0 items-center gap-1.5 bg-teal px-2.5 sm:h-7">
        <span className="size-1.5 rounded-full bg-white/85" />
        <span className="size-1.5 rounded-full bg-white/70" />
        <span className="size-1.5 rounded-full bg-white/55" />
      </div>
      <div className="flex flex-1 flex-col justify-center space-y-1.5 px-2.5 py-2 sm:space-y-2.5 sm:px-3 sm:py-3">
        <div className="flex items-center gap-2 rounded-lg border border-navy/12 bg-white px-2.5 py-1.5 sm:py-2">
          <LinkGlyph />
          <span className="truncate text-xs text-ink/55">yourcompany.com</span>
          <span className="ml-auto inline-flex size-6 shrink-0 items-center justify-center rounded-md bg-teal text-on-teal">
            <MiniArrow />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="howitworks-scan-ring size-3.5 shrink-0 rounded-full border-2 border-teal/25 border-t-teal sm:size-4" />
          <span className="text-[0.7rem] font-medium text-ink">
            Scanning your website…
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-navy/10">
          <div className="howitworks-scan-bar h-full w-[58%] rounded-full bg-teal/70" />
        </div>
      </div>
    </div>
  );
}

function ReviewIllustration() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-navy/10 bg-white/55 px-2.5 py-2 shadow-[0_8px_20px_-16px_rgba(14,36,56,0.35)] sm:px-3 sm:py-3">
      <p className="shrink-0 text-[0.65rem] font-semibold tracking-[0.14em] text-ink uppercase">
        Assessment findings
      </p>
      <ul className="mt-1.5 flex flex-1 flex-col justify-center space-y-1.5 sm:mt-2.5 sm:space-y-2">
        {REVIEW_FINDINGS.map((finding) => (
          <li key={finding.title} className="flex items-start gap-2">
            <SeverityDot severity={finding.severity} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={
                    finding.severity === "high"
                      ? "inline-flex rounded-full border border-[#b42318]/30 bg-[#b42318]/10 px-2 py-0.5 text-[0.6rem] font-semibold tracking-[0.08em] text-[#8a1c14] uppercase"
                      : finding.severity === "medium"
                        ? "inline-flex rounded-full border border-[#b54708]/30 bg-[#b54708]/10 px-2 py-0.5 text-[0.6rem] font-semibold tracking-[0.08em] text-[#8a3b0a] uppercase"
                        : "inline-flex rounded-full border border-navy/15 bg-white px-2 py-0.5 text-[0.6rem] font-semibold tracking-[0.08em] text-ink uppercase"
                  }
                >
                  {finding.label}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs font-medium text-ink sm:mt-1">
                {finding.title}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ActIllustration() {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-navy/10 bg-white/55 px-2.5 py-2 shadow-[0_8px_20px_-16px_rgba(14,36,56,0.35)] sm:px-3 sm:py-3">
      <p className="shrink-0 text-[0.65rem] font-semibold tracking-[0.14em] text-ink uppercase">
        Recommended actions
      </p>
      <ul className="mt-1.5 flex flex-1 flex-col justify-center space-y-1.5 sm:mt-2.5 sm:space-y-2">
        {ACT_ACTIONS.map((action) => (
          <li key={action} className="flex items-start gap-2.5">
            <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border-[1.5px] border-teal/55 bg-white">
              <span className="size-1 rounded-full bg-teal/70" />
            </span>
            <p className="text-xs leading-5 font-medium text-ink">{action}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SeverityDot({ severity }: { severity: "high" | "medium" | "low" }) {
  const fill =
    severity === "high"
      ? "#b42318"
      : severity === "medium"
        ? "#b54708"
        : "var(--brand-slate)";

  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 size-3.5 shrink-0" aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke={fill} strokeWidth="1.4" />
      <circle cx="8" cy="8" r="2.2" fill={fill} />
    </svg>
  );
}

function ConnectorArrow() {
  return (
    <svg viewBox="0 0 20 16" className="size-5" aria-hidden="true">
      <path
        d="M2 8h12.5M10.5 3.5 15.5 8 10.5 12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkGlyph() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-ink/45" aria-hidden="true">
      <path
        d="M6.4 9.6a3.2 3.2 0 0 0 4.5 0l1.6-1.6a3.2 3.2 0 0 0-4.5-4.5L7.2 4.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M9.6 6.4a3.2 3.2 0 0 0-4.5 0L3.5 8a3.2 3.2 0 0 0 4.5 4.5l.8.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MiniArrow() {
  return (
    <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
      <path
        d="M2.5 6h6M6 3.2 8.8 6 6 8.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
