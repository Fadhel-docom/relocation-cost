# B31 — Live acceptance and B20 distribution work

**Date:** 2026-12-03  
**B31 implementation:** PR #319, merged by Claude to `main` at `76ec0d82a86f3d7a40e330c5d958a2ef3c77034e`.  
**Production deployment:** Vercel `dpl_CXU1FJzAU5MFBFRUUdHuxsowp8DY`, state `READY`, production alias `https://relocation-cost-psi.vercel.app`.

## Live deployment evidence

- Direct Vercel deployment fetch of `/calculator/`: HTTP 200.
- Returned HTML includes `<meta name="build-commit" content="76ec0d8...">`, the `#quote-comparator` section, quote inputs and the refundable-deposit input.
- GitHub Actions on the merged commit: Build #1076 SUCCESS; Validate calculator and site #320 SUCCESS; Verify live site #283 SUCCESS; IndexNow #86 SUCCESS.
- Verify live site #283 ran `tools/verify-live.mjs` against the published site and expected SHA. It reported OK for homepage, calculator, methodology, route hub, CA→TX, quote-reading guide, truck-size guide, address-change guide and employer-package guide; robots.txt returned HTTP 200.
- An earlier generic web-index fetch displayed stale calculator HTML. The live deployment fetch and verify-live workflow both matched commit 76ec0d8; this was stale fetch/cache data, not a deployment failure.

## Five acceptance criteria

| Criterion | Result | Evidence |
|---|---|---|
| Arithmetic: adjusted quote equals visitor-entered base plus visitor-entered additional fees only | PASS | `compareQuotes` returns `adjustedTotal: base + additionalFees`; regression test asserts $5,000 + $425 = $5,425 and $125 difference. Deployed HTML includes the bundled implementation. |
| Input integrity: required amount, non-negative finite amounts, upper bound; blank optional fees are zero | PASS | Pure-function tests cover missing base, negative, Infinity, over-limit, malformed quote arrays and blank optional fees. Build #1076 and Validate #320 are green. Inputs cap at $1,000,000. |
| Quote certainty: binding, non-binding, not-to-exceed and unknown are shown without reinterpretation | PASS | Deployed selector contains all four options; render maps each selection to a clear label and invalid values fall back to unknown. Regression covers all four. |
| Comparable scope: packing, valuation/protection, storage, access and fuel differences/unknowns surfaced | PASS | Deployed UI exposes five service categories; unknown is never treated as a match; an “extra fee” with no amount is flagged. Regression covers differing scope, two unknown scopes and missing fee amount. |
| Privacy and UX: browser-tab only, no storage/network/analytics payload; responsive layout | PASS | Component contains no localStorage, sessionStorage, fetch, sendBeacon or analytics tracking; input values are read only from the current DOM; layout uses `grid gap-5 lg:grid-cols-2`; regression asserts privacy boundary, responsive class and disclosure. Site-wide Vercel Analytics is separate and receives no quote values from this component. |

**Accessibility limits:** automated rendered-page checks on the merged PR reported 56 page views/scenarios and zero problems at 375px and 1280px in light/dark. No physical-phone or screen-reader audit was performed. PASS here means the stated product acceptance criteria and automated checks passed; it is not a WCAG certification.

## B20 — Product-led discovery changes prepared in this PR

- Homepage and calculator SEO title/description now state moving-cost calculator and written-quote comparison intent.
- Calculator H1 and WebApplication structured metadata now describe both the moving-cost calculator and quote comparison.
- Contextual internal links to `/calculator/#quote-comparator` added from the homepage, quote-reading guide, DIY-vs-movers guide and employer-package guide.
- Three article drafts added under `docs/marketing/drafts/`: comparing two moving quotes; binding vs non-binding estimates; and a ten-point quote comparison checklist.
- Drafts are editorial-only Markdown files, not routes, not published and not in the sitemap. Each includes publication review notes and links to the tool.

## Guardrails

No market prices, price coefficients, moving-cost formula, route data, quote collection, quote storage/transmission, new analytics, GA4, indexing requests or sitemap changes. No traffic or click uplift is claimed. Reassess performance only after deployment and sufficient exposure; do not repeat GSC analysis as part of this delivery.
