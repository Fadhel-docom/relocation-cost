import { track } from "@vercel/analytics";
import stateData from "../../data/state-distances.json";
import roadTable from "../../data/road-distances.json";
import { distanceFor } from "../lib/distances.js";
import { calculateVerifiedBudget, costBreakdown, costLines, employerGap, HOME_SIZES, MOVE_TYPES, pickAllowed, RESERVE_WEEKS, savingsTips } from "../lib/calculator.js";
import { createFunnel } from "../lib/calculator-analytics.js";
import { buildEstimateEmail } from "../lib/estimate-email.js";
import { buildEmployerRequest } from "../lib/employer-coverage.js";

const form = document.querySelector("#calculator");
const ids = ["fromState","toState","distance","size","type","moveQuote","travel","housing","setup","depositReserve","extras","fuel","insurance","packing","equipment","utilities","storage","tips","specialty","access","employerCash","employerDirect","reserveWeeks","weeklyLiving"];
const defaults = { fromState: "CA", toState: "TX", distance: "", size: "1", type: "0.65", moveQuote: "0", travel: "0", housing: "0", setup: "0", depositReserve: "0", extras: "0", fuel: "0", insurance: "0", packing: "0", equipment: "0", utilities: "0", storage: "0", tips: "0", specialty: "0", access: "0", employerCash: "0", employerDirect: "0", reserveWeeks: "0", weeklyLiving: "0" };
const fields = Object.fromEntries(ids.map(id => [id, document.querySelector("#" + id)]));
const legacyDepositNotice = document.querySelector("#legacyDepositNotice");
const dismissLegacyDepositNotice = document.querySelector("#dismissLegacyDepositNotice");
const optionalDetails = [
  { id: "other-costs-details", inputIds: ["travel", "housing", "setup", "depositReserve", "extras"] },
  { id: "itemized-costs-details", inputIds: ["fuel", "insurance", "packing", "equipment", "utilities", "storage", "tips", "specialty", "access"] },
  { id: "employer-package-details", inputIds: ["employerCash", "employerDirect"] },
  { id: "cash-buffer-details", inputIds: ["reserveWeeks", "weeklyLiving"] }
];

const revealOptionalDetails = () => {
  optionalDetails.forEach(({ id, inputIds }) => {
    const section = document.querySelector("#" + id);
    if (!section) return;
    const hasSavedOrSharedValue = inputIds.some(inputId => {
      const value = String(fields[inputId]?.value ?? "");
      return value !== "" && value !== "0";
    });
    if (hasSavedOrSharedValue) section.open = true;
  });
  // The homepage links directly to this section; open it for that deep link.
  if (location.hash === "#employer-package") {
    const employerSection = document.querySelector("#employer-package-details");
    if (employerSection) employerSection.open = true;
  }
};

const closeOptionalDetails = () => {
  optionalDetails.forEach(({ id }) => {
    const section = document.querySelector("#" + id);
    if (section) section.open = false;
  });
};
const result = document.querySelector("#result");
const moveResult = document.querySelector("#moveResult");
const otherResult = document.querySelector("#otherResult");
const contingencyResult = document.querySelector("#contingencyResult");
const range = document.querySelector("#range");
const publishedRangeBox = document.querySelector("#publishedRangeBox");
const publishedRange = document.querySelector("#publishedRange");
const publishedRangeNote = document.querySelector("#publishedRangeNote");
const mobileTotal = document.querySelector("#mobileTotal");
const mobileRange = document.querySelector("#mobileRange");
const breakdownBar = document.querySelector("#breakdownBar");
const breakdownList = document.querySelector("#breakdownList");
const tipsList = document.querySelector("#tipsList");
const printButton = document.querySelector("#print");
const emailButton = document.querySelector("#email");
const printCosts = document.querySelector("#printCosts");
const printEl = id => document.querySelector("#" + id);
const cashBox = document.querySelector("#cashBox");
const reserveResult = document.querySelector("#reserveResult");
const depositReserveResult = document.querySelector("#depositReserveResult");
const depositReserveRow = document.querySelector("#depositReserveRow");
const livingReserveRow = document.querySelector("#livingReserveRow");
const cashNeededResult = document.querySelector("#cashNeededResult");
const employerBox = document.querySelector("#employerBox");
const employerCovered = document.querySelector("#employerCovered");
const employerGapValue = document.querySelector("#employerGapValue");
const employerGapLabel = document.querySelector("#employerGapLabel");
const employerGapRange = document.querySelector("#employerGapRange");
const employerBufferRow = document.querySelector("#employerBufferRow");
const employerBufferLabel = document.querySelector("#employerBufferLabel");
const employerBufferGap = document.querySelector("#employerBufferGap");
const marketBenchmark = document.querySelector("#marketBenchmark");
const floorNote = document.querySelector("#floorNote");
const priceStatus = document.querySelector("#priceStatus");
const rangeNote = document.querySelector("#rangeNote");
const inputError = document.querySelector("#inputError");
const share = document.querySelector("#share");
const reset = document.querySelector("#reset");
const shareStatus = document.querySelector("#shareStatus");
const stateDistanceNote = document.querySelector("#stateHelp");
const nextSteps = document.querySelector("#nextSteps");
const routeGuideItem = document.querySelector("#routeGuideItem");
const routeGuideLink = document.querySelector("#routeGuideLink");
const compareCards = [...document.querySelectorAll("[data-compare-type]")];
const sizeCompareCards = [...document.querySelectorAll("[data-compare-size]")];

