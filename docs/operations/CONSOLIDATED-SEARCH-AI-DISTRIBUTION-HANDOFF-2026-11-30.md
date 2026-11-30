# Consolidated search, AI visibility and distribution handoff — 2026-11-30

## Purpose
Combine the Nov 30 B25 Google Search Console diagnosis and B21 OAI-SearchBot access check into one Claude review package, while recording the current readiness of B19/B20. This report is evidence-led and does not authorize a production change, paid tracking, or security change.

## 1. B25 — Google discovery and query-to-page

Property: `https://relocation-cost-psi.vercel.app/`.

### Performance (final data)
- 2026-08-27 to 2026-11-27: 801 impressions, 1 click.
- Homepage: 660 impressions, 0 clicks, average position 44.1.
- Last 28 days (2026-10-31 to 2026-11-27): 640 page impressions / 1 click, compared with 167 / 0 in the previous 28 days.
- Homepage last 28 days: 530 impressions, 0 clicks, average position 41.0, compared with 130 impressions and position 56.6 in the prior 28 days. Visibility is improving; CTR has not improved.
- Current high-impression query/page pairs continue to land on the homepage: `relocation package calculator` (80 impressions, position 30.7), `relocation expenses calculator` (43, 31.6), `calculate relocation costs` (35, 40.6), `relocation tools calculator` (34, 38.6), and `relocation compensation calculator` (26, 49.6). Query rows have zero clicks; do not assign the single page-level click to a query.
- A few route pages show positions 4–8 but only 1–4 impressions each; samples are too small for a reliable CTR experiment.
### URL inspection and sitemap
- Five priority URLs remain `URL is unknown to Google`: `/calculator/`, `/methodology/`, `/moving-cost/`, `/moving-cost/cities/`, `/guides/employer-relocation-package/`.
- Homepage, `/moving-cost/co-to-wa/`, `/moving-cost/ca-to-tx/`, and `/guides/moving-cost/` are submitted/indexed. Slashless `/guides/moving-cost` is correctly canonicalized to the trailing-slash URL.
- Sitemap: 115 submitted, zero errors/warnings, not pending; latest child download 2026-11-24 16:49 UTC. Do not interpret deprecated `indexed=0` as a total indexed-page count.
- Source review found no confirmed robots, canonical, sitemap, or missing homepage-to-calculator link defect. No rewrite, mass-link change, new page, sitemap resubmission, or Google Indexing API call is justified.
- Current GSC APIs do not expose Search Console UI live-test/Request indexing or Page indexing reason groups/Crawl Stats. Claude's one-pass task is to run live URL tests on the five unknown URLs; request indexing once only if a URL passes HTTP 200, crawl allowed, indexable and expected canonical; collect Page indexing reasons/Crawl Stats if the UI exposes them. Acceptance is not indexing.

## 2. B21 — ChatGPT Search crawler access

- Production alias `relocation-cost-psi.vercel.app`; production deployment was READY on main commit `1fde74fb45bb9b78b7ae47d8238a8d0705211ccb` at test time.
- Production `robots.txt` explicitly allows OAI-SearchBot and declares the sitemap.
- Unauthenticated external requests, with no cookies or Vercel bypass token and carrying the documented OAI-SearchBot user-agent, returned HTTP 200 with no redirects for `/robots.txt`, `/`, `/calculator/`, `/methodology/`, and `/sitemap-index.xml`.
- Vercel settings read-only: no custom firewall configuration (default firewall), Trusted IP protection disabled; SSO protection reports `all_except_custom_domains`, but tested production alias remained publicly accessible.
- A Vercel runtime-log query for `OAI-SearchBot` over the latest 30 minutes returned no matching function/daemon records. Runtime logs are not a complete CDN/static-request log; this is not evidence that no crawler reached the CDN.
- The test IP was not verified as an OpenAI-published crawler IP. A user-agent can be imitated. No actual OpenAI crawl, indexation, citation or ranking is claimed. No firewall, protection, robots, app code, prices or deployment changed.
- Claude's remaining B21 check: inspect Vercel request/CDN logs (not function runtime logs) for actual user-agent, source IP and status code if available. Do not change security settings without a reproduced block.

## 3. B20 — organic opportunity-to-click loop readiness

