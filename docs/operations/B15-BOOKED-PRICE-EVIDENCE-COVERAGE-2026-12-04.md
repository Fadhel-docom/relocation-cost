# B15 — booked-price evidence coverage and practical calibration gate

**Checked:** 2026-12-04  
**Status:** research only; no price calibration or production change.

## Why this pass matters

The previous “about three independent families in every cohort cell” rule is a useful standard for a strong market-wide claim, but it should not block all useful progress in sparse cells. We have now identified several first-party booked-move cohorts with published sample counts and explicit methods. Their populations are not automatically interchangeable, and their cross-platform record overlap is not publicly resolved. The right response is source-specific cohorting and tiered evidence status—not pooling everything, and not waiting indefinitely for three perfect datasets.

## Newly verified booked-price cohorts

### A. Moving APT — 801 booked interstate moves

First-party report: https://www.movingapt.com/interstate-moving-cost-report/

- Move dates: 2026-08-20 to 2026-11-20.
- Population: 801 booked long-distance moves arranged through Moving APT; 824 jobs existed, 23 without final total excluded.
- Price field: final job total in its operations system; report describes this as what the customer paid and says each move is counted once.
- Price summary: median $3,900; middle 50% $2,600–$6,850.
- Size groups include 125 studio, 253 one-bedroom, 169 two-bedroom, 116 three-bedroom, 57 four-bedroom and 81 five-plus-bedroom moves.
- Size is estimated from shipment volume, with published cubic-foot bins.
- Distance groups: 112 same-state long-distance jobs, 148 under 500 miles, 394 at 500–1,500 miles and 147 over 1,500 miles.
- Important limitation: distance bands are based on straight-line distance between state geographic centres, not road miles. The report explicitly warns that home-size mix differs between distance groups. It does not establish a clean size × distance × service cross-tab for every cell.
- Moving APT identifies itself as an FMCSA-registered household-goods broker arranging moves with authorized carriers. These are broker-arranged booked job totals, not carrier tariffs or guaranteed prices for a new customer.

**Allowed use:** a recent booked-price external benchmark for broad long-distance size bands and broad state-centroid distance bands, with its own sample counts and caveats. Do not convert state-centroid bands into road-mile cohorts; do not use its all-size distance medians as size-specific lane prices; do not infer carrier operating cost.

### B. Consumer Moving Reviews (CMR) — 2,046 booked long-distance moves

First-party research page: https://www.consumermovingreviews.com/team/research/

- Its 2026 report says it analyzes 2,046 booked long-distance moves.
- It describes breakdowns by home size, distance, month and state corridor, with ranges and sample sizes shown.
- Its public policy says every number is traced to a source and that blank is preferable to a guessed figure.
- The site identifies its owner as Preferred Movers Network Inc.
- The repository's earlier evidence matrix has a specific 1,136-record extract/window (Jan 2025–Sep 2026, with a separately defined 4+BR distance cell). The 2,046 report count must not replace that denominator: they may be different report populations or windows.

**Allowed use:** candidate booked long-distance cohort and potential holdout benchmark after downloading/reviewing the exact report tables and reconciling the 1,136 vs 2,046 definitions. Do not combine the two counts or claim row-level independence without source confirmation.

### C. iMoving — quarterly booked binding-price cohorts

Latest report: https://www.imoving.com/moving-cost-report/2026-q3/

- Q3 2026: 376 booked moves (273 local, 103 long-distance), dates July 1–September 30, 2026.
- Price field: binding price of the booking including selected services; cancelled, declined and replaced bookings excluded.
- Size: customer-selected move size or closest size by inventory volume.
- Small cells below 30 are suppressed; route/month cells have a 10-move threshold.
- Q3 2026 publishes local size prices only; it explicitly has no long-distance averages for that quarter.
- The report page says its underlying CSV can be reused under CC BY 4.0 with attribution and a link.
- Historical quarters provide additional booked samples but must retain quarter and service scope. For example, Q2 2026 reports 330 moves (185 local, 145 long-distance) and a 2-bedroom long-distance average of $5,259; Q2 2025 reports 342 moves and selected long-distance size cells. Do not treat all quarters as one current cohort without time normalization and checking report definitions.