const money = n => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
}).format(n);

const limits = {
  distance: { min: 1, max: 30000 },
  moveQuote: { min: 0, max: 1000000 },
  travel: { min: 0, max: 1000000 },
  housing: { min: 0, max: 1000000 },
  setup: { min: 0, max: 1000000 },
  depositReserve: { min: 0, max: 1000000 },
  extras: { min: 0, max: 1000000 },
  fuel: { min: 0, max: 1000000 },
  insurance: { min: 0, max: 1000000 },
  packing: { min: 0, max: 1000000 },
  equipment: { min: 0, max: 1000000 },
  utilities: { min: 0, max: 1000000 },
  storage: { min: 0, max: 1000000 },
  tips: { min: 0, max: 1000000 },
  specialty: { min: 0, max: 1000000 },
  access: { min: 0, max: 1000000 },
  employerCash: { min: 0, max: 1000000 },
  employerDirect: { min: 0, max: 1000000 },
  weeklyLiving: { min: 0, max: 100000 }
};

const stateCodes = Object.keys(stateData.states).sort((a, b) =>
  stateData.states[a].name.localeCompare(stateData.states[b].name)
);

stateCodes.forEach(code => {
  fields.fromState.append(new Option(`${stateData.states[code].name} (${code})`, code));
  fields.toState.append(new Option(`${stateData.states[code].name} (${code})`, code));
});

fields.fromState.value = defaults.fromState;
fields.toState.value = defaults.toState;
ids.forEach(id => { if (id !== "distance") fields[id].value = defaults[id]; });

const stateDistance = (fromCode, toCode) => {
  const from = stateData.states[fromCode];
  const to = stateData.states[toCode];
  if (!from || !to || fromCode === toCode) return null;
  return distanceFor(roadTable, "state", fromCode, toCode, from, to);
};

const fillStateDistance = () => {
  const found = stateDistance(fields.fromState.value, fields.toState.value);

  if (found !== null) {
    fields.distance.value = found.miles;
    const miles = found.miles.toLocaleString("en-US");
    stateDistanceNote.textContent = found.basis === "road"
      ? `Auto-filled ${miles} miles: an approximate driving distance between a central point in each of the two states, not between your addresses. If you know your actual driving miles, type them in to replace it. Road data: © openrouteservice by HeiGIT | Data from OpenStreetMap.`
      : `Auto-filled ${miles} miles: an approximate straight line between the centers of the two states (no road route was found for this pair), not road mileage. If you know your actual driving miles, type them in to replace it.`;
  } else {
    stateDistanceNote.textContent =
      "Same-state move selected. Enter your driving distance in miles.";
  }
};

const applyStateDistance = () => {
  fillStateDistance();
  calculate();
};

const validateInputs = () => {
  for (const id of Object.keys(limits)) {
    const value = Number(fields[id]?.value);
    const { min, max } = limits[id];

    if (!Number.isFinite(value) || value < min || value > max) {
      inputError.textContent = id === "distance"
        ? "Enter a distance from 1 to 30,000 miles."
        : id === "weeklyLiving"
          ? "Enter weekly living costs from $0 to $100,000."
          : "Enter an amount from $0 to $1,000,000 for each additional cost.";
      fields[id]?.setAttribute("aria-invalid", "true");
      return false;
    }

    fields[id]?.removeAttribute("aria-invalid");
  }

  if (!HOME_SIZES.includes(Number(fields.size.value)) || !MOVE_TYPES.includes(Number(fields.type.value))) {
    inputError.textContent = "Choose a home size and a move type from the lists.";
    return false;
  }

  if (!RESERVE_WEEKS.includes(Number(fields.reserveWeeks.value))) {
    inputError.textContent = "Choose the weeks of living costs to cover from the list.";
    return false;
  }

  inputError.textContent = "";
  return true;
};

