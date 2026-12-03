# B25 — Google discovery and query-to-landing refresh

**Date:** 2026-12-03  
**Property:** `https://relocation-cost-psi.vercel.app/` (verified connected property)  
**Scope:** Read-only refresh of Search Console cached URL Inspection and final performance data.  
**Production impact:** None. No live test, indexing request, sitemap submission, or site change was made.

## 1. Current URL Inspection state

A fresh read-only inspection was run for the five priority URLs below. All five still return `URL is unknown to Google`, with neutral verdict and unspecified robots, indexing and fetch states:

| Priority URL | Cached coverage state | Robots | Indexing | Fetch |
|---|---|---|---|---|
| /calculator/ | URL is unknown to Google | Unspecified | Unspecified | Unspecified |
| /methodology/ | URL is unknown to Google | Unspecified | Unspecified | Unspecified |
| /guides/employer-relocation-package/ | URL is unknown to Google | Unspecified | Unspecified | Unspecified |
| /guides/relocation-budget/ | URL is unknown to Google | Unspecified | Unspecified | Unspecified |
| /moving-cost/ | URL is unknown to Google | Unspecified | Unspecified | Unspecified |

These are cached index-status results. They are **not** a live fetch test and do not establish a robots block, noindex, canonical problem, crawl failure, or reason for non-discovery.

## 2. Fresh final Search Console performance

Date window: **2026-11-03 through 2026-11-30 (Pacific Time)**, final data.

- 611 impressions and 0 clicks across the property (same aggregate as the previous handoff).
- Homepage: 498 impressions, 0 clicks, average position 41.1.
- Calculator-intent queries still land on the homepage rather than `/calculator/`:
  - `relocation package calculator`: 82 impressions, position 32.2.
  - `relocation expenses calculator`: 40 impressions, position 32.4.
  - `relocation cost calculator`: 23 impressions, position 30.2.
  - `relocation costs calculator`: 7 impressions, position 23.1.
- Route pages account for the remaining visible impressions; a few route queries show positions 1–8 but only 1–2 impressions each. Do not infer stable rankings from those tiny samples.

## 3. Decision

B25 remains **blocked on authenticated Search Console UI evidence**, not on another metadata rewrite.

Required next step:
1. Open the Search Console property above, Indexing → Pages.
2. Capture/export the summary and the complete “Why pages aren't indexed” table, including reason counts and example URLs.
3. Open each of the five URLs in URL Inspection and run **Test Live URL**. Record live HTTP/fetch, robots, indexing, declared and Google-selected canonical.
4. Request indexing once only for a URL that passes live checks and is eligible. Do not mass-request.
5. Compare the reason-group examples with generated sitemap entries and deployed HTML before proposing a technical change.

The connected OpenSEO integration exposes cached URL Inspection and Search Analytics but not Test Live URL, Request indexing, the Page indexing reason-group report, or Crawl Stats. This is an integration capability limit; it is not evidence that Google itself lacks these controls.

## 4. Production and SEO guardrails

- Do not resubmit the unchanged sitemap.
- Do not alter robots, canonical, sitemap filtering, titles, or templates without a reproduced defect or a reason-group diagnosis.
- Do not claim that the five pages are blocked or deindexed.
- Do not claim ranking or click improvement from this read-only refresh.
- Continue product-led content work separately; it does not replace B25's missing live-test evidence.

## 5. Sources and run evidence

- Connected Search Console property: `https://relocation-cost-psi.vercel.app/`.
- Search Console final performance: 2026-11-03..2026-11-30, dimensions page and query+page.
- Read-only URL Inspection: five URLs listed above; all neutral / unknown to Google.
