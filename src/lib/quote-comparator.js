export const QUOTE_FEE_FIELDS = Object.freeze(["packing", "valuation", "storage", "access", "fuel", "other"]);
export const QUOTE_SERVICE_FIELDS = Object.freeze(["packing", "valuation", "storage", "access", "fuel"]);
const validStatuses = new Set(["included", "additional", "unknown"]);
const MAX_AMOUNT = 1_000_000;

function readAmount(value, required = false) {
  if (value === "" || value === null || value === undefined) return required ? null : 0;
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 && amount <= MAX_AMOUNT ? amount : null;
}

/** Compares only visitor-entered amounts. No market price or missing fee is inferred. */
export function compareQuotes(quotes) {
  if (!Array.isArray(quotes) || quotes.length !== 2) return { valid: false, error: "Enter two quotes to compare." };

  const normalized = quotes.map((quote, index) => {
    const base = readAmount(quote?.base, true);
    const fees = Object.fromEntries(QUOTE_FEE_FIELDS.map(key => [key, readAmount(quote?.fees?.[key])]));
    const invalidFee = Object.values(fees).some(value => value === null);
    const services = Object.fromEntries(QUOTE_SERVICE_FIELDS.map(key => {
      const status = quote?.services?.[key] ?? "unknown";
      return [key, validStatuses.has(status) ? status : "unknown"];
    }));
    if (base === null || invalidFee) return { id: quote?.id ?? String(index), valid: false };

    const additionalFees = Object.values(fees).reduce((sum, value) => sum + value, 0);
    return {
      id: quote?.id ?? String(index), valid: true, base, fees, additionalFees,
      adjustedTotal: base + additionalFees,
      bindingStatus: ["binding", "non-binding", "not-to-exceed", "unknown"].includes(quote?.bindingStatus) ? quote.bindingStatus : "unknown",
      services,
    };
  });

  if (normalized.some(quote => !quote.valid)) return { valid: false, error: "Enter a valid quote amount and non-negative additional fees for both offers." };

  const [first, second] = normalized;
  const lowerQuoteId = first.adjustedTotal === second.adjustedTotal ? null : first.adjustedTotal < second.adjustedTotal ? first.id : second.id;
  const scopeDifferences = QUOTE_SERVICE_FIELDS.filter(key => first.services[key] !== second.services[key]);
  return {
    valid: true,
    quotes: normalized,
    comparison: { lowerQuoteId, difference: Math.abs(first.adjustedTotal - second.adjustedTotal), sameScope: scopeDifferences.length === 0, scopeDifferences },
  };
}
