# B17 Prototype A — sourced household-item reference list

**Date:** 2026-12-03 (full Exhibit audit follow-up)  
**Status:** research-only inventory dictionary; not production data  
**Scope:** 33 source-listed item rows; no prices, rates, coefficients, household totals, bedroom mapping, vehicle-fit logic, or production changes.

## Source and full-table audit

The complete item table in the U.S. Department of State's **14 FAM Exhibit 612.3-1, “Personal Effects Net Weight and Cubic Foot Measure for Estimating Net Shipment or Storage Weights”** was reviewed, not just the earlier extracted living-room/dining-room/bedroom rows.

- Official source: https://fam.state.gov/FAM/14FAM/14FAM0610.html
- Exhibit revision: CT:LOG-363, 2022-10-05.
- Related explanatory guidance 14 FAM 612.3-1: CT:LOG-418, 2025-06-05.
- The exhibit columns are **Average Cubic Feet per Piece** and **Average Estimated Net Weight (Pounds)**.
- The exhibit is a Foreign Service household-effects planning guide, not a representative survey of U.S. households or a consumer-moving price dataset.
- The guidance says the figures are averages for guidance; actual shipment weight should be weighed where possible. Fragile-item estimates may include preliminary packing/crating materials. The cubic-foot value indicates item size. The general 7 lb/ft³ screening rule in the guidance is for unlisted articles and is not substituted for missing item-level observations.

### Results of the three requested searches

All three item families are present in the full Exhibit, so the previous blanks are corrected:

| Requested item | Exact Exhibit wording | Average ft³ per piece | Average estimated net lb per piece |
|---|---|---:|---:|
| Sofa | Sofa, 2-cushion | 35 | 245 |
| Sofa | Sofa, 3-cushion | 50 | 350 |
| Refrigerator | Refrigerator (6 cubic feet or less) | 30 | 210 |
| Refrigerator | Refrigerator (7 to 10 cubic feet) | 45 | 315 |
| Refrigerator | Refrigerator (11 cubic feet and over) | 60 | 420 |
| Washer | Washing machine | 25 | 200 |

**Important precision:** the source does not provide one generic sofa or one generic refrigerator value. Sofa is differentiated by cushion count; refrigerator is differentiated by appliance capacity. The dictionary preserves those source categories rather than collapsing them into a single assumed household item.

## Prototype A item dictionary

Values below are transcribed as published in Exhibit 612.3-1. “Per piece” means one listed article or set as described by the source. No conversions or derived values are included.

