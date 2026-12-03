# B17 Prototype A — sourced household-item reference list

**Date:** 2026-12-03  
**Status:** research-only inventory dictionary; not production data  
**Scope:** 30 candidate item labels; no prices, rates, coefficients, household totals, bedroom mapping, vehicle-fit logic, or production changes.

## Source decision

The usable primary source found for this prototype is the U.S. Department of State's **14 FAM 612.3-1 / Exhibit 612.3-1, “Personal Effects Net Weight and Cubic Foot Measure for Estimating Net Shipment or Storage Weights.”**

- Guidance section 14 FAM 612.3-1: https://fam.state.gov/FAM/14FAM/14FAM0610.html
- Exhibit data revision shown on the table: CT:LOG-363, 2022-10-05.
- Explanatory guidance revision: CT:LOG-418, 2025-06-05.

The exhibit supplies both **average cubic feet per piece** and **average estimated net weight in pounds** for the listed items. It is an official Foreign Service household-effects planning guide, not a representative survey of all U.S. households or a consumer-moving dataset. The source itself says the figures are averages for guidance, actual shipment weight should be obtained by weighing where possible, and the cubic-foot column indicates item size. It also notes that the listed weights for fragile items normally include preliminary packing/crating materials.

## Prototype A item dictionary

All values below are copied as published in 14 FAM Exhibit 612.3-1. “Per piece” means one listed article/set as described by the source. No derived or converted values are included.

| # | Room/group | Item as described by source | Average ft³ per piece | Average net lb per piece | Source |
|---:|---|---|---:|---:|---|
| 1 | Living room | Bench, fireplace or piano type | 5 | 35 | 14 FAM Exhibit 612.3-1 |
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
| 28 | Not specified in this extraction | Sofa / standard three-seat sofa |  |  | No item-specific pair verified in this prototype; intentionally blank |
| 29 | Kitchen/appliance | Refrigerator, household |  |  | No item-specific pair verified in this prototype; intentionally blank |
| 30 | Laundry/appliance | Washer, household |  |  | No item-specific pair verified in this prototype; intentionally blank |

## Interpretation and restrictions

1. The 27 populated rows are source averages, not guaranteed measurements, statistical ranges, or universal consumer-household constants.
2. The three blank rows are intentionally unfilled. Do not infer values from dimensions, online listings, another item's average, or a pounds-per-cubic-foot conversion.
3. Do not fill a blank with the 14 FAM general screening rule for unlisted goods. This prototype deliberately preserves missing item-level evidence rather than turning a general rule into a per-item coefficient.
4. Keep weight and volume as two independent source fields. Do not derive one from the other.
5. The source does not establish typical item quantities by bedroom count, household size, or family composition. Quantities must remain user-entered; no preset quantity assumptions are authorized by this prototype.
6. This list does not establish vehicle classes, usable truck cube, payload limits, number of trips, shipment allocation, moving prices, or DIY rental prices.

## Stop / continuation decision

**Prototype A's source gate is met for a limited seed dictionary:** 27 named items have both source fields in one official primary reference; 3 candidate item types remain blank. This is sufficient to preserve a research-only item dictionary, but not sufficient to claim broad household coverage or build a complete household inventory model.

Stop Prototype A here. Do not expand by importing unsupported secondary numbers. A future extension requires item-level primary sources with both volume and weight, or a separately approved source-quality rule. Prototype B (vehicle-fit) is not part of this work.

## Production boundary

No production files, calculator formulas, prices, coefficients, route data, UI, or deployments were changed. This document is research evidence only.
