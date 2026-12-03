# Calculator competitiveness audit and FMCSA editorial review

**Date:** 2026-12-03  
**Production commit audited:** `d787ab98b3750809b572d5da72b66f9987a70ffa` (`d787ab9`, PR #320)  
**Production deployment:** `dpl_5HE8axsCJyi72VGkJj4LFtgM3wfa`, READY, alias `https://relocation-cost-psi.vercel.app`.

## 1. Production verification after PR #320

Direct Vercel deployment fetches returned HTTP 200 for all five pages below. Each page carried build commit `d787ab9`.

| Page | Live title | Live description / link evidence |
|---|---|---|
| Homepage `/` | `US Moving Cost & Relocation Package Calculator — Relocation Cost` | Claude's restored description is live; one contextual `/calculator/#quote-comparator` link is present. |
| Calculator `/calculator/` | `Moving & Relocation Cost Calculator — Compare Quotes` | Retains “relocation”; description says “Estimate your US moving budget…” and “Not a binding quote.” Comparator section has `id="quote-comparator"`. |
| Reading a quote | Existing title retained | One contextual comparator anchor present. |
| DIY vs movers | Existing title retained | One contextual comparator anchor present. |
| Employer package | Existing title retained | One contextual comparator anchor present. |

The homepage title/description were not changed by the merged PR, as Claude requested. The calculator title retains “Relocation.” The comparator anchor exists in the calculator HTML, and all four intended referring pages have the anchor link.

GitHub Actions **Verify live site #284** completed SUCCESS on production commit `d787ab9`. Build #1081 and Validate calculator and site #325 also completed SUCCESS. This is the actual production verification, not a preview-only claim. No GSC or indexing analysis was repeated.

## 2. Five competitive criteria for the core moving-cost calculator

| Criterion | Verdict | Evidence and interpretation |
|---|---|---|
| Ease of starting | **PASS** | The live homepage provides a quick-start form with from-state, to-state, home-size and move-type choices and a direct “Build my budget” action. The calculator says its four starting choices are enough and that other sections are optional. This passes the structural low-friction test; this audit did not perform a fresh physical-device usability study. |
| Realism of the estimate | **FAIL — accuracy not established** | The methodology explicitly labels the $350 base, $0.56/mile, size/type multipliers, 10% contingency and ±20% model band as planning assumptions, not published market prices. U-Haul mileage-band averages are only a lower-bound floor for the DIY base; they are not a universal mover-price coefficient. The CMR 25th–75th percentile reference is one mover network's booked full-service estimates, not a national market range or final invoices. No blind validation against independent, anonymized completed-move invoices has been demonstrated. The model is transparent, but the current evidence cannot support a claim of realistic/validated market pricing. |
| Shipment-size sensitivity | **FAIL — material edge case** | Four size groups are offered (Studio/1BR, 2BR, 3BR, 4+BR), but their bedroom-to-volume descriptions are approximations. Existing regression test `CA → TX home-size comparison with DIY` at 1,317 miles returns **$1,822.70 for all four sizes**. The code's U-Haul benchmark floor dominates the DIY model at that route, so the size input has no effect on the DIY estimate there. The same test suite confirms size affects rental-truck/full-service cases, so this is a scenario-specific sensitivity gap, not proof that size never matters. |
| Transparency | **PASS** | The live methodology page exposes the formula, every input, dated source references, the distinction between sourced benchmarks and assumptions, distance limitations, CMR's one-network scope and the non-quote disclaimer. The calculator says blank optional costs are omitted rather than treated as free; it distinguishes refundable deposits from permanent costs. The quote comparator does not infer missing fees. One wording precision issue about “not-to-exceed” is corrected in this PR. |
| Decision usefulness | **PASS — bounded scope** | The calculator supports three move scenarios, an itemized cost breakdown, a planning band, a source-specific full-service reference range, employer cash/direct-payment gap, refundable-deposit and living cash reserves. The quote comparator organizes two visitor-entered offers by amount, entered fees, estimate wording and service scope. It helps structure a decision; it does not certify a mover, assess complaint history or select a “best” provider. |

### Decision / no unsupported price changes

The FAIL results are real product-quality gaps. They do **not** authorize replacing assumptions with guessed market prices. No calculator price, coefficient, formula, CMR/U-Haul benchmark, route distance or production estimate logic was changed in this PR. The realism gap remains open pending cohort-valid, independent price evidence and blind validation. The shipment-size gap remains open pending a sourced size model and proof that an optional inventory input improves accuracy and usability. B17 remains the research path for item-level size estimation; this audit provides a reproducible reason to prioritize it after its dependency gates.

## 3. FMCSA review of the three unpublished article drafts

Reviewed against official FMCSA pages, not third-party summaries. All three drafts were edited and remain **unpublished** under `docs/marketing/drafts/`.

### Draft 1 — compare two moving company quotes
- Added FMCSA's interstate written-estimate requirement, including transportation, accessorial and advance charges; clarified that a verbal/rate quote is not a written estimate and that estimates should be based on actual or virtual inspection.
- Added the 50-mile physical-survey rule and written-waiver nuance from Subpart D.
- Clarified estimate types, scope changes, mover-vs-broker checks, registration/complaint history and paperwork.
- Corrected “valuation / protection” language so it does not conflate mover valuation/liability with third-party insurance.
- Added direct FMCSA source links.

### Draft 2 — binding vs non-binding estimates
- Binding estimate: tied to quantities/services listed; added the rule for new items/services and relevant unforeseen conditions.
- Non-binding estimate: added the 110% **at-delivery** rule. Clarified it is not a blanket statement that every later charge is included; additional requested services and tariff-defined impracticable operations have separate rules.
- Added an explicit note: FMCSA's interstate consumer guidance describes binding and non-binding categories; “not-to-exceed” is not presented as a separate third federal category. Readers are told to ask whether the written estimate is binding and obtain the conditions in writing.
- Clarified valuation versus insurance and added direct FMCSA links.

### Draft 3 — quote comparison checklist
- Expanded to 12 checks: written estimate, mover/broker identity, registration and complaints, inventory, inspection, locations/dates, estimate type, packing, valuation/liability, storage/access, other charges, documents/payment.
- Added FMCSA recommendations to obtain estimates from at least three movers/brokers and compare price plus services.
- Added direct FMCSA links and explicit interstate/intrastate scope caveat.

### Official FMCSA source register
- [What is a binding move estimate?](https://www.fmcsa.dot.gov/consumer-protection/protect-your-move/what-binding-move-estimate) — written estimates, rate quote distinction, estimate types, 110% at delivery.
- [Estimating Charges (Subpart D)](https://www.fmcsa.dot.gov/protect-your-move/how-to/subpartD) — written charges, actual/virtual inspection, 50-mile survey rule, binding/non-binding detail and additional-service conditions.
- [Steps to Select a Mover](https://www.fmcsa.dot.gov/protect-your-move/select-mover) — multiple estimates, registration and complaint history, price is not the only selection factor.
- [Understanding Valuation and Insurance Options](https://www.fmcsa.dot.gov/consumer-protection/protect-your-move/understanding-valuation-and-insurance-options) — Full Value Protection, Released Value and distinction from insurance.
- [Moving Checklist](https://www.fmcsa.dot.gov/protect-your-move/moving-checklist) — document and process checks.

## 4. Source-based UI precision fix in this PR

The comparator previously called “not-to-exceed” a standalone “estimate type.” FMCSA's federal interstate guidance describes binding and non-binding estimate categories. The component now labels this selection **“Not-to-exceed wording (confirm whether binding)”** and its result text directs the visitor to confirm the written estimate's binding status and conditions. The underlying stored value remains for compatibility; this is wording only, not legal classification or price logic. A regression assertion was added.

## 5. Guardrails and Claude handoff

- Three drafts are documentation only: no Astro routes, no sitemap entries, no publication.
- No invented prices, no new market coefficients, no formula or route-data changes, no estimate recalibration.
- No analytics, quote storage/transmission or indexing requests.
- Production remains the already-merged `d787ab9`; this PR is a new preview and must not be merged before Claude's review.
- Required review: verify the two FAIL findings and proposed research gates; check FMCSA legal wording; review “not-to-exceed” UI precision; run tests/build/SEO and rendered checks. Return one consolidated ACCEPT / ACCEPT WITH SMALL FIX / REJECT verdict. Do not merge automatically.
