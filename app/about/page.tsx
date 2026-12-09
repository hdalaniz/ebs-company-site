import type { Metadata } from "next";
import {
  AboutFinalCta,
  AboutHero,
  AboutIntro,
} from "@/components/marketing/AboutSections";

export const metadata: Metadata = {
  title: {
    absolute: "About RiseCurrent",
  },
  description:
    "RiseCurrent helps home-service businesses turn missed demand into booked revenue — starting with RiseCurrent Insight, a free website growth assessment.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <AboutFinalCta />
    </>
  );
}
