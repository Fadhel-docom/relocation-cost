# Relocation Cost — Intelligent Pricing & Evidence Platform
**Decision date:** 2026-12-02  
**Status:** Owner-approved strategic direction; research/design only. No production pricing or formulas authorized.

## Owner decision and product promise
Build a multi-engine platform that discovers, normalizes, evaluates and explains credible relocation-market prices. The owner is also building an intelligent price engine on another site; reuse is a research possibility only after its architecture, access, security and licensing are inspected.

For a clearly specified shipment, the platform should provide:
1. A market-grounded consumer price range with date, geography, sample size, source coverage and confidence.
2. A separate itemized explanation of cost drivers and cash needs, with every component labelled observed, sourced benchmark, calculated or assumption.
3. Explicit inclusions, exclusions, uncertainty and non-comparable evidence.
4. A line-by-line way to compare a mover's quote on equivalent scope.

Do not promise the cheapest price, exact invoice, or that carrier operating cost equals consumer retail price.

## Four cooperating engines

### 1. Shipment Intelligence
- Model origin/destination, route miles and distinguish them from billed/dispatch miles.
- Use itemized inventory with quantity, dimensions, weight and cubic volume where supported.
- Bedroom/room presets are editable starting templates, never measured shipment facts.
- Capture packing, loading/unloading, stairs/elevator/access, long carry, shuttle, storage, valuation, date/season, delivery window and special handling.
- Derive weight/cube ranges and flag missing high-impact inputs; avoid false precision.
- Vehicle fit uses usable cube AND legal payload with vehicle-class constraints. Do not infer a national bedroom-to-weight conversion from 14 FAM item averages.

### 2. Market Price Intelligence
This is the main market-facing price discovery engine.
- Prefer dated, geographically attributable, service-matched booked prices or completed-move records with sample size and methodology.
- Keep source classes separate: completed/paid moves; booked estimates; provider quotes; published provider tariffs; independent surveys; editorial estimates; government tariffs; operational-cost datasets.
- Never average unlike classes. A quote, survey, government tariff or carrier operating cost is not equivalent to a completed consumer transaction.
- Normalize each record: currency, price basis/status, date, route, shipment weight/cube/size, service scope, access factors, source/network, sample size, geography, taxes/fees, exclusions and methodology.
- Detect duplicate/syndicated records and common ownership; repeated copies of one dataset count as one evidence family.
- Produce stratified ranges/quantiles for comparable cohorts, retaining source-level distributions and provenance. Show gaps instead of silently extrapolating.
- The repository is public: never commit source snapshots, scraped tables or page copies. Commit only the minimal facts needed (number, date, URL, retrieval date, short label) after a `license_or_terms` check that gates storage.
- Acquisition must respect site terms, robots, rate limits and licensing. Prefer official APIs, public datasets, partner feeds, permitted structured pages and opt-in quote submissions. No bypassing access controls, deceptive scraping or unnecessary personal-data collection.

### 3. Transport Economics
Explain operational cost drivers separately from retail prices:
- Vehicle class/capacity; fixed and variable costs separated.
- Fuel consumption/price, route mileage, and repositioning/non-revenue miles only when supported.
- Driver/crew labor, paid travel, loading/unloading and required rest. A passenger-car route profile is not truck driving-time evidence.
- Maintenance, tires, insurance, financing/depreciation, permits/tolls, lodging/meals, packing materials, storage, dispatch/overhead and other components.
- Dedicated and shared-load are distinct modes. Shared-load allocation needs a sourced or empirically validated basis; no invented proportional split.
- Every input carries applicability, geography, period, denominator and uncertainty. ATRI combination-truck figures are comparators, not direct Class 4/6 box-truck coefficients.
- Do not infer carrier margin/retail markup without evidence. Operating cost is not customer price.

### 4. Evidence Quality & Confidence
A cross-engine gate, not a decorative score:
- Track provenance, authority, freshness, sample size, representativeness, independence, comparability, missing fields, licensing and known bias.
- Flag outliers, duplicate samples, stale observations, unit errors and suspicious jumps.
- Grade evidence: observed transaction, provider quote, published price, benchmark, modeled estimate, assumption.
- Confidence is cohort/component-specific, never one blanket score for the whole move.
- If evidence is weak, widen the range, label limited evidence or withhold that component.
- Preserve source snapshots/metadata and versioned transformations for reproducibility.

