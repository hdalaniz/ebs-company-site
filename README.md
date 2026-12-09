# RiseCurrent

Public company site for RiseCurrent. The flagship product is **RiseCurrent Insight** — free, evidence-backed website growth assessments for home-service businesses. Personalized assistance is available as a service relationship via Get Started / consultation.

See `docs/product-strategy-v2.md` for Product Strategy V2.

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Insight links

- Informational landing: `/products/insight`
- Assessment CTAs use `getInsightUrl("/analyze")`, which defaults to the production analyzer at `https://ebs-insight.vercel.app/analyze`
- Optionally set `NEXT_PUBLIC_EBS_INSIGHT_URL` to another origin (no `/analyze` path) to override that default

`https://ebs-insight.vercel.app` is the customer-facing hostname. `https://ebs-insight-v2.vercel.app` remains an internal fallback alias for the same Insight application.

## Verify

```bash
npm run verify
```

Runs lint, typecheck, tests, and production build.
