# Weekly search visibility review — 2026-12-28

## Executive decision

Read-only audit of the verified production property `https://relocation-cost-psi.vercel.app/`, current GSC and Bing data, live calculator/methodology content, the value-before-publishing law, backlog, competitor research and latest Claude handoff (2026-12-11). No production change is justified this week. Keep B25 as the active P0 indexing task: authenticated Google Search Console Live URL Test for `/calculator/`, followed by one indexing request only if the live test passes.

## Google Search Console

Property: `https://relocation-cost-psi.vercel.app/`; Search type: Web; final data in Pacific Time.

| 28-day window | Impressions | Clicks | CTR | Impression-weighted avg. position |
|---|---:|---:|---:|---:|
| 2026-10-31–2026-11-27 | 634 | 1 | 0.158% | 40.36 |
| 2026-11-28–2026-12-25 | 320 | 2 | 0.625% | 32.18 |
| Change | -49.5% | +1 | +0.467 pp | improved 8.18 positions |

The two clicks in the current window came from:
- `/moving-cost/fl-to-ma/`: 25 impressions, 1 click, average position 7.7.
- `/guides/moving-cost/`: 2 impressions, 1 click, average position 5.5.

The homepage received 153 impressions, 0 clicks, average position 42.2. The top page/query tables are small and may omit anonymized rows; do not attribute the two clicks to a specific query.

Selected query rows (all listed with zero clicks): `relocation package calculator` 35 impressions / position 34.0; `relocation expenses calculator` 19 / 40.9; `relocation calculator` 5 / 15.0; `relocation cost calculator` 4 / 19.5; `calculate relocation costs` 14 / 50.4; `how to calculate relocation costs` 14 / 54.2.

Google generative-AI search scope: 5 impressions, 0 clicks across three route pages. This is Google Search generative-AI feature reporting, not proof of citations in ChatGPT or another answer engine.

## Indexing and sitemap

Cached URL Inspection (not Live URL Test):
- Homepage: indexed, last crawl 2026-10-21; declared and Google canonical match.
- `/calculator/`: URL unknown to Google.
- `/methodology/`: URL unknown to Google.
- `/moving-cost/`: indexed, last crawl 2026-12-17; declared and Google canonical match.
- `/moving-cost/cities/`: URL unknown to Google.

GSC sitemap inventory: `sitemap-0.xml` and `sitemap-index.xml` each report 116 submitted, 0 errors, 0 warnings, not pending; last downloaded 2026-12-19 and 2026-12-20 respectively. The API's `indexed=0` field is not a reliable site-wide index count and must not be interpreted as zero indexed pages.

The connected API does not provide the authenticated UI Live URL Test, Page indexing reason groups or Request indexing action. No repeat submission or indexing request was made because no new technical defect was reproduced.

## Bing Webmaster Tools

Verified site: `https://relocation-cost-psi.vercel.app/`.
- Daily totals: 20 impressions, 0 clicks over 2026-10-07–2026-12-26.
- Top-query and top-page reports contain only 13 and 12 rows respectively and include noisy / irrelevant query strings. Do not use them as a representative demand sample or copy query text into public logs.
- Crawl issues report: no rows.
- Crawl statistics: 81 daily rows through 2026-12-27. On 2026-12-24 the API reports 2 crawl errors and 1 HTTP 4xx; it provides no corresponding URL in the issues report, so the affected URL and cause remain unknown. No 5xx, DNS failures or robots blocks appear in the latest sample.
- The reported `in_index` counter falls from 73 on Dec 14 to 52 on Dec 27. Treat this as a Bing report anomaly / possible index-count change requiring URL-level confirmation, not as a proven loss of 21 pages.
- Valid `sitemap-0.xml`: Success, 115 URLs, last crawled 2026-11-08. `sitemap-index.xml`: Success, last crawled 2026-10-18. Old standalone feed entries for `/calculator/`, `/guides/moving-cost/`, `/moving-cost/` and `/` are marked empty; do not resubmit these page URLs as feeds.
- Bing URL inspection for `/calculator/` has last crawl 2026-11-08 and zero-valued status/document/anchor fields; `/moving-cost/` last crawl 2026-11-24. Child URL listing under `/moving-cost/` returned empty. These records appear stale/incomplete and do not establish a current HTTP failure.

## Live product and competitor review

Production calculator and methodology pages were reviewed. The calculator already communicates that it is a planning estimate, not a quote; defaults to approximate state-centre distance but lets visitors enter driving miles; leaves unknown costs out rather than treating them as free; separates employer support and cash reserve; and labels the ±20% band as a fixed planning range, not a statistical interval. The methodology page discloses the formula, assumptions, source dates and known limitations. No copy or formula change is justified from this evidence alone.

New competitor evidence:
- MovingPriced's methodology page says it was updated 2026-12-26 and describes dated public-price readings, federal rule references, source-by-source provenance and a corrections log. Its calculators hub says updated 2026-12-27 and lists 25 tools. These are the competitor's own published claims, not independently audited performance or data accuracy: https://www.movingpriced.com/methodology/ and https://www.movingpriced.com/calculators/.
- moveBuddha's live calculator continues to claim monthly additions to a multi-source pricing dataset and real-time market signals; those are publisher claims, not independently verified here: https://www.movebuddha.com/moving-cost-calculator/.

Opportunity is documentation discipline, not imitation: keep our source periods, last-checked dates, assumptions and exclusions explicit. Do not add price points, new calculators or claims of comparative accuracy while the owner-paused B15/B16/B24 pricing track remains protected.

## Actions, limits and next task

- Inspected main branch and open PR #337. It was 8 commits ahead and 2 behind main with no submitted reviews, so it was not safe to append to. After creating this current report on a fresh branch, closed #337 unmerged as superseded; PR #338 is the sole current review target.
- No application code, metadata, sitemap, robots, routes, prices, equations, coefficients, analytics, indexing submissions or production settings changed.
- No build/test was run because this PR is documentation-only. No production deployment is claimed.
- Live URL Test, GSC Page indexing reason groups / Crawl Stats UI, and Bing's exact URL for the Dec 24 4xx remain unavailable from the connected APIs.
- Next: authenticated GSC Live URL Test for `/calculator/`; if it passes, request indexing once and record the result. If it fails, fix only the reproduced cause. Recheck the homepage crawl after 2027-01-08 as requested by Claude. Do not change homepage copy before the existing 28-day measurement window ends.

## Sources

- Google Search Console connected property: performance, URL Inspection and sitemap inventory, retrieved 2026-12-28.
- Bing Webmaster Tools connected verified site: performance, feeds, URL inspection, crawl issues and crawl statistics, retrieved 2026-12-28.
- Production calculator: https://relocation-cost-psi.vercel.app/calculator/
- Production methodology: https://relocation-cost-psi.vercel.app/methodology/
- MovingPriced methodology: https://www.movingpriced.com/methodology/ (updated 2026-12-26; retrieved 2026-12-28).
- MovingPriced calculators: https://www.movingpriced.com/calculators/ (updated 2026-12-27; retrieved 2026-12-28).
- moveBuddha calculator: https://www.movebuddha.com/moving-cost-calculator/ (retrieved 2026-12-28).
