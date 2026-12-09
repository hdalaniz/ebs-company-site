import type { Metadata } from "next";
import {
  InsightFinalCta,
  InsightHero,
  InsightHowItWorks,
  InsightOpportunities,
  InsightReceive,
  InsightSample,
  InsightWho,
} from "@/components/products/InsightSections";

export const metadata: Metadata = {
  title: {
    absolute: "RiseCurrent Insight | Free Website Growth Assessment",
  },
  description:
    "RiseCurrent Insight delivers evidence-backed website growth assessments and actionable recommendations for home-service businesses. Free to run. No registration required.",
  alternates: {
    canonical: "/products/insight",
  },
};

export default function InsightPage() {
  return (
    <>
      <InsightHero />
      <InsightWho />
      <InsightOpportunities />
      <InsightReceive />
      <InsightHowItWorks />
      <InsightSample />
      <InsightFinalCta />
    </>
  );
}
