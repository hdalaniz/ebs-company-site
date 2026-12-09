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
  InsightHowItWorks,
  InsightSample,
} from "@/components/products/InsightSections";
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

const speculativeCopy = /RiseCurrent Launch|RiseCurrent Presence|Coming Soon|\$3,?500|\$399/;

describe("public marketing surfaces (RC-P2-005A)", () => {
  it("promotes Insight as the sole current product", () => {
    assert.equal(currentProducts.length, 1);
    assert.equal(flagshipProduct.key, "insight");
    assert.equal(flagshipProduct.href, "/products/insight");
    assert.equal(ctaCopy.insight, "Run Free Assessment");
  });

  it("keeps speculative products out of public nav and homepage modules", () => {
    const header = read("components/layout/Header.tsx");
    const footer = read("components/layout/Footer.tsx");
    const home = read("app/page.tsx");
    const hero = read("components/marketing/Hero.tsx");
    const platform = read("components/marketing/ProductPlatform.tsx");

    assert.match(header, /\/products\/insight/);
    assert.doesNotMatch(header, /futureProducts|currentProducts|Products/);
    assert.match(header, /How It Works/);
    assert.match(header, /About/);

    assert.match(footer, /flagshipProduct/);
    assert.doesNotMatch(footer, /currentProducts/);

    assert.doesNotMatch(home, /FutureCapabilities|PlatformPreview/);
    assert.doesNotMatch(hero, /\/products\/(launch|presence)/);
    assert.doesNotMatch(platform, /Launch|Presence|Coming Soon|\$3,?500|\$399/);

    for (const product of futureProducts) {
      assert.equal(product.status, "future");
      assert.match(product.statusLabel, /hypothesis/i);
    }
  });

  it("renders public surfaces without speculative product promotions", () => {
    const headerHtml = renderToStaticMarkup(createElement(Header));
    const footerHtml = renderToStaticMarkup(createElement(Footer));
    const heroHtml = renderToStaticMarkup(createElement(Hero));
    const platformHtml = renderToStaticMarkup(createElement(ProductPlatform));
    const insightHtml = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(InsightHero),
        createElement(InsightHowItWorks),
        createElement(InsightSample),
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
      ["insight landing", insightHtml],
      ["get started", getStartedHtml],
    ] as const) {
      assert.doesNotMatch(html, speculativeCopy, `${label} leaked speculative copy`);
    }

    assert.match(headerHtml, /Insight/);
    assert.match(headerHtml, /How It Works/);
    assert.match(headerHtml, /href="\/#how-it-works"/);
    assert.match(headerHtml, /Consult/);
    assert.match(footerHtml, /RiseCurrent Insight/);
    assert.match(platformHtml, /RiseCurrent Insight/);
    assert.match(insightHtml, /Public-homepage assessment limitation/);
    assert.match(insightHtml, /Sample assessment/);
    assert.match(getStartedHtml, /Website foundation help/);
    assert.match(getStartedHtml, /Ongoing improvement help/);
    assert.doesNotMatch(getStartedHtml, /Choose Launch, Presence/);
  });

  it("keeps informational Insight navigation separate from analyzer CTAs", () => {
    const insightPage = read("app/products/insight/page.tsx");
    const insightSections = read("components/products/InsightSections.tsx");
    const productsConfig = read("config/products.ts");

    assert.match(insightPage, /InsightHero/);
    assert.match(insightSections, /getInsightUrl\("\/analyze"\)/);
    assert.match(insightSections, /Public-homepage assessment limitation/);
    assert.match(insightSections, /Sample assessment/);
    assert.match(productsConfig, /href: "\/products\/insight"/);
    assert.match(productsConfig, /getInsightUrl\("\/analyze"\)/);
  });

  it("redirects retired product URLs reversibly to Insight", () => {
    const nextConfig = read("next.config.ts");
    assert.match(nextConfig, /permanent:\s*false/);
    for (const path of retiredProductPaths) {
      assert.match(nextConfig, new RegExp(path.replace(/\//g, "\\/")));
    }
    assert.match(nextConfig, /destination:\s*"\/products\/insight"/);
  });

  it("does not surface unvalidated prices on active public get-started copy", () => {
    const model = read("lib/get-started/model.ts");
    const experience = read("components/get-started/GetStartedExperience.tsx");
    const result = read("components/get-started/GetStartedResult.tsx");

    assert.doesNotMatch(model, /Starting at \$3,500|Starting at \$399/);
    assert.doesNotMatch(experience, /Starting at \$3,500|Starting at \$399|Available now/);
    assert.doesNotMatch(result, /publishedStartingPrice|\/products\/launch|\/products\/presence/);
  });

  it("preserves commercial productInterest identifiers", () => {
    const attribution = read("lib/attribution.ts");
    assert.match(attribution, /\["launch", "presence", "not-sure"\]/);
    assert.match(attribution, /launch_page/);
    assert.match(attribution, /presence_page/);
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
    assert.doesNotMatch(read("lib/get-started/validate.ts"), /Choose Launch, Presence/);
    assert.doesNotMatch(
      read("lib/commercial-leads/handle-get-started.ts"),
      /Choose Launch, Presence/,
    );
  });
});
