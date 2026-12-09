import { FinalCta } from "@/components/marketing/FinalCta";
import { GrowthLoop } from "@/components/marketing/GrowthLoop";
import { Hero } from "@/components/marketing/Hero";
import { ProductPlatform } from "@/components/marketing/ProductPlatform";
import { site } from "@/config/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "RiseCurrent | Turn Missed Demand Into Booked Revenue",
  },
  description: site.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <ProductPlatform />
      <GrowthLoop />
      <FinalCta />
    </>
  );
}
