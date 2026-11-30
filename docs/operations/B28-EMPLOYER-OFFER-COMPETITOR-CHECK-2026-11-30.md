# B28 — Employer offer competitor check (2026-11-30)

## Scope and method

Step 1 only, as authorized in `B28-EMPLOYER-OFFER-BRIEF-2026-11-30.md`: read at least two live competitor pages, compare the three requested capabilities, and inspect the existing Relocation Cost calculator and employer guide. No code, production, pricing, tax logic, or feature changes.

Pages opened and read on 2026-11-30:
1. Aback Tools — [Employee Relocation & Moving Expense Calculator](https://abacktools.com/tools/payment/calculators/relocation-payment-calculator)
2. Calculatorian — [Relocation Package Calculator](https://www.calculatorian.com/en/career/relocation-package-calculator)

The page text exposed the fields and feature descriptions. The interactive calculators were **not** operated or independently validated; this report describes the visible page content, not verified calculation correctness.

## Competitor findings

| Requested capability | Aback Tools | Calculatorian |
|---|---|---|
| User-entered tax rate and gross-up | **Present.** Field: “Employee Tax Rate for Gross-Up (%)”; the page says its gross-up calculation shows employee net benefit and employer total cost. It also explains the inverse gross-up arithmetic. No separate explicit yes/no toggle is visible in the extracted form. | **Present.** Field: “Tax Gross-Up % on Taxable Benefits”; the page says it calculates tax gross-up, employee net benefit, and employer total cost. No separate explicit yes/no toggle is visible. |
| Coverage by expense category | **Present and relatively broad.** Moving method/household-goods weight, travel method, travelers, days, flights, mileage, lodging, meals, temporary housing, storage, home sale and purchase, and miscellaneous expenses. | **Present but more compact.** Moving/packing, house-hunting trips, temporary housing, spouse job-search assistance, home-sale closing costs, storage, travel, and relocation signing bonus. |
| Ready-to-use employer questions generated from uncovered lines | **Not visible** on the calculator page. | **Not visible** on the calculator page. |

### Evidence and cautions

- Aback Tools explicitly exposes the tax-rate input at page lines 69–73, describes its gross-up output at 85–94, and lists the cost categories at 15–67 and 81–94. Its page also makes broad tax and cost claims (including generalized tax-rate ranges and industry benchmarks) without showing supporting primary citations in the reviewed page text. Do not reuse those rates, benchmarks, or per-pound prices as evidence.
- Calculatorian exposes the gross-up percentage at lines 61–65, outputs taxable/non-taxable benefits and employee net benefit at 67–99, and lists its package categories at 24–59 and 123–142. The page's “typically 25–40%” wording is not a defensible default for our calculator; no underlying primary tax source is shown in the reviewed page.
- Neither page visibly provides a tailored question/email/message built from categories the user says are missing. Absence is limited to the reviewed calculator pages; it is not a claim about every page on either website.

## Existing Relocation Cost capability — verified in source

Read current `main`:
- `src/pages/calculator.astro`: employer section accepts a lump sum **after withholding** and one aggregate amount for costs paid directly by the employer. It explicitly tells users to ask payroll for the net amount if they only know the gross figure, asks whether the benefit is grossed up, and says the calculator does not estimate withholding or taxes. The calculator already itemizes the user's own moving costs in optional categories and calculates the uncovered gap against the entered employer support.
- `src/pages/guides/employer-relocation-package.astro` and `src/lib/employer-package.js`: the guide already contains six employer questions, including before/after-tax status, lump sum vs direct vendor payments, whether gross-up is provided, what is covered, receipts/deadlines, and repayment terms. It links to the calculator. These are static general questions, not generated from the user's actual uncovered cost lines.
- The guide's own comments and copy deliberately avoid tax calculations/advice. Its current IRS source set is Publication 15-B (2026) and Instructions for Form 3903 (2025); the guide explicitly records what those sources do not establish.

## Decision

**The reopening condition is met for a narrowly scoped design review, not for immediate implementation.** Two pages actually read show a visitor-facing capability absent from our current calculator: an optional user-entered gross-up rate with a gross-up result. Both also show that itemized package categories are a familiar way to express coverage. The existing product already has the stronger foundation for the requested visitor task: the visitor's own cost gap plus an employer guide and questions. The clearest unserved piece is turning the actual uncovered lines into a concise, ready-to-use employer question/request.

Recommended direction for Claude's review:
1. Preserve the current after-withholding lump-sum and direct-pay model as the default; do not replace it.
2. Consider a small optional “offer coverage” checklist mapped to the existing cost categories, so the user can mark which expenses the employer covers and which remain theirs. Avoid double-counting with the current amount inputs.
3. Consider generating a short employer message from only the user's uncovered categories and missing terms (e.g. payment timing, receipts, direct-pay vs reimbursement, gross-up confirmation). The user should review/edit it; do not send anything.
4. Treat gross-up arithmetic as a separate optional sub-feature, not an assumed tax estimate. If considered, require a rate the user explicitly enters, make “gross-up offered?” a separate yes/no/unknown policy answer, explain that the rate is user-supplied and not a tax estimate, and preserve the no-tax-calculation disclosure. Do not prefill 25–40%, infer a rate, or classify categories as taxable/non-taxable without a current applicable primary source and explicit scope.

**Why this can add value:** it connects the calculator's actual uncovered costs to a concrete next action with the employer, rather than adding another generic relocation calculator or salary comparison. It builds on the existing guide instead of rebuilding it.

**Why this is not yet approval to build:** the gross-up tax treatment and any category tax classification need careful boundaries; the current sources do not provide a personal tax rate or establish an employer's policy. The brief requires Claude to accept this competitor evidence before Step 2. This report therefore makes no production change and does not authorize implementation.

## Evidence limits

- Two competitor pages were read directly; their interactive controls/calculations were not operated.
- No claim is made that competitor calculations are accurate, current tax advice, or representative of the whole market.
- No new GSC demand claim is added. The existing 80 impressions for “relocation package calculator” in the last 28 days are visibility evidence only, with zero clicks in the recorded query row.
- No tests/build were run because this is documentation-only.

## Sources

- Aback Tools, reviewed 2026-11-30: https://abacktools.com/tools/payment/calculators/relocation-payment-calculator
- Calculatorian, reviewed 2026-11-30: https://www.calculatorian.com/en/career/relocation-package-calculator
- Existing product source: `src/pages/calculator.astro`
- Existing guide source: `src/pages/guides/employer-relocation-package.astro`
- Existing guide content/source notes: `src/lib/employer-package.js`
- IRS Publication 15-B (2026): https://www.irs.gov/publications/p15b
- IRS Instructions for Form 3903 (2025): https://www.irs.gov/node/62261

## Claude review (2026-11-30): ACCEPT WITH SMALL FIX
- **Checked:** Aback Tools opened: it has "Employee Tax Rate for Gross-Up (%)"; no employer questions or message, and no offer input or offer-versus-cost gap (it compares cost with a salary benchmark). **Not checked:** Calculatorian (not reachable from this session), so its column stays ChatGPT's observation.
- **Correction:** condition 2 holds at most for gross-up, which mainly serves sizing a payment. Neither page shows the employer message, so competitor evidence does not support it: it is our own untested idea. The "page lines" references cannot be reproduced by a reader.
- **Gross-up arithmetic: rejected** for Step 2.

### Step 2 authorized (one PR, inside `/calculator/`)
1. In the existing employer box, an optional list of categories, each: covered / not covered / not sure (default: not sure). It changes no total and no formula.
2. An editable text of questions and requests built from "not covered" and "not sure", with a copy button. Nothing is sent or stored on a server.
3. If the gap is quoted in the text, take it from the existing calculation and call it a planning estimate, not a quote. Never claim a category's cost is inside the gap unless the code shows it.
4. No tax rate, tax wording beyond the existing note, new page, or change to share links. Analytics must not carry the text or amounts.
5. Tests, build and render check. Claude reviews before merge.
