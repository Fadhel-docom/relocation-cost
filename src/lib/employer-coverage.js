export const EMPLOYER_COVERAGE_CATEGORIES = Object.freeze([
  { key: "move", label: "Moving / transport estimate" },
  { key: "travel", label: "Travel to the new location" },
  { key: "housing", label: "Temporary housing" },
  { key: "setup", label: "Nonrefundable setup fees" },
  { key: "depositReserve", label: "Refundable deposit cash" },
  { key: "extras", label: "Packing and other extras" },
  { key: "fuel", label: "Fuel" },
  { key: "insurance", label: "Moving insurance / protection" },
  { key: "packing", label: "Packing materials" },
  { key: "equipment", label: "Equipment rental" },
  { key: "utilities", label: "Utility connection fees" },
  { key: "storage", label: "Storage" },
  { key: "tips", label: "Crew tips" },
  { key: "specialty", label: "Specialty items" },
  { key: "access", label: "Access fees (stairs, long carry, elevator)" },
]);

const VALID_STATUSES = new Set(["covered", "not-covered", "not-sure"]);

/**
 * Build a reviewable employer message from category selections.
 * This deliberately includes no amounts and does not affect calculator totals.
 */
export function buildEmployerRequest(statuses, route = "") {
  const notCovered = [];
  const notSure = [];

  for (const category of EMPLOYER_COVERAGE_CATEGORIES) {
    const candidate = statuses?.[category.key];
    const status = VALID_STATUSES.has(candidate) ? candidate : "not-sure";
    if (status === "not-covered") notCovered.push(category.label);
    if (status === "not-sure") notSure.push(category.label);
  }

  const opening = route
    ? `Hello, I'm reviewing the relocation support for my move from ${route}.`
    : "Hello, I'm reviewing the relocation support for my move.";

  const lines = [opening, "", "Could you please confirm the following coverage?"];

  if (notCovered.length) {
    lines.push("", "Marked as not covered:");
    notCovered.forEach(label => lines.push(`- ${label}`));
  }

  if (notSure.length) {
    lines.push("", "Coverage I still need clarified:");
    notSure.forEach(label => lines.push(`- ${label}`));
  }

  if (!notCovered.length && !notSure.length) {
    lines.push("", "My current selections mark all listed categories as covered. Please confirm that each is included and explain any limits or exclusions.");
  }

  lines.push(
    "",
    "For each item, could you confirm any amount or coverage limit, whether payment is made directly to the provider or reimbursed to me, the payment timing, required receipts or deadlines, and whether any repayment conditions apply?",
    "",
    "Please share the confirmed terms in writing. Thank you."
  );

  return lines.join("\n");
}