**Allowed use:** downloadable, attributed, quarter-specific benchmark data. First retrieve and inspect the CSV and its exact columns; retain quarter, local/long-distance flag, move-size class, sample count and binding-price definition. Do not claim Q3 2026 supports long-distance prices when its report says it does not.

### D. Long Distance Moving — 543 booked interstate moves (important weight × driving-mile evidence)

First-party report: https://longdistancemoving.com/national-moving/moving-cost-report-2026

- 543 full-service interstate household moves booked through one national moving network, June 1–November 5, 2026.
- Price is the booked estimate at reservation, not final invoice; final bills may differ.
- Shipment size is grouped by shipment weight; bedroom labels are approximate.
- Distance is actual driving miles, grouped under 600, 600–1,700 and over 1,700 miles.
- Published weight × distance medians:
  - Under 4,000 lb: $3,300 / $3,420 / $3,540.
  - 4,000–9,000 lb: $6,160 / $6,630 / $7,890.
  - Over 9,000 lb: $15,070 / $16,790 / $14,960; the report says these cells have only 19–61 moves, so noise is substantial.
- 135 of 543 moves (about one quarter) hit a minimum shipment charge near 2,100 lb; the report says most of those booked between $2,650 and $3,340.
- A public CSV is available but contains state-level aggregate totals only, not individual move records; it reports booked-price summaries, middle-half ranges, typical distance and shipment weight without personal details.
- The report explicitly describes these as one network's prices, not the whole market. Its methodology and underlying-network lineage must be compared with CMR and the repository's existing LDM references before counting it as an independent family.

**Allowed use:** the strongest newly found structural benchmark for weight × *driving-mile* effects and minimum-charge behavior. Use as an external test of model shape and source-specific cohort benchmark only where cell n is adequate. Do not treat booked estimates as final invoices, do not infer per-mile rates from three broad bands, do not generalize one network to the whole market, and do not count it as independent of CMR/LDM records until lineage is resolved.

### E. moveBuddha — large mixed-source aggregator, not a booked-only family

Methodology: https://www.movebuddha.com/blog/moving-pricing-methodology/

- Claims 10,000+ new monthly price points from automated feeds/APIs, live quotes (direct or partner), user-submitted quotes and anonymized calculator transactions.
- Mixes full-service, container, truck rental and labor service classes.
- Uses median lane summaries, stratified sampling, provider verification and outlier checks, according to its published description.
- It does not publish the provider roster, overlap matrix or enough cohort-level raw data to prove unique independent records.

**Allowed use:** external reasonableness comparison or a candidate quote/price signal with source class clearly labeled. Do not count its listed collection channels as separate independent source families, and do not treat all 10,000 points as booked moves.

### F. HireAHelper / MovingPlace — retain the quarantine

The earlier screen remains unchanged: similar local-cost methodology and potential shared lineage mean they cannot be counted as two independent families until the data owner clarifies ownership and record overlap. HireAHelper's separate truck/container transaction dataset is not interstate full-service mover-price evidence.

## Revised evidence gate proposal (Claude review required)

Keep the strong standard for a **market-wide validated price claim**, but introduce three honest evidence states so one sparse cohort does not block the whole engine:

| State | Minimum evidence | Permitted product behavior |
|---|---|---|
| **Validated cohort** | At least 2 genuinely distinct first-party booked/paid data families with matched service, size, distance definition and period; preferably a third triangulation family; source overlap addressed; blind holdout passed | May show a market range with sample counts, source scope, period and validated confidence |
| **Single-source benchmark** | One first-party booked/paid cohort with n ≥ 30 in the exact displayed cell, known price definition and comparable service/size/distance fields | May show only as a clearly attributed source-specific benchmark, not as “market average”, not as a calibrated quote, and not used alone to set production prices |
| **Insufficient evidence** | n < 30, missing key cohort fields, incompatible services/distance definitions, unknown price basis, or unresolved duplicate risk where independence is essential | No numeric market estimate; say why evidence is insufficient |

