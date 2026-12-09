import type { Metadata } from "next";
import { SimplePage } from "@/components/marketing/SimplePage";
import { ctaCopy, getInsightUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Customer sign-in is not available. RiseCurrent Insight does not require an account on this site.",
};

export default function SignInPage() {
  return (
    <SimplePage
      eyebrow="No account required"
      title="Customer accounts are not available yet."
      description="This company site does not offer sign-in or customer accounts. RiseCurrent Insight does not require an account here. If you already have a public website, you can run a free assessment now, or request a consultation for personalized assistance."
      ctaHref={getInsightUrl("/analyze")}
      ctaLabel={ctaCopy.insight}
    />
  );
}
