# RiseCurrent brand guidelines (company site)

## Brand

- Public master brand: **RiseCurrent**
- Do not publish "RiseCurrent Systems LLC" until the LLC is formed
- Preserve light Pacific Northwest identity: warm surfaces, navy typography, teal CTAs, scenic photography

## Product positioning (Strategy V2)

- Flagship / only publicly promoted software product: **RiseCurrent Insight**
- Primary CTA: **Run Free Assessment** → `getInsightUrl("/analyze")`
- Informational product navigation: `/products/insight`
- Secondary path: **Request Consultation** → `/get-started`
- Personalized assistance is a service relationship, not a named software product
- Do not promote speculative products or unvalidated prices on active public surfaces

See `docs/product-strategy-v2.md` for the full strategy record, including that company-site PR #7 is superseded by RC-P2-005A.

## Visual system

Follow `.cursor/rules/03-design.mdc`. Prefer existing components and design tokens. No broad redesigns during messaging sprints.

## Internal identifiers

Preserve technical identifiers where renaming adds risk, including:

- `NEXT_PUBLIC_EBS_INSIGHT_URL`
- `getInsightUrl`
- Commercial-lead productInterest values (`launch`, `presence`, `not-sure`)
- Attribution sources such as `launch_page` / `presence_page`
