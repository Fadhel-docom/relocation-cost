# B32 — current production baseline and exact remaining blockers

**Date:** 2026-12-04  
**Scope:** read-only audit of current main and live production; no production changes.

## Important correction: B15 is not starting from zero

PR #254 was merged to main on 2026-11-16 (merge commit 96cb718). The current production calculator already contains a source-backed CMR booked-price range for full-service moves:

- data source: data/cmr-full-service-ranges.json;
- five road-distance bands × four shipment-volume groups;
- per-cell 25th/75th percentile bounds, median and sample count;
- getFullServiceRange() returns the matching cell;
- calculateBudget() keeps the model point estimate separate and adds entered costs plus 10% contingency to both CMR bounds;
- only full-service uses this CMR range; DIY and rental-truck-with-labor do not;
- no CMR extrapolation below 100 miles.

Live production HTML was checked on 2026-12-04. It contains the separate “Published full-service booked-price range” panel and explicitly says the model's ±20% band is not a market percentile or statistical confidence interval. This is a useful transparency feature, but it is not validation of the model's point estimate.

CMR denominator correction: the report says 2,046 booked moves overall, while the implemented size × road-distance table is based on the specific 1,136-record cohort/window recorded in the source JSON. The 4+BR / 1,500–1,999-mile cell has a longer period. Never imply 2,046 observations in every table cell.

## Exact current model structure

Current source file: src/lib/calculator.js

- MOVE_BASE_COST = $350.
- MOVE_PER_MILE = $0.56.
- DIY type multiplier = 0.65; truck-with-labor = 1.0; full-service = 1.65.
- perMileCost = road distance × $0.56 × selected size value.
- diyModel = $350 + perMileCost × 0.65.
- diyBase = max(diyModel, U-Haul mileage-band average).
- move = diyBase + perMileCost × (selected type − 0.65).
- Current size values: 1.0 (Studio/1BR), 1.35 (about 2BR), 1.8 (about 3BR), 2.4 (4+BR).

These constants are the current MVP planning model, not validated consumer-market rates. The U-Haul average is a mileage-band floor, not a size-specific rental quote or a per-mile rate.

## Reproduced size-sensitivity failure

The existing regression test explicitly expects all four DIY size options to return the same $1,822.70 total at 1,317 miles because the $1,657 U-Haul floor dominates all four DIY calculations. This is not a test that proves the estimates are correct; it preserves the known behavior. B32 correctly marks shipment-size sensitivity as FAIL for this scenario.

For full-service, the model does rise with size, but the post-merge audit's CMR comparisons show large shortfalls for the larger groups at tested distances:
- At 1,071 miles, size 1.35 is 9% below the CMR lower bound; size 1.8 is 41% below; size 2.4 is 59% below.
- At 1,501 miles, size 1.8 is 32% below the CMR lower bound; size 2.4 is 47% below.
These are comparisons with one network's booked-price ranges, not proof of the exact correction factor or a national-market truth. Do not tune to the CMR lower bounds or midpoints.

## Correction to the 2026-11-16 LDM audit wording

The Long Distance Moving report exposes two different aggregations:
1. overall medians by shipment-weight group: $3,420 / $6,890 / $16,070;
2. medians for the 600–1,700 driving-mile band by shipment-weight group: $3,420 / $6,630 / $16,790.

The 2026-11-16 post-merge audit called the latter two distance-band values “stale” because they differ from the overall weight-group medians. That is not a like-for-like comparison. The two tables answer different questions, and the current report still publishes both. The B15 booked-price evidence note uses the 600–1,700-mile row as the distance-specific matrix and must label it accordingly. Do not overwrite it with overall medians.

LDM's weight groups are not identical to CMR's volume groups. LDM's report uses booked estimates at reservation, not final invoices, and one network only. Its largest-load distance cells have only 19–61 records. Treat it as a structural benchmark and source-specific comparison, not an independent national price curve.

## What is genuinely still open

| Workstream | What already exists | Remaining blocker |
|---|---|---|
| B15 market evidence | Live CMR full-service range; LDM and prior route benchmarks in research docs; new candidate cohorts from Moving APT and iMoving | independent source lineage, compatible cohorts, 4+BR discrepancy, iMoving CSV schema, blind holdout |
| B17 shipment intelligence | 33 sourced 14 FAM item rows with per-item lb and ft³ | no representative household inventory frequencies; no measured household shipment crosswalk; Prototype B remains NOT STARTED by owner instruction |
| B24 transport economics | Fuel, BLS and ATRI context; structural plan | vehicle-class-specific costs, truck time, non-revenue miles, legal payload/usable cube and dedicated/shared allocation not adequately sourced |
| B32 competitive quality | 3/5 acceptance criteria passed | two failures remain: market realism and DIY size sensitivity |

## Recommended closure path (research first; one implementation PR only after evidence gate)

1. Correct the source record: retain CMR as a live source-specific range; correct the LDM aggregation wording above; reconcile CMR 1,136 vs 2,046 and the possible CMR/LDM lineage overlap.
2. Retrieve and schema-audit iMoving's openly licensed CSV; determine whether it has sufficiently granular long-distance size/route/service cells. Keep quarters separate.
3. Review Moving APT's 801 completed-job cohort; use its size-by-volume and distance-by-state-centre data only within those definitions, not as road-mile cells.
4. Add a cross-source comparison table with columns for population, estimate-vs-final price, size basis (volume/weight/bedrooms), distance basis (road/state-centre), service scope, dates, cell n and ownership/overlap. Do not pool incompatible figures.
5. Build a four-size acceptance matrix for current model vs CMR ranges and source-specific external checks. Hold out one source/time window before any fit. Report median absolute percentage error, signed bias and interval coverage.
6. Keep DIY and full-service separate. DIY needs class-specific rental vehicle rates (truck size × route × date) and verified usable cube/payload. Until those exist, do not force size-dependent prices under the U-Haul floor; expose the limitation or mark the test FAIL.
7. Keep B24 operational-cost ledger separate from retail price evidence. No operating-cost-plus-markup shortcut.
8. Only after the evidence matrix and blind holdout pass, propose one small PR for the smallest justified formula/data change, with acceptance tests written first. No production change is authorized by this note.

## Explicit non-goals

- No invented weight/volume density, bedroom-to-weight multiplier, shared-load allocation or retail markup.
- No new public prices from a single source described as the market average.
- No Prototype B until the owner explicitly reopens it.
- No production formula, coefficient, price, UI or deployment change in this research pass.
