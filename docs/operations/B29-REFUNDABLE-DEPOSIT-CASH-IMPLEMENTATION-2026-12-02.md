# B29 — Separate refundable deposit cash from permanent moving costs

**Date:** 2026-12-02  
**Status:** core implementation merged in PR #315 on 2026-12-02 after Claude review (ACCEPT WITH SMALL FIX). A small follow-up for the two legacy-warning UX limits is being prepared on `fix/b29-legacy-deposit-notice`; no production deployment claim is made here.

## Why this change is justified

The live calculator currently groups "Deposits / setup" with other relocation costs. The calculation adds `setup` to `other`, then applies the 10% contingency to `move + other`. A refundable housing security deposit can therefore be counted as if it were permanently spent, and can also inflate the contingency and planning range.

A direct competitor review found a concrete alternative. RelocationMath's public moving-budget page says to keep refundable deposits separate from real expenses, describes them as temporary cash tied up, and reports both net moving cost and upfront cash needed. It also distinguishes employer cash available before payment from reimbursement arriving later. Source: https://relocationmath.com/moving-budget/ (checked 2026-12-02; see the page's "Build your moving-cost plan", "Refundable deposit cash reserve", and explanatory sections).

Our implementation addresses the first, clearly evidenced accounting error without copying the competitor's broader salary/tax workflow.

## Implemented on the branch

- Renamed the existing `setup` input to **Nonrefundable setup fees**.
- Added a separate **Refundable deposit cash** input, with a clear explanation that it is temporary cash tied up, not a permanent expense.
- The calculator's `depositReserve` value is excluded from:
  - `other` and the permanent moving-cost estimate;
  - the 10% contingency;
  - the fixed ±20% model planning band;
  - the CMR published booked-price range;
  - the cost breakdown and permanent cost lines.
- It is added only to **Cash to have ready**, alongside the existing living cash buffer.
- The value follows the existing local save/share/reset flow, and is included in print and email summaries as a separate cash requirement.
- The employer coverage checklist distinguishes refundable deposit cash from nonrefundable setup fees.
- Older share links remain parseable: if the new query parameter is absent, the value defaults to zero. If an older shared URL or saved local estimate has a nonzero setup amount but no `depositReserve` field, the page shows a warning to manually split any refundable portion. No automatic inference or silent reclassification is attempted.
- The separate budget-tracking feature continues to track only permanent expense lines; `depositReserve` is deliberately excluded from planned expense keys.
- Employer comparison copy now states that reimbursement timing is not modelled and tells the visitor to confirm whether they must pay first.

## Explicit non-changes and remaining limits

- No transport-price formula, model coefficient, U-Haul benchmark, CMR data, estimate range, contingency rate, route data, or tax calculation was changed.
- No assumption is made that every deposit is refundable. The visitor enters only the amount they reasonably expect to pay upfront and get back.
- No deposit-return date, refund probability, employer reimbursement timing, clawback, or tax gross-up is calculated.
- The current employer support comparison still uses the amounts entered by the visitor; it is not an upfront-cash-flow schedule. The new disclosure makes that limitation explicit.
- No new analytics payload, server storage, or external transmission of entered amounts was added.

## Regression coverage added

- Refundable deposit cash increases cash-to-have-ready by exactly the entered amount.
- It does not change permanent other costs, the estimate, contingency, or either planning range.
- Combining refundable deposit cash with the living buffer adds both amounts once.
- Negative, non-finite, and above-limit values are rejected.
- Deposit reserve is not returned by `costLines()` or copied into the permanent-cost tracker.
- Employer checklist, print, email, page-copy, legacy-estimate warning and invalid-print clearing paths are covered by tests.

## Final preview validation

- Vercel preview for commit `8106a5408f4b91d85dd9ed1fe546672290d2689b` reached **READY**.
- The build's `prebuild` ran `npm test`: **287 passed, 0 failed**. Astro then built **116 pages** and completed deployment.
- Earlier preview attempts caught stale setup-label assertions in `tracker.test.js` and `home-answer.test.js`; both tests were aligned with the new nonrefundable setup label before the final green build.
- No manual Playwright/browser interaction test was run. Claude's review should still check actual keyboard/mobile behavior and the legacy URL/local-storage warning.

## Claude's one-pass review checklist

1. Verify `depositReserve` never leaks into permanent costs, contingency, model range, CMR range, or breakdown.
2. Verify cash-to-have-ready is exactly `total + depositReserve + reserve`, without double counting.
3. Test legacy share links without `depositReserve`, current share links, local saved inputs, and Reset.
4. Verify print and email show refundable deposit cash separately and retain the correct total.
5. Verify the employer coverage checklist and its generated request identify refundable deposits separately.
6. Check keyboard/screen-reader labels, mobile layout, and invalid-input clearing.
7. Confirm no personal amounts enter analytics or server storage.
8. Keep employer reimbursement timing, tax/gross-up and clawback logic out of this change.

**Requested verdict:** ACCEPT / ACCEPT WITH SMALL FIX / REJECT. Do not merge until the review and required checks are complete.
