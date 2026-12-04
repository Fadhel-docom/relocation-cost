import test from "node:test";
import assert from "node:assert/strict";
import { calculateBudget, calculateVerifiedBudget, costBreakdown, costLines, employerGap, getUhaulBenchmark, getFullServiceRange, HOME_SIZES, ITEMIZED_KEYS, MOVE_TYPES, pickAllowed, RESERVE_WEEKS, savingsTips } from "./calculator.js";

const assertClose = (actual, expected) => {
  assert.ok(Math.abs(actual - expected) < 1e-9, `expected ${expected}, got ${actual}`);
};

const DIY = 0.65;
const TRUCK = 1;
const FULL = 1.65;

test("U-Haul benchmark uses documented mileage bands", () => {
  assert.equal(getUhaulBenchmark(200), 202);
  assert.equal(getUhaulBenchmark(350), 444);
  assert.equal(getUhaulBenchmark(750), 995);
  assert.equal(getUhaulBenchmark(1400), 1657);
  assert.equal(getUhaulBenchmark(1800), 2190);
  assert.equal(getUhaulBenchmark(2200), 2694);
  assert.equal(getUhaulBenchmark(3000), 3517);
});

test("calculateBudget anchors the DIY base on the published benchmark and adds the service premium", () => {
  const result = calculateBudget({ distance: 1400, size: 1.8, type: FULL });
  assert.equal(result.marketBenchmark, 1657);
  assert.equal(result.moveFloored, true);
  assertClose(result.move, 3068.2);
  assertClose(result.total, 3375.02);
  assertClose(result.rangeLow, 2700.016);
  assertClose(result.rangeHigh, 4050.024);
});

test("calculateBudget regression: 1400 miles, size 1.35, full-service", () => {
  const result = calculateBudget({ distance: 1400, size: 1.35, type: FULL });
  assertClose(result.move, 2715.4);
  assertClose(result.total, 2986.94);
});

test("NY → FL: 2BR/rental-truck planning case", () => {
  const result = calculateBudget({ distance: 1100, size: 1.35, type: TRUCK });
  assertClose(result.move, 1948.06);
  assertClose(result.total, 2142.866);
});

test("WA → CO: 4BR/DIY planning case is anchored on the benchmark", () => {
  const result = calculateBudget({ distance: 1300, size: 2.4, type: DIY });
  assertClose(result.move, 1657);
  assertClose(result.total, 1822.7);
  assert.equal(result.moveFloored, true);
});

test("short moves are not raised: the model already exceeds the benchmark", () => {
  const diy = calculateBudget({ distance: 100, size: 1, type: DIY });
  assert.equal(diy.moveFloored, false);
  assertClose(diy.move, 386.4);
  assertClose(diy.total, 425.04);
  const full = calculateBudget({ distance: 100, size: 1, type: FULL });
  assertClose(full.move, 442.4);
});

test("no move type is estimated below the published benchmark", () => {
  for (const distance of [1, 150, 200, 201, 500, 800, 1000, 1001, 1317, 1500, 2000, 2600, 3200]) {
    for (const size of [1, 1.35, 1.8, 2.4]) {
      for (const type of [DIY, TRUCK, FULL]) {
        const result = calculateBudget({ distance, size, type });
        assert.ok(
          result.move >= result.marketBenchmark,
          `${distance}mi size ${size} type ${type}: move ${result.move} vs benchmark ${result.marketBenchmark}`,
        );
      }
    }
  }
});

test("DIY <= rental truck <= full-service for the same distance and home size", () => {
  for (const distance of [100, 500, 1000, 1317, 2200, 3200]) {
    for (const size of [1, 1.35, 1.8, 2.4]) {
      const diy = calculateBudget({ distance, size, type: DIY });
      const truck = calculateBudget({ distance, size, type: TRUCK });
      const full = calculateBudget({ distance, size, type: FULL });
      assert.ok(diy.total <= truck.total, `${distance}mi size ${size}: DIY above truck`);
      assert.ok(truck.total <= full.total, `${distance}mi size ${size}: truck above full-service`);
    }
  }
});

test("CA → TX comparison uses one home size and gives three distinct, ordered totals", () => {
  const totals = [DIY, TRUCK, FULL].map(type => calculateBudget({ distance: 1317, size: 1.35, type }).total);
  assertClose(totals[0], 1822.7);
  assertClose(totals[1], 2206.02602);
  assertClose(totals[2], 2917.9172);
});