const routeSlugs = (() => {
  try { return new Set(JSON.parse(nextSteps?.dataset.routeSlugs || "[]")); } catch { return new Set(); }
})();

// Show a link to the matching route guide only when that guide page exists.
const updateRouteGuide = () => {
  if (!routeGuideItem || !routeGuideLink) return;
  const slug = `${fields.fromState.value}-to-${fields.toState.value}`.toLowerCase();
  if (routeSlugs.has(slug)) {
    const from = stateData.states[fields.fromState.value]?.name;
    const to = stateData.states[fields.toState.value]?.name;
    routeGuideLink.href = `/moving-cost/${slug}/`;
    routeGuideLink.textContent = `${from} to ${to} route guide`;
    routeGuideItem.hidden = false;
  } else {
    routeGuideItem.hidden = true;
  }
};

const num = id => Number(fields[id]?.value) || 0;

// All calculator inputs, optionally with some replaced (used by the comparison cards).
const inputs = (overrides = {}) => ({
  distance: num("distance"),
  size: num("size"),
  type: num("type"),
  moveQuote: num("moveQuote"),
  travel: num("travel"),
  housing: num("housing"),
  setup: num("setup"),
  depositReserve: num("depositReserve"),
  extras: num("extras"),
  fuel: num("fuel"),
  insurance: num("insurance"),
  packing: num("packing"),
  equipment: num("equipment"),
  utilities: num("utilities"),
  storage: num("storage"),
  tips: num("tips"),
  specialty: num("specialty"),
  access: num("access"),
  employerCash: num("employerCash"),
  employerDirect: num("employerDirect"),
  reserveWeeks: num("reserveWeeks"),
  weeklyLiving: num("weeklyLiving"),
  ...overrides
});

// Decorative segment colors. The legend text carries the information, so the
// bar never depends on color alone.
const BREAKDOWN_COLORS = {
  move: "var(--chart-move)",
  travel: "var(--chart-travel)",
  housing: "var(--chart-housing)",
  setup: "var(--chart-setup)",
  extras: "var(--chart-extras)",
  contingency: "var(--chart-contingency)"
};

const renderBreakdown = (inputData, resultData) => {
  if (!breakdownBar || !breakdownList || !tipsList) return;
  const parts = costBreakdown(inputData, resultData);

  breakdownBar.replaceChildren();
  breakdownList.replaceChildren();
  tipsList.replaceChildren();

  parts.forEach(part => {
    const segment = document.createElement("div");
    segment.style.width = part.percent + "%";
    segment.style.backgroundColor = BREAKDOWN_COLORS[part.key];
    breakdownBar.append(segment);

    const item = document.createElement("li");
    item.className = "flex items-center justify-between gap-3";
    const label = document.createElement("span");
    label.className = "flex items-center gap-2 text-slate-700";
    const swatch = document.createElement("span");
    swatch.className = "inline-block h-3 w-3 shrink-0 rounded-sm";
    swatch.style.backgroundColor = BREAKDOWN_COLORS[part.key];
    swatch.setAttribute("aria-hidden", "true");
    label.append(swatch, part.label);
    const value = document.createElement("strong");
    value.className = "whitespace-nowrap text-slate-900";
    value.textContent = `${money(part.amount)} · ${part.percent}%`;
    item.append(label, value);
    breakdownList.append(item);
  });

  breakdownBar.setAttribute(
    "aria-label",
    "Cost breakdown: " + parts.map(part => `${part.label} ${part.percent}%`).join(", ")
  );

  savingsTips(inputData, resultData).forEach(text => {
    const tip = document.createElement("li");
    tip.textContent = text;
    tipsList.append(tip);
  });
};