## Supporting architecture
1. Source Registry & Connector Layer: adapters with provenance, access policy, refresh schedule and failure monitoring.
2. Canonical Move Record: versioned schema shared by acquisition, normalization, models and tests.
3. Evidence Graph: link every output line to source records, transformations and assumptions.
4. Quote Comparator: compare scope line-by-line, flag missing services/exclusions/nonbinding estimates/payment terms. No quote retention by default; future retention requires explicit consent and minimization.
5. Scenario Engine: show evidence-supported changes for date, service, shipment size, dedicated/shared mode and access.
6. Monitoring & Drift: detect stale sources, distribution shifts, outages and cohort error; never silently refresh production coefficients.
7. Human Review Queue: ambiguous/high-impact records require review before calibration.
8. Explainability: every amount shows basis, period, geography, status, inclusions/exclusions and confidence.

## Canonical evidence record
Required fields at minimum: source_id, source_family, source_url_or_dataset_id, retrieved_at, observation_date, geography, origin, destination, distance_miles, shipment_weight_lb, shipment_cube_ft3, shipment_size_definition, service_type, dedicated_or_shared, price_amount, currency, price_status, taxes_fees_included, sample_size, methodology, ownership_group, license_or_terms, missing_fields, evidence_grade, known_biases, transformation_version.
Added fields: independence_key (count evidence families, not rows), price_basis (per move / per cwt / hourly / per mile), binding_status, publication_date (separate from observation_date), weight_basis (estimated vs billed), fuel_surcharge_and_valuation_included, season_or_move_month, inclusion_flags (packing, stairs, storage), content_hash of the source text read.
Missing values remain missing; never silently impute them into evidence records.

## Existing research findings and constraints
- B24 prototype #302 is not price-ready: 41 routes passed the strict distance gate and 3 were blocked; 164 route/size comparisons per scenario. Even the high scenario remained below CMR in 157/164 comparisons, while size-1 fuel/driver costs were identical across sizes because the whole dedicated truck was charged to each shipment. Two coast-to-coast size-1 partial subtotals exceeded CMR high. Crew hours did not close the gap. This is evidence against the prototype structure, not proof operational-cost research is impossible.
- Fuel PUF: 0.122605 gal/truck-mile (8.157 mpg; CV 1.6%; n=1,080); about $0.728/truck-mile at the recorded fuel basis. Preserve period/geography.
- BLS OEWS and ATRI 2025 are useful references with applicability limits. ATRI combination-truck figures are not direct box-truck coefficients.
- Shared-load allocation has no sourced basis in the repo. Keep unresolved.
- provider_duration_seconds from a driving-car profile is not truck driving time.
- B15 stopped because unlike sources were being compared. Reopen using stratified source classes, not pooled means.
- B26 400NG is a government-program tariff, not consumer retail. Keep out of retail calibration. 14 FAM item weights/cube may inform item-level inventory only, not a national bedroom average.
- Long Distance Moving's 543 booked interstate moves (June–November 2026) are a useful single-network booked-estimate reference, not national truth or final invoice.
- Maine DOT/Lynch fleet case study, MoneyGeek insurance estimates and Michelin tire guidance are candidate component references, not complete mover-specific cost-per-mile coefficients. Require vehicle class, denominator and applicability.

## Reopening decisions
- **B24 reopened:** Transport Economics research with structural redesign. First resolve vehicle class/capacity, dedicated vs shared allocation, non-revenue miles, truck-specific time and missing cost components. No more crew-hour tuning until accounting structure is corrected.
- **B15 reopened:** Market Price Intelligence with source-stratified evidence, comparable cohorts and held-out validation. No pooled mean of CMR, booked samples, quotes, surveys and editorial estimates.
- **B26 removed from critical path:** 400NG is methodology context only; FAM remains item-level reference.
- **B25 remains P0 in parallel:** pursue authenticated Search Console live test/request-indexing workflow; indexing delay does not freeze product research.