test("home-size comparison never decreases as the home gets larger, for every move type", () => {
  const sizes = [1, 1.35, 1.8, 2.4];
  for (const type of [DIY, TRUCK, FULL]) {
    for (const distance of [100, 500, 1000, 1317, 2200, 3200]) {
      const totals = sizes.map(size => calculateBudget({ distance, size, type, travel: 200 }).total);
      for (let i = 1; i < totals.length; i += 1) {
        assert.ok(totals[i] >= totals[i - 1] - 1e-9, `${distance}mi type ${type}: size ${sizes[i]} below size ${sizes[i - 1]}`);
      }
    }
  }
});

test("CA → TX home-size comparison with DIY gives the documented totals", () => {
  const totals = [1, 1.35, 1.8, 2.4].map(size => calculateBudget({ distance: 1317, size, type: DIY }).total);
  assertClose(totals[0], 1822.7);
  assertClose(totals[1], 1822.7);
  assertClose(totals[2], 1822.7);
  assertClose(totals[3], 1822.7);
});

test("home size and move type must be one of the offered options", () => {
  for (const size of [0, -1, 1.5, 3, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => calculateBudget({ distance: 1000, size, type: TRUCK }), RangeError, `size ${size}`);
  }
  for (const type of [0, 0.5, 2, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type }), RangeError, `type ${type}`);
  }
});

test("pickAllowed keeps offered options and falls back for anything else", () => {
  assert.equal(pickAllowed("1.35", HOME_SIZES, 1), 1.35);
  assert.equal(pickAllowed("2.4", HOME_SIZES, 1), 2.4);
  assert.equal(pickAllowed("1.65", MOVE_TYPES, 0.65), 1.65);
  for (const bad of ["", "abc", "0", "1.5", "99", null, undefined]) {
    assert.equal(pickAllowed(bad, HOME_SIZES, 1), 1, `value ${bad}`);
  }
});

test("distance 0 is rejected", () => {
  assert.throws(() => calculateBudget({ distance: 0, size: 1.35, type: 1 }), RangeError);
});

test("distance 50000 is rejected", () => {
  assert.throws(() => calculateBudget({ distance: 50000, size: 1.35, type: 1 }), RangeError);
});

test("negative travel is rejected", () => {
  assert.throws(() => calculateBudget({ distance: 1400, size: 1.35, type: 1, travel: -1 }), RangeError);
});


test("total never decreases as distance grows, for every size and move type", () => {
  for (const size of [1, 1.35, 1.8, 2.4]) {
    for (const type of [DIY, TRUCK, FULL]) {
      let previous = 0;
      for (let distance = 1; distance <= 5000; distance += 1) {
        const { total } = calculateBudget({ distance, size, type });
        assert.ok(total >= previous - 1e-9, `total fell at ${distance} mi (size ${size}, type ${type})`);
        previous = total;
      }
    }
  }
});

test("DIY <= rental truck + labor <= full-service at every distance and size", () => {
  for (const size of [1, 1.35, 1.8, 2.4]) {
    for (let distance = 1; distance <= 5000; distance += 13) {
      const diy = calculateBudget({ distance, size, type: DIY }).total;
      const truck = calculateBudget({ distance, size, type: TRUCK }).total;
      const full = calculateBudget({ distance, size, type: FULL }).total;
      assert.ok(diy <= truck && truck <= full, `ordering broke at ${distance} mi (size ${size})`);
    }
  }
});

test("the range always brackets the total", () => {
  for (const distance of [1, 199, 200, 201, 500, 501, 1000, 1001, 2500, 2501, 30000]) {
    const result = calculateBudget({ distance, size: 1.8, type: TRUCK, travel: 120, extras: 300 });
    assert.ok(result.rangeLow < result.total && result.total < result.rangeHigh);
  }
});
test("audit: DIY home sizes tie while the benchmark floor dominates, truck and full-service never tie", () => {
  const sizes = [1, 1.35, 1.8, 2.4];
  const cents = (distance, type) => sizes.map(size => Math.round(calculateBudget({ distance, size, type }).total * 100));
  assert.equal(new Set(cents(1317, DIY)).size, 1);
  assert.ok(calculateBudget({ distance: 1317, size: 2.4, type: DIY }).moveFloored);
  for (const type of [TRUCK, FULL]) {
    for (const distance of [100, 500, 1317, 2200, 3200]) {
      assert.equal(new Set(cents(distance, type)).size, sizes.length, `${distance} mi type ${type}`);
    }
  }
});