// Fills the printable summary (visible only when printing).
const renderPrint = (inputData, resultData) => {
  if (!printCosts) return;
  const from = stateData.states[fields.fromState.value]?.name ?? fields.fromState.value;
  const to = stateData.states[fields.toState.value]?.name ?? fields.toState.value;
  const text = (id, value) => { const el = printEl(id); if (el) el.textContent = value; };

  text("printDate", new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }));
  text("printRoute", fields.fromState.value === fields.toState.value ? `Within ${from}` : `${from} to ${to}`);
  text("printDistance", `${inputData.distance.toLocaleString("en-US")} miles`);
  text("printSize", fields.size.selectedOptions[0]?.textContent ?? "");
  text("printType", fields.type.selectedOptions[0]?.textContent ?? "");
  text("printDepositReserve", money(resultData.depositReserve));
  const depositRow = printEl("printDepositReserveRow");
  if (depositRow) depositRow.hidden = resultData.depositReserve <= 0;
  text("printMove", money(resultData.move));
  text("printOther", money(resultData.other));
  text("printContingency", money(resultData.contingency));
  text("printTotal", money(resultData.total));
  text("printRange", money(resultData.rangeLow) + "–" + money(resultData.rangeHigh));
  const publishedRow = printEl("printPublishedRangeRow");
  if (publishedRow) publishedRow.hidden = !resultData.publishedRange;
  if (resultData.publishedRange) text("printPublishedRange", money(resultData.publishedRange.totalLow) + "–" + money(resultData.publishedRange.totalHigh));

  printCosts.replaceChildren();
  const lines = costLines(inputData);
  if (lines.length === 0) {
    const none = document.createElement("li");
    none.className = "text-slate-700";
    none.textContent = "No additional costs entered. The estimate covers the move and the contingency only.";
    printCosts.append(none);
  }
  lines.forEach(line => {
    const item = document.createElement("li");
    item.className = "flex justify-between";
    const label = document.createElement("span");
    label.className = "text-slate-700";
    label.textContent = line.label;
    const value = document.createElement("strong");
    value.textContent = money(line.amount);
    item.append(label, value);
    printCosts.append(item);
  });

  const hasDepositReserve = resultData.depositReserve > 0;
  const hasLivingReserve = resultData.reserve > 0;
  const reserveRow = printEl("printReserveRow");
  const cashRow = printEl("printCashRow");
  if (reserveRow) reserveRow.hidden = !hasLivingReserve;
  if (cashRow) cashRow.hidden = !(hasDepositReserve || hasLivingReserve);
  text("printReserve", money(resultData.reserve));
  text("printCash", money(resultData.cashNeeded));
};

// "You pay $X" / "Left over $X" wording for a gap amount (positive = you pay).
const gapText = amount => amount > 0 ? `You pay ${money(amount)}` : amount < 0 ? `${money(-amount)} left over` : "Fully covered";

const renderEmployer = (inputData, resultData) => {
  const gap = employerGap(inputData, resultData);
  if (employerBox) employerBox.hidden = !gap;
  const printRow = printEl("printEmployerRow");
  const printGapRow = printEl("printEmployerGapRow");
  if (printRow) printRow.hidden = !gap;
  if (printGapRow) printGapRow.hidden = !gap;
  if (!gap) return;
  const set = (el, value) => { if (el) el.textContent = value; };
  set(employerCovered, money(gap.covered));
  set(employerGapLabel, gap.status === "short" ? "Gap you would pay" : gap.status === "surplus" ? "Covered with a surplus" : "Fully covered");
  set(employerGapValue, money(Math.abs(gap.gap)));
  set(employerGapRange, `Across the indicative range: ${gapText(gap.gapLow)} to ${gapText(gap.gapHigh)}`);
  if (employerBufferRow) employerBufferRow.hidden = gap.gapWithBuffer === null;
  if (employerBufferLabel) employerBufferLabel.textContent = inputData.depositReserve > 0 && resultData.reserve > 0
    ? "Including refundable deposits and living cash buffer:"
    : inputData.depositReserve > 0 ? "Including refundable deposit cash:" : "Including living cash buffer:";
  if (gap.gapWithBuffer !== null) set(employerBufferGap, gapText(gap.gapWithBuffer));
  set(printEl("printEmployer"), money(gap.covered));
  set(printEl("printEmployerGap"), gapText(gap.gap));
};