Do not demand three independent sources in every cell before building the evidence registry or testing source-specific benchmarks. Do not weaken the requirement for a validated market-wide claim. For a blind test, keep one source family or time window entirely out of calibration; do not split records from one source randomly and call that independent validation.

## Recommended next execution sequence

1. **iMoving CSV retrieval and schema audit:** download the Q3 2026 CSV under CC BY 4.0, inspect its actual columns, row granularity, route/size/service dimensions and license attribution. Add the CSV plus a provenance manifest to the research evidence folder only if repository policy and file size permit; otherwise record a reproducible source URL and extraction date.
2. **CMR report reconciliation:** obtain the exact 2026 report tables and explain 2,046 vs the repository's 1,136 extract by dates, filters, service, and deduplication. Preserve both source populations separately.
3. **Moving APT cohort cross-tab:** verify its published size × state-centre distance tables and retain that distance definition; do not fabricate road-mile cross-tabs. 4. **Long Distance Moving:** compare its 543-booking weight × driving-mile matrix against CMR/LDM references already in the repo; resolve possible lineage overlap and check each cell n before using it.
5. **Source overlap request:** ask iMoving, CMR, Moving APT and Long Distance Moving for aggregate cross-platform overlap and sample definitions. No PII is needed; ask only for counts and lineage.
6. **Build the source-specific benchmark prototype:** do not pool; produce a side-by-side comparison only for cells with matching definitions. Record missingness and confidence.
7. **Then B24:** build a separate operational cost ledger; never use carrier operating cost as consumer retail price without independently observed pricing evidence.
8. **Then blind validation:** choose source/time holdouts before fitting; report median absolute percentage error, signed bias and interval coverage by cohort. No production change until the owner separately approves a passing result.

## Decision

This evidence materially improves the path forward but does **not** yet validate a production pricing formula. It gives B15 a finite, executable next step: retrieve the openly licensed iMoving data, reconcile the CMR cohort, and build a source-specific benchmark with explicit confidence states. No price, coefficient, production formula or UI change is authorized by this research note.

## Source links

- Moving APT 2026 report: https://www.movingapt.com/interstate-moving-cost-report/
- CMR research team: https://www.consumermovingreviews.com/team/research/
- iMoving Q3 2026 report and CC BY 4.0 CSV: https://www.imoving.com/moving-cost-report/2026-q3/
- iMoving Q2 2026 archived report: https://www.imoving.com/moving-cost-report/2026-q2/
- iMoving Q2 2025 archived report: https://www.imoving.com/moving-cost-report/2025-q2/
- moveBuddha 2026 methodology: https://www.movebuddha.com/blog/moving-pricing-methodology/


## Repository history and aggregation correction

Long Distance Moving is **not a newly discovered source**: it was already part of the repository's B15 matrix and post-merge audit from November 2026. This pass rechecked its current first-party report and clarified the aggregation semantics. The 600–1,700 driving-mile medians ($3,420 / $6,630 / $16,790) are distance-specific cells; the overall shipment-weight medians ($3,420 / $6,890 / $16,070) are all-distance marginals. They are not stale replacements for one another. The 2026-11-16 post-merge audit's statement that the distance-specific figures were stale compared with the overall medians is not a like-for-like comparison. Preserve both with explicit labels. See docs/operations/B32-CURRENT-BASELINE-AND-REMAINING-BLOCKERS-2026-12-04.md.

Also, the CMR range is already implemented in the live calculator from PR #254 (merged 2026-11-16). The new candidate sources Moving APT and iMoving may extend validation, but they do not mean B15 has no existing production output. The outstanding problem is validating the model estimate and resolving the larger-load discrepancy, not adding a duplicate CMR range panel.
