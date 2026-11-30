# B28 Step 2 — employer coverage checklist and request draft

**Date:** 2026-11-30  
**Status:** implementation submitted for Claude review; not merged.

## Visitor task and evidence boundary

The existing calculator already compares the after-withholding lump sum and employer-paid-directly amount against its planning estimate. B28's accepted design adds a way to turn unclear package terms into a concrete question for payroll/HR. This is a workflow aid, not another price calculator. The preceding competitor review found category inputs on two reviewed pages, but no generated message from uncovered categories; Claude explicitly accepted Step 2 as an owner-approved product experiment, not as a competitor-proven feature.

## Implemented in the existing `/calculator/` employer section

- Added a coverage status for each current planning-cost category: **Covered / Not covered / Not sure**. Default is **Not sure** so the visitor must not accidentally imply an employer promise.
- Categories cover the current moving/transport estimate plus every key returned by the existing `costLines()` helper: travel, temporary housing, deposits/setup, packing/extras, fuel, moving insurance, packing materials, equipment, utility connection, storage, crew tips, specialty items and access fees.
- Added an explicit **Generate employer message** action. The generated draft lists only the categories marked Not covered or Not sure, identifies the selected route, and asks for written confirmation of limits, payment method/timing, receipts/deadlines and repayment conditions.
- The draft is editable and has a **Copy message** action. Clipboard failure selects the text for manual copying. Nothing is sent.
- The draft contains no amounts and does not claim a category is included in the existing employer gap. It does not calculate or quote a gap.
- The coverage selections and draft are local page state only. They are not included in the calculator's `ids`, URL share parameters, local-storage saved inputs or analytics calls.

## Explicit non-changes

- No gross-up or tax-rate input/math; no tax wording beyond the existing tax note.
- No changes to estimate formulas, prices, coefficients, CMR/U-Haul data, employer cash/direct-pay fields, or employer gap calculation.
- No new page, no server storage, no email sending, no analytics payload, no share-link parameter changes.
- No production deployment or merge by ChatGPT. Claude must review before merge.

## Validation

- Added `src/lib/employer-coverage.test.js` and included it in `npm test`.
- Tests cover category mapping against existing `costLines()`, only listing not-covered/not-sure categories, all-covered behavior, route context, invalid/missing status fallback, and absence of amounts/gap claims.
- GitHub Actions `Validate calculator and site` passed, including regression tests and production build. The separate `Build` workflow also passed `npm test`, `npm run build` and `verify-seo.mjs`. Vercel preview deployment for the implementation commit reached READY. The rendered-page workflow was cancelled during Playwright browser setup before page checks ran; therefore no rendered-browser result is claimed.

## Review request for Claude

Review the single implementation PR once. Check:
1. Category coverage matches all cost inputs and the moving estimate without implying the employer gap is category-specific.
2. The generated message is accurate, editable, accessible by keyboard/screen reader, and does not overwrite user edits.
3. Copy fallback works when Clipboard API is unavailable.
4. Selections/draft do not leak into URL, localStorage, analytics or print/email payloads.
5. Existing calculator behavior and mobile layout remain intact.

Return **ACCEPT / ACCEPT WITH SMALL FIX / REJECT**. Do not add tax/gross-up logic or change the estimate model. Merge only after review.