test("audit: the estimate steps up at U-Haul band boundaries (documented behavior)", () => {
  const before = calculateBudget({ distance: 1000, size: 1, type: DIY });
  const after = calculateBudget({ distance: 1001, size: 1, type: DIY });
  assertClose(before.total, 1094.5);
  assertClose(after.total, 1822.7);
});

test("audit: rounded move + other + contingency stays within $1 of the rounded total", () => {
  for (const distance of [37, 480, 1317, 2250]) {
    for (const size of [1, 1.35, 1.8, 2.4]) {
      for (const type of [DIY, TRUCK, FULL]) {
        const r = calculateBudget({ distance, size, type, travel: 100.4, housing: 100.4, setup: 66.3, extras: 66.3 });
        const parts = Math.round(r.move) + Math.round(r.other) + Math.round(r.contingency);
        assert.ok(Math.abs(parts - Math.round(r.total)) <= 1, `${distance}mi size ${size} type ${type}`);
      }
    }
  }
});

test("audit: contingency is 10% of move plus other costs and the range is plus or minus 20%", () => {
  const r = calculateBudget({ distance: 800, size: 1.8, type: TRUCK, travel: 250, extras: 400 });
  assertClose(r.contingency, (r.move + r.other) * 0.1);
  assertClose(r.total, r.move + r.other + r.contingency);
  assertClose(r.rangeLow, r.total * 0.8);
  assertClose(r.rangeHigh, r.total * 1.2);
});

test("itemized costs default to zero and leave every existing estimate unchanged", () => {
  const base = calculateBudget({ distance: 1317, size: 1.35, type: TRUCK, travel: 200, extras: 300 });
  const explicit = calculateBudget({
    distance: 1317, size: 1.35, type: TRUCK, travel: 200, extras: 300,
    fuel: 0, insurance: 0, packing: 0, equipment: 0, utilities: 0, storage: 0, tips: 0, specialty: 0, access: 0, reserveWeeks: 0, weeklyLiving: 0,
  });
  assertClose(explicit.total, base.total);
  assertClose(explicit.other, base.other);
  assertClose(base.reserve, 0);
  assertClose(base.cashNeeded, base.total);
});

test("itemized costs are added to other costs exactly as typed and get the 10% contingency", () => {
  const without = calculateBudget({ distance: 800, size: 1.8, type: TRUCK, travel: 250 });
  const items = { fuel: 120, insurance: 40, packing: 85.5, equipment: 30, utilities: 60, storage: 90, tips: 150, specialty: 200, access: 75 };
  const withItems = calculateBudget({ distance: 800, size: 1.8, type: TRUCK, travel: 250, ...items });
  const added = 120 + 40 + 85.5 + 30 + 60 + 90 + 150 + 200 + 75;
  assertClose(withItems.other, without.other + added);
  assertClose(withItems.total, without.total + added * 1.1);
  assertClose(withItems.contingency, (withItems.move + withItems.other) * 0.1);
  assert.deepEqual([...ITEMIZED_KEYS], ["fuel", "insurance", "packing", "equipment", "utilities", "storage", "tips", "specialty", "access"]);
});

test("refundable deposits increase cash needed but never become an expense or change the price range", () => {
  const plain = calculateBudget({ distance: 1000, size: 1.35, type: DIY });
  const deposit = calculateBudget({ distance: 1000, size: 1.35, type: DIY, depositReserve: 1800 });
  assertClose(deposit.depositReserve, 1800);
  assertClose(deposit.other, plain.other);
  assertClose(deposit.total, plain.total);
  assertClose(deposit.contingency, plain.contingency);
  assertClose(deposit.rangeLow, plain.rangeLow);
  assertClose(deposit.rangeHigh, plain.rangeHigh);
  assertClose(deposit.cashNeeded, plain.cashNeeded + 1800);
  const bothReserves = calculateBudget({ distance: 1000, size: 1.35, type: DIY, depositReserve: 1800, reserveWeeks: 2, weeklyLiving: 300 });
  assertClose(bothReserves.cashNeeded, plain.total + 1800 + 600);
  assert.equal(costLines({ depositReserve: 1800 }).length, 0);
  const gap = employerGap({ employerCash: 500 }, deposit);
  assertClose(gap.gapWithBuffer, deposit.cashNeeded - 500);
});