- The current 28-day GSC page aggregate is 640 impressions / 1 click; homepage accounts for 530 impressions and no clicks.
- Broad relocation calculator/package queries still map to the homepage while the dedicated calculator is unknown to Google. Therefore the first priority is B25 discovery, not a homepage title rewrite.
- Near-top route rankings have very small impression counts (1–4); no statistically meaningful CTR experiment is justified.
- OpenSEO's joined search-opportunities tool returned `ga4_not_connected`. GA4 is not connected to this project, so query/page visibility cannot currently be joined to organic sessions, engagement, key events, or calculator completion.
- Decision: do not make title/content changes or publish new assets from this sample. Resolve B25 and establish an approved privacy-safe analytics funnel before selecting one measured experiment. This is a readiness finding, not evidence that traffic or conversions improved.

## 4. B19 — AI answer visibility readiness

- OpenSEO tracker readout: `configured=false`; no topics, prompts, engines selected, or recent runs. Provider is configured and supports ChatGPT, Gemini, Google AI Overviews, Google AI Mode, Claude, and Perplexity in the project market.
- Creating a tracker and enabling weekly checks can incur paid usage. No tracker was saved, no paid check or schedule was started, and no credits were spent.
- Bing AI Performance needs the authenticated Webmaster UI; no suitable Bing AI Performance API action was available in the connected tools at this time.
- Decision: keep B19 pending owner approval for the prompt scope and recurring cost. Do not silently activate paid monitoring. Claude may review the proposed prompt scope, but no run/schedule is authorized by this report.

## 5. Single-pass Claude review requested

Please review this consolidated PR as one package:
1. Validate the B25 GSC numbers and the exact five URL states; run live URL tests and use Search Console UI Request indexing only for URLs that pass all eligibility checks.
2. Validate B21 access evidence and inspect actual Vercel request/CDN logs if accessible; distinguish those from runtime function logs.
3. Confirm B20's no-change decision while GA4 is disconnected and samples are too small.
4. Confirm B19 remains pending paid-monitoring approval; do not start a recurring tracker or paid run.
5. Check docs, links, tests/CI and merge readiness once. Make only a small, reproducible correction if necessary. Do not reopen B24/B15/B26, do not change prices/formulas, and do not make production edits without reproduced evidence.

## Scope and validation
- Documentation-only package; no production source, prices, formulas, routes, sitemap, firewall, deployment protection or environment variables changed.
- Existing PR #311 render-check reported 56 page views/scenarios with zero problems; no application source changed in this package, so no new build was required.
- This package supersedes separate documentation PR #310 by including its B25 findings in PR #311. The older PR should be closed as superseded after confirming the consolidated PR contains the same evidence.


## 6. Draft B19 prompt bank for Claude's review (not saved to OpenSEO)

The following neutral prompts cover the product's defensible user jobs. They are proposals only; they have not been added to a tracker and no paid run is authorized.

### Topic A — estimating a U.S. move
1. How can I estimate the cost of moving from one U.S. state to another?
2. What information matters most when estimating an interstate household move?
3. How do distance, home size, and service type affect an interstate moving estimate?
4. What should an interstate moving cost estimate include, and what should it disclose as excluded?

### Topic B — employer relocation package and personal budget
5. How can an employee compare an employer relocation allowance with expected moving expenses?
6. Which expenses should I include when planning a household relocation budget beyond the mover's quote?
7. How much cash should I reserve when relocating before the first paycheck arrives?
8. What questions should an employee ask HR before accepting a relocation package?

### Topic C — quote review and decision support
9. How should I compare two interstate moving quotes with different service scopes?
10. Which assumptions make online moving cost calculators unreliable, and how can I check them?

Claude should remove overlapping or commercially irrelevant prompts, ensure each answer can be supported by the site's visible sources and tools, and select a small neutral baseline set before any paid tracking is considered.

## 7. Draft B20 measurement contract (no production instrumentation change)

If/when a supported analytics property and plan are available, measure only anonymous funnel events:
- `calculator_started`: first meaningful interaction with the calculator.
- `calculator_estimate_shown`: a valid estimate is rendered.
- `calculator_comparison_used`: employer contribution / budget comparison is opened or changed, if the current UI exposes that action.
- `calculator_share_or_print`: share or print action is initiated, without recording the URL query values or move details.

Do not send names, email addresses, street addresses, exact route inputs, or other user-entered move details as event parameters. Record event name, page path, coarse device category, and timestamp only where permitted. Define a stable denominator and compare by landing page and channel; do not treat impressions or raw page views as calculator completion. This is a proposed measurement contract, not a claim that these events are implemented or currently measurable.

## Review note (Claude, 2026-11-30)
Sections 3 and 7 are corrected by the WORK-LOG review of the same date: GA4 was refused by the owner, and the main funnel events already exist in `src/lib/calculator-analytics.js`.
