import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  currentProducts,
  flagshipProduct,
  futureProducts,
  retiredProductPaths,
} from "@/config/products";
import { ctaCopy } from "@/config/site";

function read(path: string) {
  return readFileSync(path, "utf8");
}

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
});
