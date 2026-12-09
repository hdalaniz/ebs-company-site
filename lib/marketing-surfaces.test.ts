import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { GetStartedExperience } from "@/components/get-started/GetStartedExperience";
import { Hero } from "@/components/marketing/Hero";
import { ProductPlatform } from "@/components/marketing/ProductPlatform";
import {
  InsightHero,
  InsightOverview,
  InsightSample,
} from "@/components/products/InsightSections";
import {
  AboutFinalCta,
  AboutHero,
  AboutIntro,
} from "@/components/marketing/AboutSections";
import {
  currentProducts,
  flagshipProduct,
  futureProducts,
  retiredProductPaths,
} from "@/config/products";
import { ctaCopy } from "@/config/site";
import {
  PRODUCT_INTEREST_FIELD_ERROR,
  validateQualification,
} from "@/lib/get-started/validate";
import { createDraft, type QualificationDraft } from "@/lib/get-started/model";

function read(path: string) {
  return readFileSync(path, "utf8");
}

const speculativeCopy =
  /RiseCurrent Launch|RiseCurrent Presence|Coming Soon|\$3,?500|\$399|Diagnose → Capture|Long-term product system|Product vision/;

describe("public marketing surfaces (RC-P2-005B)", () => {
  it("promotes Insight as the sole current product", () => {
    assert.equal(currentProducts.length, 1);
    assert.equal(flagshipProduct.key, "insight");
    assert.equal(flagshipProduct.href, "/products/insight");
    assert.equal(ctaCopy.insight, "Run Free Assessment");
  });

  it("keeps speculative products and strategy language off homepage modules", () => {
    const home = read("app/page.tsx");
    const header = read("components/layout/Header.tsx");
    assert.match(home, /Hero|ProductPlatform|GrowthLoop|FinalCta/);
    assert.doesNotMatch(home, /WhyEbs|LocalBusinessBreak|FutureCapabilities|PlatformPreview/);
    assert.match(header, /\/products\/insight/);
    assert.doesNotMatch(header, /futureProducts|currentProducts/);
    for (const product of futureProducts) {
      assert.equal(product.status, "future");
    }
  });

  it("renders public surfaces without speculative promotions", () => {
    const headerHtml = renderToStaticMarkup(createElement(Header));
    const footerHtml = renderToStaticMarkup(createElement(Footer));
    const heroHtml = renderToStaticMarkup(createElement(Hero));
    const platformHtml = renderToStaticMarkup(createElement(ProductPlatform));
    const insightHtml = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(InsightHero),
        createElement(InsightOverview),
        createElement(InsightSample),
      ),
    );
    const aboutHtml = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(AboutHero),
        createElement(AboutIntro),
        createElement(AboutFinalCta),
      ),
    );
    const getStartedHtml = renderToStaticMarkup(
      createElement(GetStartedExperience, {
        initialProduct: "not-sure",
        productQuery: null,
        attribution: {
          productInterest: "not-sure",
          source: "direct_get_started",
          recommendationCategory: null,
          opportunityRef: null,
          fromInsightResults: false,
        },
      }),
    );

    for (const [label, html] of [
      ["header", headerHtml],
      ["footer", footerHtml],
      ["hero", heroHtml],
      ["product platform", platformHtml],
      ["insight", insightHtml],
      ["about", aboutHtml],
      ["get started", getStartedHtml],
    ] as const) {
      assert.doesNotMatch(html, speculativeCopy, `${label} leaked speculative copy`);
    }

    assert.match(insightHtml, /Primary opportunity/);
    assert.match(insightHtml, /Make calling your business effortless/);
    assert.match(insightHtml, /No tel: phone link was detected/);
    assert.match(insightHtml, /Public-homepage assessment limitation/);
    assert.match(insightHtml, /Illustrative only|Sample/);
    assert.doesNotMatch(insightHtml, /after-hours contact paths/);
    assert.match(getStartedHtml, /Submit request/);
    assert.doesNotMatch(getStartedHtml, /Step 1 of|Continue/);
    assert.match(aboutHtml, /Practical help for home-service/);
  });

  it("redirects retired product URLs reversibly to Insight", () => {
    const nextConfig = read("next.config.ts");
    assert.match(nextConfig, /permanent:\s*false/);
    for (const path of retiredProductPaths) {
      assert.match(nextConfig, new RegExp(path.replace(/\//g, "\\/")));
    }
  });

  it("preserves commercial productInterest identifiers", () => {
    const attribution = read("lib/attribution.ts");
    assert.match(attribution, /\["launch", "presence", "not-sure"\]/);
  });

  it("surfaces Insight-focused productInterest validation errors", () => {
    const result = validateQualification({
      ...createDraft("launch"),
      businessName: "Summit Air",
      trade: "hvac",
      websiteSituation: "needs-better-conversion",
      contactName: "Ada Owner",
      email: "ada@example.com",
      productInterest: "assist" as QualificationDraft["productInterest"],
    });
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.fields.productInterest, PRODUCT_INTEREST_FIELD_ERROR);
    assert.doesNotMatch(result.fields.productInterest ?? "", /Launch|Presence/);
  });
});
