# Search visibility baseline — 2026-12-05

## Scope and sources
- Repository: `Fadhel-docom/relocation-cost`, branch `main` at `1bfcd96ba671c070ee16035cf7f00eb30a833f12`.
- Google Search Console property: `https://relocation-cost-psi.vercel.app/` (connected through OpenSEO).
- Bing Webmaster Tools property: `https://relocation-cost-psi.vercel.app/` (verified and connected).
- Google period: 2026-11-05 through 2026-12-02, final data. Bing reports are provider-returned daily/top-row reports; do not compare their date window or totals directly with GSC.
- Read-only checks only. No live URL tests, indexing requests, sitemap submissions, production edits, GA4 setup, paid research, or AI tracker runs.

## Google Search Console
- Daily total: **571 impressions, 1 click** (CTR about 0.18%); the single click is on 2026-12-02.
- Device rows: mobile **54 impressions / 1 click**, desktop **517 / 0**.
- Homepage page row: **472 impressions / 0 clicks**, average position 41.1.
- The only clicked page row is `/moving-cost/fl-to-ma/`: **15 impressions / 1 click**, average position 23.3.
- Query rows (all mapped to homepage in the query+page report):
  - `relocation package calculator`: 78 impressions, avg position 32.8.
  - `relocation expenses calculator`: 34, position 33.4.
  - `relocation cost calculator`: 22, position 29.6.
  - `relocation costs calculator`: 7, position 23.1.
  - `relocation compensation calculator`: 21, position 49.7.
  - `relocation tools calculator`: 36, position 41.5.
- Interpretation: Google is associating the homepage with calculator-intent searches, but rankings are mostly beyond the first page and the homepage has no clicks in this period. Do not infer that a title change alone will fix ranking or CTR.

## Google URL Inspection (stored index status; not a live test)
- Homepage: Submitted and indexed; robots allowed; successful fetch; Google and declared canonical match.
- `/calculator/`, `/moving-cost/`, `/moving-cost/cities/`, `/methodology/`, and `/guides/employer-relocation-package/`: URL is unknown to Google; robots, fetch and indexing fields unspecified.
- `/compare-moving-company-quotes/`: Discovered - currently not indexed; sitemap references are present.
- The API inspection does not run a live crawl. A live URL Test and any Request indexing action still require the owner in Search Console UI. Start with `/calculator/` only after checking live fetch, robots, canonical and rendered content.

## Bing Webmaster Tools
- The daily totals report returned **18 impressions and 0 clicks** across the available report rows.
- Top useful query evidence: `cost to move from ohio to florida` (10 impressions across reported dates), `moving from dallas to houston` (2), and `relocation package calculator` (1). Some unrelated query rows are omitted from this report.
- Top page evidence: `/moving-cost/oh-to-fl/` had 11 impressions across reported dates; other visible pages include the Dallas–Houston city route, `/guides/checking-a-mover/`, `/guides/employer-relocation-package/`, `/guides/reading-a-moving-quote/`, and `/calculator/`.
- Crawl diagnostics: issue report returned no current rows. Daily stats on 2026-12-03 showed 75 URLs in index and 86 successful 2xx responses; this is a provider snapshot, not a verified count of all sitemap URLs.
- Main sitemap `/sitemap-0.xml`: 115 URLs, status Success, last crawled 2026-11-08. Sitemap index status Success, last crawled 2026-10-18. Several older standalone feed submissions (including `/calculator/`, `/moving-cost/` and homepage) are marked empty; do not resubmit them as sitemaps.
- Bing URL inspection: homepage last crawled 2026-10-03; `/calculator/` 2026-11-08; `/moving-cost/` 2026-11-24; quote-comparison guide discovered 2026-12-05 and crawled 2026-12-05. The API returned HTTP status 0 for these inspection records, so it does not establish a current HTTP response.

## First small experiment proposed for Claude
- File: `src/pages/index.astro` only for production-facing copy.
- Keep SEO title and meta description unchanged; they already include US moving cost and relocation package calculator language.
- Change only the homepage hero H1, supporting sentence and primary button label to state the actual calculator task more directly: calculate moving costs and compare employer relocation support.
- Rationale: 78 impressions for `relocation package calculator`, 34 for `relocation expenses calculator`, 22 for `relocation cost calculator`, and 21 for `relocation compensation calculator` currently map to the homepage. The current H1 focuses on a full moving budget and is less explicit about the calculator's two key jobs.
- Measurement: preserve this snapshot; after the change is approved and deployed, compare the same page/query cluster over the next 28 complete GSC days, recording clicks, impressions, CTR and average position. Do not claim uplift from rankings alone; no GA4 is connected.
- This is a single-copy experiment, not a claim that wording alone will solve indexing. No broad page generation, pricing changes, or paid tools.

## Guardrails
- Pricing-accuracy work remains paused by owner decision. Do not merge PR #327 or #328.
- No price, formula, coefficient, calculator logic, or estimate disclaimer changes.
- No production deployment before Claude review and merge.
- Recheck unknown Google URLs around 2026-12-10; live test and indexing request remain owner UI actions.