test("cash buffer is weeks times weekly living cost, outside contingency and range", () => {
  const plain = calculateBudget({ distance: 1000, size: 1.35, type: DIY });
  const buffered = calculateBudget({ distance: 1000, size: 1.35, type: DIY, reserveWeeks: 6, weeklyLiving: 450 });
  assertClose(buffered.reserve, 2700);
  assertClose(buffered.total, plain.total);
  assertClose(buffered.contingency, plain.contingency);
  assertClose(buffered.rangeLow, plain.rangeLow);
  assertClose(buffered.rangeHigh, plain.rangeHigh);
  assertClose(buffered.cashNeeded, plain.total + 2700);
});

test("itemized costs, weekly living cost and reserve weeks are validated", () => {
  for (const key of ITEMIZED_KEYS) {
    assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, [key]: -1 }), RangeError, key);
    assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, [key]: 1000001 }), RangeError, key);
    assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, [key]: Number.NaN }), RangeError, key);
  }
  assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, depositReserve: -1 }), RangeError);
  assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, depositReserve: 1000001 }), RangeError);
  assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, depositReserve: Number.NaN }), RangeError);
  assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, weeklyLiving: -5 }), RangeError);
  assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, weeklyLiving: 100001 }), RangeError);
  for (const reserveWeeks of [1, 3, 5, 52, -2, Number.NaN]) {
    assert.throws(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, reserveWeeks }), RangeError, `weeks ${reserveWeeks}`);
  }
  for (const reserveWeeks of RESERVE_WEEKS) {
    assert.doesNotThrow(() => calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, reserveWeeks, weeklyLiving: 300 }));
  }
});

test("cost breakdown percentages are whole numbers that always add up to 100", () => {
  for (const distance of [100, 480, 1317, 2250]) {
    for (const type of [DIY, TRUCK, FULL]) {
      const input = { distance, size: 1.35, type, travel: 333, housing: 777, setup: 111, extras: 59, fuel: 41, packing: 23 };
      const parts = costBreakdown(input, calculateBudget(input));
      assert.equal(parts.reduce((sum, part) => sum + part.percent, 0), 100, `${distance} mi type ${type}`);
      assert.ok(parts.every(part => Number.isInteger(part.percent) && part.amount > 0));
    }
  }
});

test("cost breakdown lists only costs above zero and matches the total", () => {
  const input = { distance: 1317, size: 1.35, type: TRUCK, travel: 200 };
  const result = calculateBudget(input);
  const parts = costBreakdown(input, result);
  assert.deepEqual(parts.map(part => part.key), ["move", "travel", "contingency"]);
  assertClose(parts.reduce((sum, part) => sum + part.amount, 0), result.total);
});

test("cost breakdown folds extras and itemized costs together and ignores the cash buffer", () => {
  const input = { distance: 800, size: 1.8, type: TRUCK, extras: 100, fuel: 50, insurance: 25, packing: 10, equipment: 5, utilities: 10, reserveWeeks: 4, weeklyLiving: 500 };
  const result = calculateBudget(input);
  const parts = costBreakdown(input, result);
  assertClose(parts.find(part => part.key === "extras").amount, 200);
  assertClose(parts.reduce((sum, part) => sum + part.amount, 0), result.total);
});

test("savings tips are chosen from the inputs and always end with the quotes reminder", () => {
  const bare = { distance: 1317, size: 1.35, type: TRUCK };
  const tips = savingsTips(bare, calculateBudget(bare));
  assert.ok(tips.length >= 2 && tips.length <= 4);
  assert.match(tips[tips.length - 1], /provider quotes/);
  assert.ok(tips.some(tip => /largest cost/.test(tip)));

  const full = {
    distance: 1317, size: 1.35, type: FULL, travel: 900, housing: 1500, setup: 800, extras: 50,
    fuel: 100, insurance: 60, packing: 40, reserveWeeks: 4, weeklyLiving: 400,
  };
  const fullTips = savingsTips(full, calculateBudget(full));
  assert.ok(fullTips.every(tip => !/\$\d/.test(tip)), "tips make no price claims");
  assert.ok(!fullTips.some(tip => /Add fuel/.test(tip)), "no fuel tip for full-service or when fuel is entered");
  assert.ok(fullTips.some(tip => /temporary housing/.test(tip)));
  assert.match(fullTips[fullTips.length - 1], /provider quotes/);
});

test("cost lines list only the entered costs above zero, in a fixed order, and sum to other costs", () => {
  const input = { distance: 900, size: 1.35, type: TRUCK, housing: 600, travel: 150, fuel: 80, utilities: 45, packing: 0 };
  const lines = costLines(input);
  assert.deepEqual(lines.map(line => line.key), ["travel", "housing", "fuel", "utilities"]);
  assertClose(lines.reduce((sum, line) => sum + line.amount, 0), calculateBudget(input).other);
  assert.deepEqual(costLines({ distance: 900, size: 1.35, type: TRUCK }), []);
});

