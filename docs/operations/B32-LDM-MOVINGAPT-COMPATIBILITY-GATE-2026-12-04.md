# B32 — LDM / Moving APT compatibility gate and blind-holdout decision

**Date:** 2026-12-04  
**Status:** research-only; NO-GO for calibration; no production changes.

## 0. Pre-registered acceptance criteria — committed before any fitting

These criteria are frozen before calibration. No source values, coefficients, model parameters or test results may be used to tune the model until this section is committed.

### Candidate model (not fitted)

For a comparable full-service interstate cohort with measured shipment weight and road distance:

\[
\widehat P = \max(M,\; b_w W + b_d D)
\]

- \(M\): minimum shipment charge (USD).
- \(W\): shipment weight (lb), measured on the same shipment basis across cohorts.
- \(D\): actual road distance (mi), measured on the same route basis across cohorts.
- \(b_w,b_d\): the only fitted coefficients.
- No bedroom-to-weight conversion, volume-density conversion, per-mile shortcut, retail markup, or source pooling.
- The model is a candidate specification only. It must not be fitted unless the source compatibility gate below passes.

### Required blind-holdout metrics

Report all metrics overall and for every exact weight × distance cell, with cell sample count:

1. **Median absolute percentage error (MdAPE):** median of \(|\widehat P_i-P_i|/P_i\); acceptance threshold **≤20%**.
2. **Signed percentage bias:** \(100\times\sum(\widehat P_i-P_i)/\sum P_i\), with positive = overestimate and negative = underestimate. Always report sign and magnitude; no numeric pass threshold has been supplied by the owner, so do not invent one.
3. **Holdout median coverage:** percentage of eligible holdout-cell medians that fall inside the model's precomputed prediction range. Report numerator, denominator and percentage. The range construction and any target coverage threshold must be declared before fitting; neither is to be retrofitted after seeing holdout results.

### Split discipline and test rules

- Fit on exactly one source family; hold out the other source family completely. Never randomly split rows from the same source and call that independent validation.
- Freeze source, date window, service, price field, distance definition, size definition, exclusions, cell boundaries and minimum cell n before fitting.
- Keep the holdout sealed until coefficients and prediction-range construction are frozen.
- Produce a per-cell table: source, service, price basis, distance basis, size basis, date window, n, observed median, predicted median/range, absolute percentage error, signed error and in-range flag.
- Any definition mismatch, ungrounded conversion, missing cross-tab or unresolved population overlap is an automatic **NO-GO**; do not fit or publish a model.
- No production code, data, prices, UI, coefficients or deployment changes are in scope.

## 1. Compatibility audit — LDM vs Moving APT

| Dimension | Long Distance Moving (LDM) | Moving APT | Comparable? |
|---|---|---|---|
| Service | Full-service interstate household moves through one national network | Broker-arranged long-distance household moves with authorized carriers | Broadly similar, but not identical service/fulfilment populations |
| Price definition | Booked estimate at reservation; explicitly not final invoice | Final job total in operations system; described as amount customer paid | **No** — estimate vs final paid total |
| Distance | Actual driving miles, grouped <600 / 600–1,700 / >1,700 | Straight-line distance between state geographic centres; same-state long-distance jobs also separately represented | **No** — road miles vs centroid distance; no valid conversion supplied |
| Shipment size | Shipment weight groups: <4,000 lb, 4,000–9,000 lb, >9,000 lb | Shipment volume / cubic-foot bands and bedroom groupings | **No** — weight vs volume; no validated common shipment-level crosswalk |
| Cross-tabs | Published weight × driving-mile medians; largest-load cells n=19–61 | Published size and distance marginals; no comparable weight × road-mile × service cells | **No** — cannot create like-for-like holdout cells |
| Period / population | 543 bookings, 2026-06-01 to 2026-11-05 | 801 completed/booked jobs with final totals, 2026-08-20 to 2026-11-20 | Different periods and booking/finalization populations |
| Lineage | One network; potential relationship/overlap with CMR not resolved | Moving APT broker-arranged cohort; cross-source overlap not resolved | Independence not established |

## 2. Conversion and assumption register

No conversion is defensible from the evidence currently recorded in the repository:

- **Distance:** do not convert state-centroid straight-line bands into road-mile bands with a generic multiplier. Route detours vary by corridor and the published Moving APT data do not supply lane-level paired distances for this cohort.
- **Size:** do not convert Moving APT volume bands to LDM weight bands using a generic density or bedroom factor. The 14 FAM item dictionary is item-specific planning data, not a representative household inventory or a measured crosswalk for these 801 jobs.
- **Price:** do not treat LDM reservation estimates as final paid totals or reverse-engineer a final-invoice adjustment from Moving APT. No paired estimate/final records or adjustment distribution is supplied.
- **Service:** both concern full-service long-distance household moves, but broker-arranged jobs and one-network booked estimates are not proven to have identical inclusions, carrier fulfilment or valuation/packing/service mix.

## 3. Decision

**STOP — no calibration and no blind-holdout score can be produced from LDM vs Moving APT.**

The service descriptions are directionally related, but three core variables fail comparability simultaneously: price basis, distance basis and shipment-size basis. The published tables also lack common exact cells. Any apparent fit would depend on invented transformations and would violate the pre-registered gate.

The candidate three-parameter form remains unfit and unvalidated. Do not report coefficients, error tables with fabricated matched cells, or a coverage percentage. The correct result for this PR is a documented compatibility failure, not a pretend model.

## 4. Minimum evidence needed to reopen

Reopen only when the existing source families provide (or the repository already contains) a common cohort extract with:
- same full-service scope and declared inclusions;
- same price basis (both booked estimates or both final paid totals);
- actual road miles on both sides;
- shipment weight in pounds on both sides, or a verified shipment-level weight/volume crosswalk;
- weight × road-distance cell medians and sample counts;
- date windows and population lineage sufficient to rule out overlap.

No open-ended source search is authorized by this PR. No new sources are introduced. After compatibility passes, create a separate, pre-registered fit/holdout run using the criteria above. Until then, the model and all product-facing prices remain unchanged.
