import type { NextConfig } from "next";

/**
 * Retired product marketing URLs redirect to the Insight landing.
 * `permanent: false` keeps these reversible (307 in practice) until campaign
 * dependencies are confirmed.
 */
const retiredProductRedirects = [
  "/products/launch",
  "/products/presence",
  "/products/growth",
  "/products/revenue-intelligence",
  "/products/assist",
].map((source) => ({
  source,
  destination: "/products/insight",
  permanent: false,
}));

const nextConfig: NextConfig = {
  async redirects() {
    return retiredProductRedirects;
  },
};

export default nextConfig;