test("every itemized key appears in the printable lines and in the breakdown group", () => {
  const input = { distance: 900, size: 1.35, type: TRUCK };
  for (const key of ITEMIZED_KEYS) input[key] = 10;
  const lines = costLines(input);
  assert.deepEqual(lines.map(line => line.key).sort(), [...ITEMIZED_KEYS].sort());
  const result = calculateBudget(input);
  const grouped = costBreakdown(input, result).find(part => part.key === "extras");
  assertClose(grouped.amount, 10 * ITEMIZED_KEYS.length);
});

test("employer package: no amounts entered means no comparison", () => {
  const result = calculateBudget({ distance: 1000, size: 1.35, type: TRUCK });
  assert.equal(employerGap({}, result), null);
  assert.equal(employerGap({ employerCash: 0, employerDirect: 0 }, result), null);
});

test("employer package: gap is the budget minus what the employer covers, and does not change the estimate", () => {
  const input = { distance: 1000, size: 1.35, type: TRUCK, travel: 300 };
  const plain = calculateBudget(input);
  const gap = employerGap({ employerCash: 2000, employerDirect: 500 }, plain);
  assertClose(gap.covered, 2500);
  assertClose(gap.gap, plain.total - 2500);
  assertClose(gap.gapLow, plain.rangeLow - 2500);
  assertClose(gap.gapHigh, plain.rangeHigh - 2500);
  assert.equal(gap.gapWithBuffer, null);
  const again = calculateBudget(input);
  assertClose(again.total, plain.total);
});

test("employer package: status shows short, surplus or even, and the cash buffer is reported separately", () => {
  const result = calculateBudget({ distance: 1000, size: 1.35, type: TRUCK, reserveWeeks: 4, weeklyLiving: 500 });
  assert.equal(employerGap({ employerCash: 100 }, result).status, "short");
  assert.equal(employerGap({ employerCash: result.total + 1 }, result).status, "surplus");
  assert.equal(employerGap({ employerCash: result.total }, result).status, "even");
  const withBuffer = employerGap({ employerCash: 1000 }, result);
  assertClose(withBuffer.gapWithBuffer, result.total + 2000 - 1000);
});

test("employer package amounts are validated", () => {
  const result = calculateBudget({ distance: 1000, size: 1.35, type: TRUCK });
  for (const key of ["employerCash", "employerDirect"]) {
    for (const bad of [-1, 1000001, Number.NaN]) {
      assert.throws(() => employerGap({ [key]: bad }, result), RangeError, `${key} ${bad}`);
    }
  }
});

test("totals are consistent across the whole grid: never fall as size or service level grows, and never fall below the published benchmark", () => {
  const distances = [1, 50, 99, 100, 250, 499, 500, 999, 1000, 1500, 2000, 2999, 3000, 5000, 30000];
  const sizes = [...HOME_SIZES];
  const types = [...MOVE_TYPES];
  for (const distance of distances) {
    for (const type of types) {
      let previous = -Infinity;
      for (const size of sizes) {
        const r = calculateBudget({ distance, size, type });
        assert.ok(r.total >= previous - 1e-9, `size order at ${distance} mi, type ${type}`);
        assert.ok(r.move >= r.marketBenchmark - 1e-9, `benchmark floor at ${distance} mi`);
        previous = r.total;
      }
    }
    for (const size of sizes) {
      let previous = -Infinity;
      for (const type of types) {
        const r = calculateBudget({ distance, size, type });
        assert.ok(r.total >= previous - 1e-9, `type order at ${distance} mi, size ${size}`);
        previous = r.total;
      }
    }
  }
});


test("CMR full-service ranges preserve the published quartile bounds, median and cell sample", () => {
  const studio = getFullServiceRange(1250, 1);
  assert.deepEqual(
    { low: studio.low, median: studio.median, high: studio.high, n: studio.n, band: studio.distanceBand },
    { low: 1890, median: 2120, high: 2420, n: 144, band: "1,000–1,499 miles" },
  );
  const fourBedroom = getFullServiceRange(1250, 2.4);
  assert.deepEqual(
    { low: fourBedroom.low, median: fourBedroom.median, high: fourBedroom.high, n: fourBedroom.n },
    { low: 7620, median: 9000, high: 11020, n: 47 },
  );
});

