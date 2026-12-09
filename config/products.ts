import { getInsightUrl } from "@/config/site";

export type ProductStatus = "available" | "coming-soon" | "future";

/**
 * Internal product identifiers used by historical pages, tests, analytics
 * helpers, and data contracts. Public marketing promotes Insight only.
 */
export type ProductKey =
  | "insight"
  | "launch"
  | "presence"
  | "growth"
  | "revenue-intelligence"
  | "assist";

export type Product = {
  key: ProductKey;
  name: string;
  href: string;
  navDescription: string;
  cardHeadline: string;
  cardDescription: string;
  cardSupporting?: string;
  status: ProductStatus;
  statusLabel: string;
  cta: string;
  pricing?: string;
  external?: boolean;
};

/**
 * Sole publicly promoted software product.
 * Informational navigation opens the company landing; assessment CTAs use
 * `getInsightUrl("/analyze")` at call sites.
 */
export const flagshipProduct: Product = {
  key: "insight",
  name: "RiseCurrent Insight",
  href: "/products/insight",
  navDescription: "Evidence-backed website growth assessments.",
  cardHeadline: "Find where demand is leaking.",
  cardDescription:
    "Run a free website growth assessment for your home-service business and get actionable recommendations.",
  cardSupporting: "Free assessment — no registration required",
  status: "available",
  statusLabel: "Available",
  cta: "Explore Insight",
};

/** @deprecated Prefer flagshipProduct — kept so legacy imports keep compiling during simplification. */
export const currentProducts: Product[] = [flagshipProduct];

/**
 * Internal product hypotheses — not linked from public navigation or
 * promotional homepage sections. Retired public URLs redirect away.
 */
export const internalProductHypotheses: Product[] = [
  {
    key: "launch",
    name: "RiseCurrent Launch",
    href: "/products/launch",
    navDescription: "Build the conversion foundation.",
    cardHeadline: "Build or improve the conversion foundation.",
    cardDescription:
      "A managed, conversion-focused website foundation designed to turn demand into booked work.",
    status: "future",
    statusLabel: "Internal hypothesis",
    cta: "Discuss with RiseCurrent",
  },
  {
    key: "presence",
    name: "RiseCurrent Presence",
    href: "/products/presence",
    navDescription: "Monitor and improve performance over time.",
    cardHeadline: "Monitor and improve performance over time.",
    cardDescription:
      "Continuously monitor and improve the systems that help turn demand into customers.",
    status: "future",
    statusLabel: "Internal hypothesis",
    cta: "Discuss with RiseCurrent",
  },
  {
    key: "growth",
    name: "RiseCurrent Growth",
    href: "/products/growth",
    navDescription: "Capture and convert demand.",
    cardHeadline: "Capture and convert more demand.",
    cardDescription:
      "Respond faster, follow up consistently, recover missed opportunities, and reactivate previous customers.",
    status: "future",
    statusLabel: "Internal hypothesis",
    cta: "Discuss with RiseCurrent",
  },
  {
    key: "revenue-intelligence",
    name: "RiseCurrent Revenue Intelligence",
    href: "/products/revenue-intelligence",
    navDescription: "Measure and prove what becomes revenue.",
    cardHeadline: "Know what actually drives revenue.",
    cardDescription:
      "Connect leads, responses, bookings, jobs, and revenue so owners can understand what's working.",
    status: "future",
    statusLabel: "Internal hypothesis",
    cta: "Discuss with RiseCurrent",
  },
  {
    key: "assist",
    name: "RiseCurrent Assist",
    href: "/products/assist",
    navDescription: "Recommend the next best action.",
    cardHeadline: "Know your next best move.",
    cardDescription:
      "Use business signals and measured outcomes to recommend the highest-value next actions.",
    status: "future",
    statusLabel: "Internal hypothesis",
    cta: "Discuss with RiseCurrent",
  },
];

/** @deprecated Prefer internalProductHypotheses — no longer promoted publicly. */
export const futureProducts: Product[] = internalProductHypotheses;

export const products: Product[] = [
  flagshipProduct,
  ...internalProductHypotheses,
];

/** Public how-it-works journey for the Insight assessment experience. */
export const customerJourney = [
  {
    key: "assess" as const,
    name: "Assess",
    href: getInsightUrl("/analyze"),
    external: true,
    action: "Run the free assessment",
    support:
      "Share a public website address so RiseCurrent can review publicly available pages.",
  },
  {
    key: "review" as const,
    name: "Review",
    href: "/products/insight",
    action: "See evidence-backed findings",
    support:
      "Get prioritized opportunities and clear next actions for your home-service business.",
  },
  {
    key: "assist" as const,
    name: "Act",
    href: "/get-started?product=not-sure&source=direct_get_started",
    action: "Take free steps or request help",
    support:
      "Use the recommendations yourself, or request personalized assistance from RiseCurrent.",
  },
] as const;

/** Long-term product philosophy (secondary; not a public portfolio). */
export const philosophyLoop = [
  { key: "diagnose", name: "Diagnose", action: "Find the revenue leak" },
  { key: "capture", name: "Capture", action: "Catch demand reliably" },
  { key: "convert", name: "Convert", action: "Turn opportunity into booked work" },
  { key: "prove", name: "Prove", action: "Measure what created revenue" },
  { key: "learn", name: "Learn", action: "Improve the next decision" },
] as const;

/**
 * @deprecated Prefer customerJourney for public IA. Kept for historical
 * product-page components that remain in-repo but are not publicly linked.
 */
export const platformJourney = [
  {
    key: "presence",
    name: "RiseCurrent Presence",
    href: "/products/presence",
    action: "Build + Improve",
  },
  {
    key: "growth",
    name: "RiseCurrent Growth",
    href: "/products/growth",
    action: "Capture + Convert",
  },
  {
    key: "revenue-intelligence",
    name: "RiseCurrent Revenue Intelligence",
    href: "/products/revenue-intelligence",
    action: "Measure + Prove",
  },
  {
    key: "assist",
    name: "RiseCurrent Assist",
    href: "/products/assist",
    action: "Recommend",
  },
] as const;

/** Retired public product paths — redirected in next.config.ts. */
export const retiredProductPaths = [
  "/products/launch",
  "/products/presence",
  "/products/growth",
  "/products/revenue-intelligence",
  "/products/assist",
] as const;