// When an input is invalid, show dashes instead of leaving the last valid
// estimate on screen next to the error message.
const clearResults = () => {
  const dash = "—";
  [result, moveResult, otherResult, contingencyResult, range, publishedRange, mobileTotal, mobileRange, marketBenchmark, depositReserveResult, reserveResult, cashNeededResult]
    .forEach(el => { if (el) el.textContent = dash; });
  if (floorNote) floorNote.hidden = true;
  if (priceStatus) priceStatus.textContent = "Fix the inputs above to see the price evidence.";
  if (rangeNote) rangeNote.textContent = "No statistical band is invented. A source-backed market range or an entered provider quote is required.";
  if (publishedRangeBox) publishedRangeBox.hidden = true;
  if (cashBox) cashBox.hidden = true;
  if (depositReserveRow) depositReserveRow.hidden = true;
  if (livingReserveRow) livingReserveRow.hidden = true;
  if (employerBox) employerBox.hidden = true;
  if (breakdownBar) {
    breakdownBar.replaceChildren();
    breakdownBar.setAttribute("aria-label", "Cost breakdown is not available until the inputs are fixed");
  }
  if (breakdownList) {
    breakdownList.replaceChildren();
    const message = document.createElement("li");
    message.className = "text-slate-500";
    message.textContent = "Fix the input above to see the breakdown.";
    breakdownList.append(message);
  }
  if (tipsList) tipsList.replaceChildren();
  // The browser's own print menu bypasses the print button, so the printable
  // summary must not keep the last valid figures either.
  ["printRoute", "printDistance", "printSize", "printType", "printDepositReserve", "printMove", "printOther", "printContingency", "printTotal", "printRange"]
    .forEach(id => { const el = printEl(id); if (el) el.textContent = dash; });
  ["printPublishedRangeRow", "printEmployerRow", "printEmployerGapRow", "printDepositReserveRow", "printReserveRow", "printCashRow"]
    .forEach(id => { const el = printEl(id); if (el) el.hidden = true; });
  if (printCosts) {
    const message = document.createElement("li");
    message.textContent = "Fix the input on the calculator before printing.";
    printCosts.replaceChildren(message);
  }
  [...compareCards, ...sizeCompareCards].forEach(card => {
    card.querySelector("[data-compare-total]").textContent = dash;
    card.querySelector("[data-compare-range]").textContent = "Fix the input above to compare";
    card.dataset.selected = "false";
  });
};