test("CMR range lookup uses the exact distance-band boundaries and returns no range below coverage", () => {
  assert.equal(getFullServiceRange(99, 1), null);
  assert.equal(getFullServiceRange(100, 1).distanceBand, "100–499 miles");
  assert.equal(getFullServiceRange(499, 1).distanceBand, "100–499 miles");
  assert.equal(getFullServiceRange(500, 1).distanceBand, "500–999 miles");
  assert.equal(getFullServiceRange(999, 1).distanceBand, "500–999 miles");
  assert.equal(getFullServiceRange(1000, 1).distanceBand, "1,000–1,499 miles");
  assert.equal(getFullServiceRange(1499, 1).distanceBand, "1,000–1,499 miles");
  assert.equal(getFullServiceRange(1500, 1).distanceBand, "1,500–1,999 miles");
  assert.equal(getFullServiceRange(1999, 1).distanceBand, "1,500–1,999 miles");
  assert.equal(getFullServiceRange(2000, 1).distanceBand, "2,000+ miles");
});

test("published full-service range adds entered costs and contingency to both bounds without averaging them", () => {
  const result = calculateBudget({ distance: 1250, size: 2.4, type: FULL, travel: 200, housing: 300 });
  assert.equal(result.publishedRange.low, 7620);
  assert.equal(result.publishedRange.high, 11020);
  assertClose(result.publishedRange.totalLow, (7620 + 500) * 1.1);
  assertClose(result.publishedRange.totalMedian, (9000 + 500) * 1.1);
  assertClose(result.publishedRange.totalHigh, (11020 + 500) * 1.1);
  assert.ok(result.publishedRange.totalLow < result.publishedRange.totalMedian);
  assert.ok(result.publishedRange.totalMedian < result.publishedRange.totalHigh);
});

test("published CMR range is available only for full-service and never changes the existing model estimate", () => {
  const full = calculateBudget({ distance: 1250, size: 1.8, type: FULL });
  const truck = calculateBudget({ distance: 1250, size: 1.8, type: TRUCK });
  const diy = calculateBudget({ distance: 1250, size: 1.8, type: DIY });
  assert.ok(full.publishedRange);
  assert.equal(truck.publishedRange, null);
  assert.equal(diy.publishedRange, null);
  assertClose(full.total, 3208.7);
});

test("CMR range lookup rejects invalid sizes and distances", () => {
  assert.throws(() => getFullServiceRange(1000, 1.5), RangeError);
  assert.throws(() => getFullServiceRange(0, 1), RangeError);
});


test("public price gate requires a real quote for DIY and truck plus labor", () => {
  for (const type of [DIY, TRUCK]) {
    const result = calculateVerifiedBudget({ distance: 1317, size: 2.4, type });
    assert.equal(result.available, false);
    assert.equal(result.priceBasis, "quote_required");
    assert.match(result.reason, /quote/i);
  }
});

test("public price gate uses the CMR booked median and published range for full service", () => {
  const result = calculateVerifiedBudget({ distance: 1317, size: 2.4, type: FULL });
  assert.equal(result.available, true);
  assert.equal(result.priceBasis, "cmr_booked_median");
  assert.equal(result.move, 9000);
  assert.equal(result.publishedRange.n, 47);
  assert.equal(result.rangeLow, (7620 * 1.1));
  assert.equal(result.rangeHigh, (11020 * 1.1));
  assert.equal(result.total, 9900);
});

test("a visitor-entered provider quote overrides model assumptions for every move type", () => {
  for (const type of [DIY, TRUCK, FULL]) {
    const result = calculateVerifiedBudget({
      distance: 1317, size: 2.4, type, moveQuote: 4200, travel: 100,
    });
    assert.equal(result.available, true);
    assert.equal(result.priceBasis, "user_quote");
    assert.equal(result.move, 4200);
    assert.equal(result.other, 100);
    assert.equal(result.total, 4730);
    assert.equal(result.rangeLow, result.total);
    assert.equal(result.rangeHigh, result.total);
  }
});

test("verified price gate rejects invalid user quote values", () => {
  for (const moveQuote of [-1, 1000001, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(
      () => calculateVerifiedBudget({ distance: 500, size: 1, type: DIY, moveQuote }),
      RangeError,
    );
  }
});

test("full-service without a matching CMR cell also requires a written quote", () => {
  const result = calculateVerifiedBudget({ distance: 50, size: 1, type: FULL });
  assert.equal(result.available, false);
  assert.equal(result.priceBasis, "quote_required");
});
