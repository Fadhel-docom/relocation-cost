const MAX_QUANTITY = 10000;

export function calculateShipmentInventory(items, quantities = {}) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array.");
  let totalCubicFeet = 0;
  let totalNetPounds = 0;
  let listedPieces = 0;

  for (const item of items) {
    if (!item || typeof item.id !== "string" ||
        !Number.isFinite(item.cubicFeet) || item.cubicFeet < 0 ||
        !Number.isFinite(item.netPounds) || item.netPounds < 0) {
      throw new TypeError("Each item needs an id and non-negative finite source values.");
    }
    const raw = quantities[item.id] ?? 0;
    const quantity = Number(raw);
    if (!Number.isSafeInteger(quantity) || quantity < 0 || quantity > MAX_QUANTITY) {
      throw new RangeError(`Quantity for ${item.id} must be a whole number from 0 to ${MAX_QUANTITY}.`);
    }
    totalCubicFeet += item.cubicFeet * quantity;
    totalNetPounds += item.netPounds * quantity;
    listedPieces += quantity;
  }

  return {
    listedPieces,
    totalCubicFeet,
    totalNetPounds,
    hasItems: listedPieces > 0,
  };
}