const calculate = () => {
  updateRouteGuide();
  if (!validateInputs()) {
    clearResults();
    return null;
  }

  const currentInputs = inputs();
  const resultData = calculateVerifiedBudget(currentInputs);
  if (!resultData.available) {
    clearResults();
    result.textContent = "Quote needed";
    if (mobileTotal) mobileTotal.textContent = "Quote needed";
    if (mobileRange) mobileRange.textContent = "No verified price";
    if (priceStatus) priceStatus.textContent = resultData.reason;
    if (range) range.textContent = "No verified price available";
    if (rangeNote) rangeNote.textContent = "Enter a written quote for this route, date and service before a total can be calculated. The old mileage-only model is not shown as a price.";
    if (marketBenchmark) marketBenchmark.textContent = money(resultData.marketBenchmark ?? 0);
    compareCards.forEach(card => {
      const typeValue = Number(card.dataset.compareType);
      const alt = calculateVerifiedBudget(inputs({ type: typeValue, moveQuote: typeValue === num("type") ? num("moveQuote") : 0 }));
      card.querySelector("[data-compare-total]").textContent = alt.available ? money(alt.total) : "Quote needed";
      card.querySelector("[data-compare-range]").textContent = !alt.available
        ? "Enter a quote for this service type"
        : alt.priceBasis === "user_quote" ? "Uses entered quote" : "CMR booked range: " + money(alt.rangeLow) + "–" + money(alt.rangeHigh);
      const published = card.querySelector("[data-compare-published-range]");
      if (published) {
        published.hidden = !alt.available || !alt.publishedRange;
        published.textContent = alt.publishedRange ? `CMR booked range: ${money(alt.publishedRange.totalLow)}–${money(alt.publishedRange.totalHigh)}` : "";
      }
      card.dataset.selected = String(typeValue === num("type"));
    });
    sizeCompareCards.forEach(card => {
      const sizeValue = Number(card.dataset.compareSize);
      const alt = calculateVerifiedBudget(inputs({ size: sizeValue, moveQuote: sizeValue === num("size") ? num("moveQuote") : 0 }));
      card.querySelector("[data-compare-total]").textContent = alt.available ? money(alt.total) : "Quote needed";
      card.querySelector("[data-compare-range]").textContent = !alt.available
        ? "A separate quote is needed for this size"
        : alt.priceBasis === "user_quote" ? "Uses entered quote" : "CMR booked range: " + money(alt.rangeLow) + "–" + money(alt.rangeHigh);
      const published = card.querySelector("[data-compare-published-range]");
      if (published) {
        published.hidden = !alt.available || !alt.publishedRange;
        published.textContent = alt.publishedRange ? `CMR booked range: ${money(alt.publishedRange.totalLow)}–${money(alt.publishedRange.totalHigh)}` : "";
      }
      card.dataset.selected = String(sizeValue === num("size"));
    });
    return null;
  }

  result.textContent = money(resultData.total);
  moveResult.textContent = money(resultData.move);
  otherResult.textContent = money(resultData.other);
  contingencyResult.textContent = money(resultData.contingency);
  range.textContent = resultData.priceBasis === "user_quote"
    ? money(resultData.total) + " (entered quote)"
    : money(resultData.rangeLow) + "–" + money(resultData.rangeHigh);
  if (priceStatus) priceStatus.textContent = resultData.priceBasis === "user_quote"
    ? "Uses the provider quote you entered, plus the other costs and 10% contingency. Confirm the quote’s inventory, dates, coverage and included services."
    : "Uses CMR’s published median of booked full-service estimates for this distance and shipment-size group. This is one mover network, not a route-specific quote or a national guarantee.";
  if (rangeNote) rangeNote.textContent = resultData.priceBasis === "user_quote"
    ? "The entered quote is shown as supplied; no uncertainty band is invented."
    : "The range is CMR’s published 25th–75th percentile of booked estimates for one network, plus the costs you entered and the 10% contingency. It is not a confidence interval.";
  if (mobileTotal) mobileTotal.textContent = money(resultData.total);
  if (mobileRange) mobileRange.textContent = resultData.priceBasis === "user_quote"
    ? money(resultData.total) + " · entered quote"
    : money(resultData.rangeLow) + "–" + money(resultData.rangeHigh);
  marketBenchmark.textContent = money(resultData.marketBenchmark);
  if (publishedRangeBox) {
    publishedRangeBox.hidden = !resultData.publishedRange;
    if (resultData.publishedRange) {
      const sourceRange = resultData.publishedRange;
      publishedRange.textContent = money(sourceRange.totalLow) + "–" + money(sourceRange.totalHigh);
      const sample = sourceRange.sample_note ? ` ${sourceRange.sample_note}` : "";
      const period = sourceRange.sample_period ? ` Cell period: ${sourceRange.sample_period}.` : "";
      publishedRangeNote.textContent = `CMR middle half (25th–75th percentile) of booked full-service estimates for ${sourceRange.distanceBand}; ${sourceRange.n} bookings in this size/distance cell.${sample}${period} One mover network, not the whole market. Includes the costs you entered and the 10% contingency.`;
    }
  }
  if (floorNote) floorNote.hidden = true;
  if (cashBox) {
    cashBox.hidden = resultData.reserve <= 0 && resultData.depositReserve <= 0;
    depositReserveResult.textContent = money(resultData.depositReserve);
    reserveResult.textContent = money(resultData.reserve);
    if (depositReserveRow) depositReserveRow.hidden = resultData.depositReserve <= 0;
    if (livingReserveRow) livingReserveRow.hidden = resultData.reserve <= 0;
    cashNeededResult.textContent = money(resultData.cashNeeded);
  }

  renderBreakdown(currentInputs, resultData);
  renderPrint(currentInputs, resultData);
  renderEmployer(currentInputs, resultData);

  compareCards.forEach(card => {
    const typeValue = Number(card.dataset.compareType);
    const altInput = inputs({ type: typeValue, moveQuote: typeValue === num("type") ? num("moveQuote") : 0 });
    const alt = calculateVerifiedBudget(altInput);
    card.querySelector("[data-compare-total]").textContent = alt.available ? money(alt.total) : "Quote needed";
    card.querySelector("[data-compare-range]").textContent = !alt.available
      ? "Enter a quote for this service type"
      : alt.priceBasis === "user_quote" ? "Uses entered quote" : "CMR booked range: " + money(alt.rangeLow) + "–" + money(alt.rangeHigh);
    const typePublished = card.querySelector("[data-compare-published-range]");
    if (typePublished) {
      typePublished.hidden = !alt.available || !alt.publishedRange;
      typePublished.textContent = alt.publishedRange ? `CMR booked range: ${money(alt.publishedRange.totalLow)}–${money(alt.publishedRange.totalHigh)}` : "";
    }
    card.dataset.selected = String(typeValue === num("type"));
  });

  sizeCompareCards.forEach(card => {
    const sizeValue = Number(card.dataset.compareSize);
    const altInput = inputs({ size: sizeValue, moveQuote: sizeValue === num("size") ? num("moveQuote") : 0 });
    const alt = calculateVerifiedBudget(altInput);
    card.querySelector("[data-compare-total]").textContent = alt.available ? money(alt.total) : "Quote needed";
    card.querySelector("[data-compare-range]").textContent = !alt.available
      ? "A separate quote is needed for this size"
      : alt.priceBasis === "user_quote" ? "Uses entered quote" : "CMR booked range: " + money(alt.rangeLow) + "–" + money(alt.rangeHigh);
    const sizePublished = card.querySelector("[data-compare-published-range]");
    if (sizePublished) {
      sizePublished.hidden = !alt.available || !alt.publishedRange;
      sizePublished.textContent = alt.publishedRange ? `CMR booked range: ${money(alt.publishedRange.totalLow)}–${money(alt.publishedRange.totalHigh)}` : "";
    }
    card.dataset.selected = String(sizeValue === num("size"));
  });

  try {
    localStorage.setItem(
      "relocation-cost-inputs",
      JSON.stringify(Object.fromEntries(ids.map(id => [id, fields[id].value])))
    );
  } catch {}

  funnel.estimate(true);

  return resultData.total;
};