## Time-box and stop rule (added after Claude review, 2026-12-02)
Phase 0 plus one offline market evidence matrix (existing sources only, no scraping, no new connectors, no UI) are the whole first deliverable. It ends with a written GO / NO-GO for Phase 1 based on coverage: fewer than about 3 independent evidence families per cohort cell means "insufficient evidence", an acceptable result. Phases 2-5 do not start without that decision. B25 stays P0 and is never paused for this work.

## Phased execution plan

### Phase 0 — Source and schema audit
Inventory all datasets, reports, URLs, licenses/terms, periods, fields and caveats. Inspect the owner's other price-engine repository only if access is supplied. Define Canonical Move Record and Source Registry; map current B15/B24/B26 assets; produce a source coverage matrix by source class, vehicle, size, distance, service and date.
**Exit:** every asset is classified; no unsupported source is treated as a transaction.

### Phase 1 — Market evidence engine (B15)
Normalize strongest booked/quote/public evidence; define cohort cells (weight × distance × service × period); set minimum sample rules before inspecting outcomes; identify overlap/ownership; retain single-network benchmarks as such; measure coverage and uncertainty.
**Exit:** reproducible market ranges with caveats and a defensible insufficient-evidence state.

### Phase 2 — Operational cost engine (B24)
Rebuild a ledger by vehicle class and cost behavior: fixed, per-mile, per-hour, per-move, per-weight/cube and shared allocation. Source or label every component; resolve dedicated/shared economics and truck-time evidence before calibration.
**Exit:** coherent operational scenarios with uncertainty, still separate from retail prices.

### Phase 3 — Shipment intelligence
Define item schema and evidence-based weights/cube; create editable household presets only after inventory coverage; validate against real shipment records when available; calculate load ranges and vehicle fit using payload/cube constraints.
**Exit:** auditable shipment profile and uncertainty interval.

### Phase 4 — Evidence fusion and quote comparator
Combine market range and cost anatomy as separate outputs; add scope comparison, source-level explainability and confidence gates.
**Exit:** reproducible end-to-end research prototype.

### Phase 5 — Blind validation and production gate
Hold out source families/time windows to prevent leakage. Report median absolute percentage error, signed bias, interval coverage, calibration by cohort, sample count and missingness. Evaluate separately by size, distance, service, season and dedicated/shared status. Set thresholds before final test; no post-hoc adjustment. Require independent review and regression suite.
**Exit:** explicit pass/fail. Production prices/formulas stay unchanged until validated and separately approved.

## Validation principles
- No universal national average from mixed populations.
- No exact dollar output when evidence supports only a broad range.
- No calibration source without provenance, comparable fields and documented use.
- No claim of independent samples where records overlap/share ownership.
- Matching one published range is not proof of accuracy; use held-out cohorts.
- No production changes during research.
- Keep current calculator prices/formulas stable until separately approved.

## One-pass Claude review request
Review this as system design, not production authorization:
1. Challenge four-engine boundaries and identify missing or unnecessary responsibilities.
2. Audit canonical schema for fair consumer-price comparison.
3. Identify false equivalences, ownership overlap and licensing risks among sources.
4. Challenge B24 structural corrections: shared allocation, capacity/payload, truck time and non-revenue miles.
5. Propose cohorting, minimum samples and blind-validation design for B15.
6. Identify privacy, security, scraping, retention and terms risks.
7. Recommend the smallest high-value research prototype without production changes.
8. Return ACCEPT / ACCEPT WITH SMALL FIX / REJECT with evidence and one consolidated change list. Do not implement or merge production code.

## Immediate next actions
1. Complete Phase 0 inventory and map every existing source to the canonical schema.
2. Build the market evidence matrix and identify the highest-value missing data.
3. Correct B24 accounting structure before any scenario tuning.
4. Continue B25 live Search Console work in parallel.
5. Send Claude this complete package once Phase 0 inventory and source matrix are attached; avoid fragmented review requests.
