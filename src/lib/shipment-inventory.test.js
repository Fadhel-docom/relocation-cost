import test from "node:test";
import assert from "node:assert/strict";
import { calculateShipmentInventory } from "./shipment-inventory.js";

const items = [
  { id: "sofa", cubicFeet: 35, netPounds: 245 },
  { id: "fridge", cubicFeet: 60, netPounds: 420 },
  { id: "washer", cubicFeet: 25, netPounds: 200 },
];

test("empty inventory returns zero totals", () => {
  assert.deepEqual(calculateShipmentInventory(items), {
    listedPieces: 0, totalCubicFeet: 0, totalNetPounds: 0, hasItems: false,
  });
});

test("volume and weight are summed independently from source item averages", () => {
  assert.deepEqual(calculateShipmentInventory(items, { sofa: 2, fridge: 1, washer: 1 }), {
    listedPieces: 4, totalCubicFeet: 155, totalNetPounds: 1110, hasItems: true,
  });
});

test("unentered item types do not change totals", () => {
  assert.deepEqual(calculateShipmentInventory(items, { sofa: 1, notListed: 900 }), {
    listedPieces: 1, totalCubicFeet: 35, totalNetPounds: 245, hasItems: true,
  });
});

test("invalid quantities are rejected", () => {
  for (const quantity of [-1, 1.5, "abc", 10001, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.throws(() => calculateShipmentInventory(items, { sofa: quantity }), RangeError);
  }
});

test("invalid source values are rejected", () => {
  assert.throws(() => calculateShipmentInventory([{ id: "bad", cubicFeet: -1, netPounds: 10 }]), TypeError);
});
