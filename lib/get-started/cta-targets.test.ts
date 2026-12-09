import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { pricing, site } from "@/config/site";
import {
  currentProducts,
  flagshipProduct,
  internalProductHypotheses,
} from "@/config/products";
import { GET_STARTED_LINKS } from "@/lib/attribution";
import { getStartedHref } from "@/lib/get-started/links";
import { ctaEventForHref } from "@/lib/analytics";
import { PRODUCT_INTERESTS } from "@/lib/get-started/model";

describe("Get Started CTA targets", () => {
  it("points the generic, Launch, and Presence entries at /get-started with source", () => {
    assert.equal(
      site.getStartedHref,
      "/get-started?product=not-sure&source=company_header",
    );
    assert.equal(
      GET_STARTED_LINKS.direct.href,
      "/get-started?product=not-sure&source=direct_get_started",
    );
    assert.equal(
      GET_STARTED_LINKS.launchPage.href,
      "/get-started?product=launch&source=launch_page",
    );
    assert.equal(
      GET_STARTED_LINKS.presencePage.href,
      "/get-started?product=presence&source=presence_page",
    );
    assert.equal(getStartedHref("not-sure"), "/get-started?product=not-sure");
    assert.equal(
      ctaEventForHref(GET_STARTED_LINKS.launchPage.href),
      "cta_get_started_click",
    );
  });

  it("keeps Insight as the only current product and preserves historical price constants", () => {
    assert.equal(pricing.launch, "Starting at $3,500");
    assert.equal(pricing.presence, "Starting at $399/month");
    assert.equal(pricing.insight, "Free");

    assert.equal(currentProducts.length, 1);
    assert.equal(flagshipProduct.key, "insight");
    assert.equal(flagshipProduct.href, "/products/insight");
    assert.equal(flagshipProduct.status, "available");

    const launch = internalProductHypotheses.find(
      (product) => product.key === "launch",
    );
    const presence = internalProductHypotheses.find(
      (product) => product.key === "presence",
    );
    assert.equal(launch?.status, "future");
    assert.equal(presence?.status, "future");

    assert.match(
      PRODUCT_INTERESTS.find((option) => option.value === "launch")?.detail ??
        "",
      /website foundation/i,
    );
    assert.match(
      PRODUCT_INTERESTS.find((option) => option.value === "presence")?.detail ??
        "",
      /monitoring|improvement/i,
    );
    assert.doesNotMatch(
      PRODUCT_INTERESTS.map((option) => option.detail).join(" "),
      /Starting at \$/,
    );
  });

  it("wires customer-facing Get Started controls to the qualification route", () => {
    const homepage = readFileSync("components/marketing/FinalCta.tsx", "utf8");
    const header = readFileSync("components/layout/Header.tsx", "utf8");
    const hero = readFileSync("components/marketing/Hero.tsx", "utf8");

    assert.match(homepage, /GET_STARTED_LINKS\.direct\.href/);
    assert.match(homepage, /cta_get_started_click/);
    assert.match(header, /GET_STARTED_LINKS\.companyHeader|site\.getStartedHref/);
    assert.match(hero, /GET_STARTED_LINKS\.companyHeader\.href/);
    assert.doesNotMatch(hero, /\/products\/(launch|presence)/);
  });
});
