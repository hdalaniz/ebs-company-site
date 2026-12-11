# RiseCurrent Product Strategy V3

**Status:** Founder-approved direction (2026-12-10, Sprint 00B).  
**Scope:** Company-site agent/docs alignment mirror. Concise; derived from the Project Library `docs/product-strategy-v3.md`.

Supersedes conflicting parts of Product Strategy V2 and older EBS-era product requirements. Historical V2 text is preserved in `docs/product-strategy-v2.md`.

## Approved sources of detail

Detail lives in the Project Library (do **not** copy or rewrite those bodies into this repo unless a future task requires it):

- Project Library `docs/risecurrent-insight-prd.md` — approved product requirements
- Project Library `docs/risecurrent-insight-roadmap.md` — incremental delivery through private beta, plus Sprint 00B foundation-alignment addendum

Where this summary’s wording differs from the PRD or Roadmap (for example product-match counts, optional-URL timing, or suggested commit messages), **defer to the PRD and Roadmap**. This file records founder-stated Strategy V3 decisions for company-site agents and points at those sources.

## Direction

RiseCurrent Insight evolves from a website analyzer into a unified AI-powered **Business Growth Assessment** and **Product Recommendation Platform**. The existing website analyzer remains an optional assessment component.

RiseCurrent builds focused **Micro-SaaS** products, not a CRM or field-service management platform.

Proposed product concepts (**not currently available** capabilities; must not be presented as live on public pages or in Production):

- AI Receptionist
- Missed Call Text-Back
- AI Website Assistant
- Smart Contact Form
- Estimate Follow-Up
- Review Assistant
- Customer Reactivation
- Appointment Reminders
- Website Development
- Workflow Automation

## V1 requirements (summary; PRD is authoritative)

- One unified Business Growth Assessment with an optional website URL (optional-URL behavior ships per Roadmap timing — Sprint 02+ — not as an incomplete Production path)
- Premium entry and minimalist guided adaptive questionnaire; essential business profile; goals per PRD (**select up to three**)
- Six categories: digital presence, lead capture and communication, sales and conversion, reputation and trust, customer retention, operational efficiency
- Target 10–15 questions and 3–5 minutes
- V1 data sources: questionnaire responses and existing website analysis only
- Hybrid rules-based and AI engine; evidence-supported scoring and coverage per PRD (Roadmap: hybrid intelligence in Sprint 04; no unsupported scores)
- Product matches per PRD: **zero to three** eligible products, with proposed products never presented as available
- Free complete results without mandatory registration or contact information
- Optional secure report links, email delivery, product interest, early access, and consultations (secure report links and email delivery deferred to Sprint 07 per Roadmap)
- Protected essential administration

## Approved decisions that bind this repo (2026-12-10)

1. Adopt this direction.
2. Preserve the website analyzer as an optional assessment component.
3. V3 supersedes conflicting older EBS requirements.
4. EBS-70 (Growth Assessment redesign) is consolidated into the PRD and roadmap; issue history is preserved.
5. Scoring: evidence-supported category scoring plus coverage indicators; no invented vanity metrics; rules finalized in Sprint 04.
6. **Existing root routing and the three Get Started consultation topics stay unchanged for now.** Company-site CTA changes are deferred until the new assessment is functional.
7. **Public production stays stable.** The new assessment is developed in development and Preview environments. A no-website or incomplete assessment flow must not be exposed to public production users. Proposed Micro-SaaS products must not be presented as available on public pages.
8. A private beta precedes public release of the complete new assessment.
9. Secure report links and email delivery deferred to Sprint 07.
10. PR #42 is left untouched.
11. Local `npm ci` from the existing lockfile is approved when explicitly authorized (no upgrades).
12. Focused documentation and product-rule alignment with the RiseCurrent brand is approved; **no global EBS rename**.

## Unchanged in this repo

- Engineering OS 2.5 procedures (coordinator workflow, concurrency, independent QA, founder-gated Production)
- Temporary logo handling
- Evidence-grounded findings; no fabricated customer results; no unsupported product claims
- Technical identifiers: repository names, domains, env vars such as `NEXT_PUBLIC_EBS_INSIGHT_URL`, `getInsightUrl`, commercial `productInterest` values, API contracts, database identifiers

## Related

- `docs/product-strategy-v2.md` — partly superseded; preserved for history
- Project Library: `docs/product-strategy-v3.md` (canonical founder-stated decisions)
- Project Library: `docs/risecurrent-insight-prd.md`, `docs/risecurrent-insight-roadmap.md` (approved sources of detail)
