# B15 — public-source independence and comparability screen

**Date:** 2026-12-04  
**Scope:** public methodology pages only; research note, not a market-price calibration.  
**Decision:** NO-GO for pooling or production pricing. The screen identifies candidate source families and lineage risks; it does not establish access to raw records or independent samples.

## Findings

### 1. HireAHelper — first-party completed-move platform data

HireAHelper's published local-cost methodology says its 2025 averages use first-party moves completed on its platform in 2024. It starts with local cells having at least 10 completed moves, then fills sparse cells using county/region, state, and finally income/housing-profile analogues; it applies weighted normalization. It describes labor-only and local full-service moves under roughly 50 miles, not interstate long-distance mover prices. The page says figures are ballpark estimates, not binding quotes.

Its press room separately describes:
- moving-cost research from its own completed-move platform database and actual customer payments;
- a rental-truck/container database of 10,000 transactions completed by HireAHelper customers over six years across 12 brands;
- migration insights from PGM, part of Porch Group.

**Use:** candidate first-party family for local labor/full-service and truck/container transaction evidence, with service scope kept separate. Do not treat its local dataset as direct evidence for interstate full-service prices. Do not assume the truck/container transactions are independent from its moving-cost records until transaction overlap is clarified.

Sources:
- https://www.hireahelper.com/advice/cost-methodology/
- https://www.hireahelper.com/moving-statistics/

### 2. MovingPlace — probable lineage overlap; quarantine from independent counts

MovingPlace's published methodology says its data covers over 1 million completed moves "across our platforms", uses the same 10-move local-cell threshold, the same county/region → state → income-based fallback sequence, and weighted normalization. The page is by Daniel Cobb, also named as author of HireAHelper's methodology page, and the described local move categories and national averages are closely aligned.

This is enough to flag a serious lineage/overlap risk. It is **not** enough to prove legal ownership or exact record-level duplication from the public pages alone. Until a data owner confirms separate underlying transactions and platform ownership, count HireAHelper + MovingPlace as **one potentially overlapping evidence family**, not two independent families.

Source:
- https://www.movingplace.com/moving-advice/cost-methodology

### 3. moveBuddha — separate published aggregator methodology; independence not yet proven

Its public 2026 methodology claims 10,000+ new monthly price points across full-service movers, containers, truck rental and labor. It lists automated feeds/APIs, live quote requests (direct or partner tools), user-submitted quotes and anonymized transaction data from its calculator; it describes monthly refreshes, median lane summaries, stratified sampling and provider/outlier checks.

This is a useful candidate market-price aggregator, but its page does not disclose the provider-level source roster, overlap with other platforms, raw sample counts by cohort, or enough detail to verify independence from partner feeds. Treat the published monthly count as a company claim, not independently audited evidence. Ask for cohort definitions and overlap controls before calibration.

Source:
- https://www.movebuddha.com/blog/moving-pricing-methodology/

### 4. Consumer Moving Reviews (CMR) — booked-move cohort; reconcile the denominator

The CMR research-team page currently indexed publicly says its 2026 Moving Cost Report analyzes 2,046 booked long-distance moves and reports ranges with sample counts by home size, distance, month and state corridor. The repository's prior evidence matrix records a 1,136-booking CMR window for Jan 2025–Sep 2026 and a separate 4+BR / 1,500–1,999-mile window beginning Dec 2022.

These figures may refer to different extracts, inclusion rules or reporting windows. Do not replace the repository's 1,136 denominator with 2,046, or combine them, until the exact report/table, dates, filters, deduplication and population are reconciled. The research page itself was not fully retrievable in this pass; the search-indexed page is a lead only.

Source:
- https://www.consumermovingreviews.com/team/research/

## Source-family register (current decision)

| Candidate | What is publicly described | Independence status | Allowed use now |
|---|---|---|---|
| HireAHelper | First-party completed local moves; customer truck/container transactions | One platform family; overlap between its own datasets unknown | Separate local service cohorts; no interstate extrapolation |
| MovingPlace | 1M+ completed moves across platforms; methodology strongly parallels HireAHelper | Potential same/overlapping lineage; not an independent family until verified | Quarantine with HireAHelper for independence counting |
| moveBuddha | Monthly aggregator of feeds, live quotes, partner tools and user-submitted data | Distinct publisher; underlying source overlap and sample independence unknown | Candidate benchmark only; request source/cohort disclosures |
| CMR | Booked long-distance moves with published cohort counts | Candidate distinct booked-move family; denominator conflict unresolved | Preserve existing repo extract; reconcile 1,136 vs 2,046 before use |

## Consequences for B15/B30

1. This pass does **not** produce three proven independent, comparable families for any defined market-price cell.
2. Do not count HireAHelper and MovingPlace separately.
3. Do not count moveBuddha's input channels as independent datasets merely because the channels are listed separately; partner feeds and user quotes may overlap.
4. Do not combine booked estimates, completed paid invoices, rental transactions, surveys or published ranges into one cohort.
5. Keep local labor-only, local full-service, interstate full-service, container, and rental-truck data separate.
6. No pooled mean, retail markup, model coefficient, price range or production formula is authorized by this note.

## Next evidence action

Send one concise methodology/data-lineage request to each candidate data owner (HireAHelper/MovingPlace as one potentially linked family, moveBuddha, CMR). Ask only for:
- legal/platform ownership and related brands included in the dataset;
- transaction unit and status (quote, booked, completed, paid);
- observation dates and geography;
- service class, dedicated/shared status, weight/cube/distance fields;
- unique-record count, duplicate removal and cross-platform overlap;
- cohort sample counts and treatment of sparse cells;
- whether a de-identified sample or aggregate cohort table can be shared for independent validation.

Until replies or stronger primary evidence arrive, B15 remains research/design and Phase 1 calibration remains NO-GO. No scraping, account creation, personal-data collection, production code or pricing change was performed.