const loadQuery = () => {
  const params = new URLSearchParams(location.search);
  ids.forEach(id => {
    if (params.has(id)) fields[id].value = params.get(id);
  });
  // Only deposit-related query parameters override a legacy warning restored
  // from localStorage. Unrelated route/size parameters must not hide it.
  if (legacyDepositNotice && (params.has("setup") || params.has("depositReserve"))) {
    const legacySetup = params.has("setup") && !params.has("depositReserve") && Number(params.get("setup")) > 0;
    legacyDepositNotice.hidden = !legacySetup;
  }
};

const loadSaved = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("relocation-cost-inputs") || "null");
    if (saved) {
      ids.forEach(id => {
        if (saved[id] !== undefined) fields[id].value = saved[id];
      });
      if (legacyDepositNotice && saved.depositReserve === undefined && Number(saved.setup) > 0) {
        legacyDepositNotice.hidden = false;
      }
    }
  } catch {}
};

// Share links and saved inputs can be edited by hand. Any value that is not one
// of the offered options falls back to the default instead of leaving a select
// blank (which would silently read as 0 and give a wrong estimate).
const sanitizeSelects = () => {
  if (!stateCodes.includes(fields.fromState.value)) fields.fromState.value = defaults.fromState;
  if (!stateCodes.includes(fields.toState.value)) fields.toState.value = defaults.toState;
  fields.size.value = String(pickAllowed(fields.size.value, HOME_SIZES, Number(defaults.size)));
  fields.type.value = String(pickAllowed(fields.type.value, MOVE_TYPES, Number(defaults.type)));
  fields.reserveWeeks.value = String(pickAllowed(fields.reserveWeeks.value, RESERVE_WEEKS, Number(defaults.reserveWeeks)));
};

const resetCalculator = () => {
  ids.forEach(id => {
    fields[id].value = defaults[id];
    fields[id].removeAttribute("aria-invalid");
  });

  try { localStorage.removeItem("relocation-cost-inputs"); } catch {}
  closeOptionalDetails();
  if (legacyDepositNotice) legacyDepositNotice.hidden = true;
  shareStatus.textContent = "";
  // The coverage checklist and the draft are not in `ids`; clear them here.
  document.querySelectorAll("[data-employer-coverage]").forEach(field => { field.value = "not-sure"; });
  const draft = document.querySelector("#employerRequestText");
  if (draft) draft.value = "";
  const draftStatus = document.querySelector("#employerRequestStatus");
  if (draftStatus) draftStatus.textContent = "";
  // Reset the funnel before rendering defaults, so the default estimate is not
  // misattributed to the previous user attempt.
  funnel.reset();
  applyStateDistance();
};

// Start state: saved or shared values win; otherwise the distance is computed
// from the selected states so the field and the helper text always agree.
loadSaved();
loadQuery();
sanitizeSelects();
revealOptionalDetails();
if (fields.distance.value === "") {
  fillStateDistance();
} else if (stateDistance(fields.fromState.value, fields.toState.value)?.miles === Number(fields.distance.value)) {
  fillStateDistance();
} else {
  stateDistanceNote.textContent =
    "Distance restored from your saved or shared inputs. Change a state to refill it with the approximate driving distance between state center points (not between your addresses).";
}

const funnel = createFunnel(track, () => ({ from: fields.fromState.value, to: fields.toState.value }));

form?.addEventListener("submit", event => {
  event.preventDefault();
  calculate();
});

// Capture phase so the interaction is recorded before the field handlers run
// calculate(), which lets the first valid estimate count as a funnel step.
const isEmployerDraftInteraction = event =>
  event.target?.closest?.("[data-employer-coverage], #employerRequestText");

form?.addEventListener("input", event => {
  if (!isEmployerDraftInteraction(event)) funnel.interaction();
}, true);
form?.addEventListener("change", event => {
  if (!isEmployerDraftInteraction(event)) funnel.interaction();
}, true);

fields.fromState?.addEventListener("change", applyStateDistance);
fields.toState?.addEventListener("change", applyStateDistance);

["distance","size","type","moveQuote","travel","housing","setup","depositReserve","extras","fuel","insurance","packing","equipment","utilities","storage","tips","specialty","access","employerCash","employerDirect","reserveWeeks","weeklyLiving"].forEach(id =>
  fields[id]?.addEventListener("input", calculate)
);

