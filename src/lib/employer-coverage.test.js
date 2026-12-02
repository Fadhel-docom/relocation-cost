import test from "node:test";
import assert from "node:assert/strict";
import { EMPLOYER_COVERAGE_CATEGORIES, buildEmployerRequest } from "./employer-coverage.js";
import { costLines } from "./calculator.js";
import { readFileSync } from "node:fs";

test("coverage categories include permanent costs and temporary cash requirements", () => {
  assert.deepEqual(EMPLOYER_COVERAGE_CATEGORIES.map(({ key }) => key), [
    "move", "travel", "housing", "setup", "depositReserve", "extras", "fuel", "insurance",
    "packing", "equipment", "utilities", "storage", "tips", "specialty", "access",
  ]);
});

test("every existing user-entered cost line has a coverage category", () => {
  const values = Object.fromEntries(EMPLOYER_COVERAGE_CATEGORIES.filter(({ key }) => key !== "move").map(({ key }) => [key, 1]));
  const existingKeys = costLines(values).map(({ key }) => key);
  const coverageKeys = new Set(EMPLOYER_COVERAGE_CATEGORIES.map(({ key }) => key));
  for (const key of existingKeys) assert.ok(coverageKeys.has(key), `missing coverage category for ${key}`);
});

test("request lists only categories marked not covered or not sure", () => {
  const message = buildEmployerRequest({
    move: "covered",
    travel: "not-covered",
    housing: "not-sure",
    setup: "covered",
    depositReserve: "not-covered",
  }, "California to Texas");
  assert.match(message, /California to Texas/);
  assert.match(message, /Marked as not covered:\n- Travel to the new location/);
  assert.match(message, /Coverage I still need clarified:\n- Temporary housing/);
  assert.doesNotMatch(message, /Nonrefundable setup fees/);
  assert.match(message, /- Refundable deposit cash/);
  assert.doesNotMatch(message, /Moving \/ transport estimate/);
});

test("all-covered selections ask for confirmation without inventing a gap or amount", () => {
  const statuses = Object.fromEntries(EMPLOYER_COVERAGE_CATEGORIES.map(({ key }) => [key, "covered"]));
  const message = buildEmployerRequest(statuses);
  assert.match(message, /all listed categories as covered/);
  assert.doesNotMatch(message, /\$[0-9]/);
  assert.doesNotMatch(message, /gap|shortfall/i);
});

test("missing or invalid statuses are treated as not sure", () => {
  const message = buildEmployerRequest({ move: "invalid" });
  assert.match(message, /Moving \/ transport estimate/);
  assert.match(message, /Coverage I still need clarified/);
});

test("message contains no user-entered amounts or tracking payload", () => {
  const message = buildEmployerRequest({ travel: "not-covered" });
  assert.doesNotMatch(message, /\$|USD|amount:|employerCash|employerDirect/);
});

test("coverage selections and editable message are excluded from analytics interactions", () => {
  const script = readFileSync(new URL("../scripts/calculator.js", import.meta.url), "utf8");
  assert.match(script, /const isEmployerDraftInteraction = event =>/);
  assert.match(script, /if \(!isEmployerDraftInteraction\(event\)\) funnel\.interaction\(\)/);
  assert.doesNotMatch(script, /const ids = \[[^\]]*(?:employerCoverage|employerRequestText)/);
});

test("reset clears the coverage choices and the draft message", () => {
  const script = readFileSync(new URL("../scripts/calculator.js", import.meta.url), "utf8");
  const reset = script.slice(script.indexOf("const resetCalculator"), script.indexOf("// Start state"));
  assert.match(reset, /\[data-employer-coverage\]/);
  assert.match(reset, /draft\.value = ""/);
});