| # | Room/group | Item as described by source | Average ft³ per piece | Average net lb per piece | Source |
|---:|---|---|---:|---:|---|
| 1 | Living room | Bench (fireplace or piano type) | 5 | 35 | 14 FAM Exhibit 612.3-1 |
| 2 | Living room | Bookcase | 20 | 125 | 14 FAM Exhibit 612.3-1 |
| 3 | Living room | Bookshelves, sectional | 3 | 25 | 14 FAM Exhibit 612.3-1 |
| 4 | Living room | Chair, occasional | 15 | 90 | 14 FAM Exhibit 612.3-1 |
| 5 | Living room | Table, occasional | 12 | 85 | 14 FAM Exhibit 612.3-1 |
| 6 | Living room | Television, table model, portable | 10 | 70 | 14 FAM Exhibit 612.3-1 |
| 7 | Living room | Television, flat screen, 42–52 inches | 35 | 100 | 14 FAM Exhibit 612.3-1 |
| 8 | Living room | Television, flat screen, 37-inch or less | 20 | 70 | 14 FAM Exhibit 612.3-1 |
| 9 | Living room | Television, flat screen, 52-inch or larger | 45 | 110 | 14 FAM Exhibit 612.3-1 |
| 10 | Dining room | Bar, portable | 15 | 100 | 14 FAM Exhibit 612.3-1 |
| 11 | Dining room | Buffet | 30 | 210 | 14 FAM Exhibit 612.3-1 |
| 12 | Dining room | Cabinet, corner | 20 | 140 | 14 FAM Exhibit 612.3-1 |
| 13 | Dining room | Cart, tea | 10 | 50 | 14 FAM Exhibit 612.3-1 |
| 14 | Dining room | Chair, straight | 5 | 35 | 14 FAM Exhibit 612.3-1 |
| 15 | Dining room | Closet, china | 25 | 175 | 14 FAM Exhibit 612.3-1 |
| 16 | Dining room | Pad for large rug | 8 | 40 | 14 FAM Exhibit 612.3-1 |
| 17 | Dining room | Pad for small rug | 3 | 15 | 14 FAM Exhibit 612.3-1 |
| 18 | Dining room | Rug, large | 10 | 70 | 14 FAM Exhibit 612.3-1 |
| 19 | Dining room | Rug, small | 3 | 20 | 14 FAM Exhibit 612.3-1 |
| 20 | Dining room | Server | 15 | 100 | 14 FAM Exhibit 612.3-1 |
| 21 | Dining room | Table, extension type | 30 | 210 | 14 FAM Exhibit 612.3-1 |
| 22 | Bedroom | Bed, bunk (set of 2, including spring and mattress) | 70 | 300 | 14 FAM Exhibit 612.3-1 |
| 23 | Bedroom | Bed, double (including spring and mattress) | 60 | 300 | 14 FAM Exhibit 612.3-1 |
| 24 | Bedroom | Bed, queen (including spring and mattress) | 40 | 200 | 14 FAM Exhibit 612.3-1 |
| 25 | Bedroom | Bed, king-size (including spring and mattress) | 70 | 400 | 14 FAM Exhibit 612.3-1 |
| 26 | Bedroom | Bed, single (including spring and mattress) | 40 | 200 | 14 FAM Exhibit 612.3-1 |
| 27 | Bedroom | Chair, boudoir | 10 | 40 | 14 FAM Exhibit 612.3-1 |
| 28 | Miscellaneous (source section) | Sofa, 2-cushion | 35 | 245 | 14 FAM Exhibit 612.3-1 |
| 29 | Miscellaneous (source section) | Sofa, 3-cushion | 50 | 350 | 14 FAM Exhibit 612.3-1 |
| 30 | Appliances | Refrigerator (6 cubic feet or less) | 30 | 210 | 14 FAM Exhibit 612.3-1 |
| 31 | Appliances | Refrigerator (7 to 10 cubic feet) | 45 | 315 | 14 FAM Exhibit 612.3-1 |
| 32 | Appliances | Refrigerator (11 cubic feet and over) | 60 | 420 | 14 FAM Exhibit 612.3-1 |
| 33 | Appliances | Washing machine | 25 | 200 | 14 FAM Exhibit 612.3-1 |

## Interpretation and restrictions

1. All 33 rows have both fields in the same primary reference. They are source averages, not guaranteed measurements, statistical ranges, or universal consumer-household constants.
2. Do not collapse sofa cushion categories or refrigerator capacity categories. If the visitor cannot identify the matching source category, the model must preserve uncertainty rather than silently choose one.
3. Keep weight and volume as independent source fields. Do not derive one from the other.
4. The source does not establish typical item quantities by bedroom count, household size, or family composition. Quantities must remain user-entered; no preset quantity assumptions are authorized.
5. This list does not establish vehicle classes, usable truck cube, payload limits, number of trips, shipment allocation, moving prices, or DIY rental prices.
6. The general unlisted-item density rule is not an item-specific source value and must not be used to fill or manufacture named-item rows.

## Stop / continuation decision

**Prototype A source coverage is improved:** the full Exhibit audit resolves all three previously blank candidate families through six source-specific rows (two sofa variants, three refrigerator capacity bands, one washing machine). This is still a limited seed dictionary, not a comprehensive household inventory or a representative consumer shipment dataset.

Stop Prototype A here. Do not begin Prototype B, vehicle fit, household presets, production inventory UI, or price integration under this task. Those require separate authorization and additional evidence.

## Production boundary

No production files, calculator formulas, prices, coefficients, household-size assumptions, route data, UI, or deployments changed. This is research evidence only.
