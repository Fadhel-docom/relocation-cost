import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compareQuotes } from "./quote-comparator.js";

const quote = (overrides = {}) => ({
  id: "A", base: "5000", bindingStatus: "binding",
  fees: { packing: "0", valuation: "0", storage: "0", access: "0", fuel: "0", other: "0" },
  services: { packing: "included", valuation: "included", storage: "unknown", access: "included", fuel: "unknown" },
  ...overrides,
});

test("adds only visitor-entered additional fees to each provider amount", () => {
  const result = compareQuotes([
    quote({ fees: { packing: "250", valuation: "0", storage: "100", access: "0", fuel: "50", other: "25" } }),
    quote({ id: "B", base: "5300" }),
  ]);
  assert.equal(result.valid, true);
  assert.equal(result.quotes[0].additionalFees, 425);
  assert.equal(result.quotes[0].adjustedTotal, 5425);
  assert.equal(result.quotes[1].adjustedTotal, 5300);
  assert.equal(result.comparison.lowerQuoteId, "B");
  assert.equal(result.comparison.difference, 125);
});

test("does not invent a winner when adjusted totals are equal", () => {
  const result = compareQuotes([quote(), quote({ id: "B" })]);
  assert.equal(result.comparison.lowerQuoteId, null);
  assert.equal(result.comparison.difference, 0);
});

test("flags service-scope differences instead of implying equal offers", () => {
  const result = compareQuotes([
    quote(),
    quote({ id: "B", services: { packing: "additional", valuation: "included", storage: "unknown", access: "included", fuel: "unknown" } }),
  ]);
  assert.equal(result.comparison.sameScope, false);
  assert.deepEqual(result.comparison.scopeDifferences, ["packing", "storage", "fuel"]);
});

test("treats unconfirmed service inclusions as unknown, not included", () => {
  const result = compareQuotes([quote(), quote({ id: "B", services: {} })]);
  assert.equal(result.quotes[1].services.packing, "unknown");
  assert.equal(result.comparison.sameScope, false);
});

test("rejects a missing base quote amount", () => {
  const result = compareQuotes([quote({ base: "" }), quote({ id: "B" })]);
  assert.equal(result.valid, false);
  assert.match(result.error, /valid quote amount/);
});

test("rejects negative, non-finite, and over-limit extra fees", () => {
  for (const invalid of ["-1", "Infinity", "1000001"]) {
    const result = compareQuotes([quote({ fees: { packing: invalid } }), quote({ id: "B" })]);
    assert.equal(result.valid, false, invalid);
  }
});

test("blank optional fees are treated as zero without becoming market assumptions", () => {
  const result = compareQuotes([
    quote({ fees: { packing: "", valuation: "", storage: "", access: "", fuel: "", other: "" } }),
    quote({ id: "B" }),
  ]);
  assert.equal(result.valid, true);
  assert.equal(result.quotes[0].additionalFees, 0);
  assert.equal(result.quotes[0].adjustedTotal, 5000);
});

test("rejects malformed quote collections", () => {
  assert.equal(compareQuotes([]).valid, false);
  assert.equal(compareQuotes([quote()]).valid, false);
});

test("preserves all declared estimate types and treats invalid types as unknown", () => {
  for (const bindingStatus of ["binding", "non-binding", "not-to-exceed", "unknown"]) {
    const result = compareQuotes([quote({ bindingStatus }), quote({ id: "B" })]);
    assert.equal(result.quotes[0].bindingStatus, bindingStatus);
  }
  const invalid = compareQuotes([quote({ bindingStatus: "guaranteed-cheapest" }), quote({ id: "B" })]);
  assert.equal(invalid.quotes[0].bindingStatus, "unknown");
});

test("quote comparison stays local and includes a responsive stacked mobile layout", () => {
  const component = readFileSync(new URL("../components/QuoteComparator.astro", import.meta.url), "utf8");
  assert.doesNotMatch(component, /localStorage|sessionStorage|fetch\s*\(|sendBeacon|@vercel\/analytics|track\s*\(/i);
  assert.match(component, /grid gap-5 lg:grid-cols-2/);
  assert.match(component, /not saved, sent to us, or included in analytics/);
  assert.match(component, /Not-to-exceed wording \(confirm whether binding\)/);
  assert.match(component, /confirm whether the written estimate is binding/);
});

test("two unknown statuses are not reported as matching scope", () => {
  const result = compareQuotes([quote({ services: {} }), quote({ id: "B", services: {} })]);
  assert.equal(result.comparison.sameScope, false);
  assert.equal(result.comparison.scopeDifferences.length, 5);
});

test("an extra fee without an amount is reported as missing", () => {
  const result = compareQuotes([quote({ services: { packing: "additional" }, fees: {} }), quote({ id: "B", services: {}, fees: {} })]);
  assert.deepEqual(result.comparison.missingFees, [{ id: "A", key: "packing" }]);
});