routeGuideLink?.addEventListener("click", () => track("route_guide_clicked"));

reset?.addEventListener("click", resetCalculator);

dismissLegacyDepositNotice?.addEventListener("click", () => {
  if (legacyDepositNotice) legacyDepositNotice.hidden = true;
  // The focused button just disappeared: hand focus to the field the visitor was asked to review.
  fields.setup?.focus();
  // Persist the reviewed schema so this legacy warning does not return on the
  // next visit. The visitor remains responsible for splitting any old amount.
  try {
    localStorage.setItem(
      "relocation-cost-inputs",
      JSON.stringify(Object.fromEntries(ids.map(id => [id, fields[id].value])))
    );
  } catch {}
});

const employerCoverageFields = [...document.querySelectorAll("[data-employer-coverage]")];
const employerRequestText = document.querySelector("#employerRequestText");
const employerRequestStatus = document.querySelector("#employerRequestStatus");
const generateEmployerRequest = document.querySelector("#generateEmployerRequest");
const copyEmployerRequest = document.querySelector("#copyEmployerRequest");

generateEmployerRequest?.addEventListener("click", () => {
  const statuses = Object.fromEntries(employerCoverageFields.map(field => [field.dataset.employerCoverage, field.value]));
  const from = stateData.states[fields.fromState.value]?.name ?? fields.fromState.value;
  const to = stateData.states[fields.toState.value]?.name ?? fields.toState.value;
  const route = fields.fromState.value === fields.toState.value ? `within ${from}` : `${from} to ${to}`;
  if (employerRequestText) employerRequestText.value = buildEmployerRequest(statuses, route);
  if (employerRequestStatus) employerRequestStatus.textContent = "Draft generated. Review and edit it before copying.";
});

copyEmployerRequest?.addEventListener("click", async () => {
  const message = employerRequestText?.value ?? "";
  if (!message.trim()) {
    if (employerRequestStatus) employerRequestStatus.textContent = "Generate the message first.";
    return;
  }
  try {
    await navigator.clipboard.writeText(message);
    if (employerRequestStatus) employerRequestStatus.textContent = "Message copied. Review it before sending.";
  } catch {
    employerRequestText?.focus();
    employerRequestText?.select();
    if (employerRequestStatus) employerRequestStatus.textContent = "Clipboard access is unavailable. The message is selected so you can copy it manually.";
  }
});

const shareUrl = () => {
  const params = new URLSearchParams();
  ids.forEach(id => params.set(id, fields[id].value));
  return location.origin + location.pathname + "?" + params.toString();
};

printButton?.addEventListener("click", () => {
  const total = calculate();

  if (total === null) {
    shareStatus.textContent = "Fix the input above before printing.";
    return;
  }

  shareStatus.textContent = "";
  track("print_clicked");
  window.print();
});

// Opens the person's own email app with the estimate written in. Nothing is sent to this site.
emailButton?.addEventListener("click", () => {
  const total = calculate();

  if (total === null) {
    shareStatus.textContent = "Fix the input above before emailing.";
    return;
  }

  const currentInputs = inputs();
  const resultData = calculateVerifiedBudget(currentInputs);
  const from = stateData.states[fields.fromState.value]?.name ?? fields.fromState.value;
  const to = stateData.states[fields.toState.value]?.name ?? fields.toState.value;
  const email = buildEstimateEmail({
    route: fields.fromState.value === fields.toState.value ? `Within ${from}` : `${from} to ${to}`,
    miles: currentInputs.distance,
    sizeLabel: fields.size.selectedOptions[0]?.textContent ?? "",
    typeLabel: fields.type.selectedOptions[0]?.textContent ?? "",
    result: resultData,
    lines: costLines(currentInputs),
    employer: employerGap(currentInputs, resultData),
    shareUrl: shareUrl()
  });

  track("email_clicked");
  shareStatus.textContent = email.hasLink
    ? "Opening your email app with the estimate. The estimate itself is not sent to this site. If nothing opens, use Share this estimate instead."
    : "Opening your email app with the estimate. It was too long to include the share link, so use Share this estimate to copy it.";
  window.location.href = email.href;
});

share?.addEventListener("click", async () => {
  const total = calculate();

  if (total === null) {
    shareStatus.textContent = "Fix the input above before sharing.";
    return;
  }

  const url = shareUrl();

  track("share_clicked");

  try {
    await navigator.clipboard.writeText(url);
    shareStatus.textContent = "Share link copied to your clipboard.";
    funnel.share("clipboard");
  } catch {
    shareStatus.textContent = url;
    funnel.share("fallback");
  }
});

calculate();
