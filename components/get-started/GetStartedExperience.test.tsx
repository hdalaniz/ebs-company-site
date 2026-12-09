import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GetStartedExperience } from "@/components/get-started/GetStartedExperience";
import type { GetStartedContext } from "@/lib/attribution";

const baseAttribution: GetStartedContext = {
  productInterest: "launch",
  source: "launch_page",
  recommendationCategory: null,
  opportunityRef: null,
  fromInsightResults: false,
};

function inputTag(html: string, id: string): string {
  const match = html.match(new RegExp(`<input\\b[^>]*\\bid="${id}"[^>]*>`));
  assert.ok(match, `missing input ${id}`);
  return match[0];
}

describe("Get Started form", () => {
  it("renders a single-page form with preselected Launch interest and no prices", () => {
    const html = renderToStaticMarkup(
      createElement(GetStartedExperience, {
        initialProduct: "launch",
        productQuery: "launch",
        attribution: baseAttribution,
      }),
    );

    assert.match(html, /data-initial-product="launch"/);
    assert.match(html, /data-source="launch_page"/);
    assert.match(html, /Request a consultation/);
    assert.match(inputTag(html, "product-interest-launch"), /\schecked=""/);
    assert.doesNotMatch(
      inputTag(html, "product-interest-presence"),
      /\schecked=/,
    );
    assert.match(html, /Website foundation help/);
    assert.match(html, /Ongoing improvement help/);
    assert.match(html, /Business name/);
    assert.match(html, /Contact name/);
    assert.match(html, /Submit request/);
    assert.doesNotMatch(html, /Step 1|Continue|Change offer/);
    assert.doesNotMatch(html, /Starting at \$3,500|Starting at \$399|Available now/);
    assert.doesNotMatch(html, /Coming Soon|Launch|Presence/);
  });

  it("preselects Presence or Not sure from the entry context", () => {
    const presence = renderToStaticMarkup(
      createElement(GetStartedExperience, {
        initialProduct: "presence",
        productQuery: "presence",
        attribution: {
          ...baseAttribution,
          productInterest: "presence",
          source: "presence_page",
        },
      }),
    );
    const direct = renderToStaticMarkup(
      createElement(GetStartedExperience, {
        initialProduct: "not-sure",
        productQuery: null,
        attribution: {
          ...baseAttribution,
          productInterest: "not-sure",
          source: "direct_get_started",
        },
      }),
    );

    assert.match(
      inputTag(presence, "product-interest-presence"),
      /\schecked="/,
    );
    assert.match(inputTag(direct, "product-interest-not-sure"), /\schecked="/);
  });

  it("does not put the inquiry secret into the client module", () => {
    const source = readFileSync(
      "components/get-started/GetStartedExperience.tsx",
      "utf8",
    );
    assert.doesNotMatch(source, /COMMERCIAL_INQUIRY_SECRET/);
    assert.doesNotMatch(source, /RISECURRENT_COMMERCIAL/);
    assert.doesNotMatch(source, /@vercel\/analytics/);
  });

  it("wires validation a11y: alert summary, aria-invalid, describedby, first-field focus", () => {
    const source = readFileSync(
      "components/get-started/GetStartedExperience.tsx",
      "utf8",
    );
    assert.match(source, /get-started-validation-summary/);
    assert.match(source, /role="alert"/);
    assert.match(source, /aria-live="assertive"/);
    assert.match(source, /firstInvalidField/);
    assert.match(source, /data-field=\{field\}/);
    assert.match(source, /data-field=\{index === 0 \? name : undefined\}/);
    assert.match(source, /aria-invalid=\{invalid \|\| undefined\}/);
    assert.match(source, /fieldset[\s\S]*aria-invalid=\{invalid \|\| undefined\}/);
    assert.match(source, /aria-describedby=\{error \? errorId : undefined\}/);
    assert.match(source, /focusFieldRef\.current = firstInvalidField/);
    assert.doesNotMatch(source, /formHeadingRef\.current\?\.focus/);
  });
});
