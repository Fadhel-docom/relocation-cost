// "Email this estimate to myself": builds a mailto: link that opens the person's own email app with
// the estimate already written. Nothing is sent to this site. Email apps and browsers limit how long a
// mailto: link can be, so when the message is too long it drops the least useful parts in a fixed order
// (the cost lines, then the employer lines, then the three-part breakdown) and only as a last resort the
// share link. The core summary is never cut.
export const MAX_HREF_LENGTH = 1900;

const money = value => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

const gapWording = amount => amount > 0 ? `You pay ${money(amount)}` : amount < 0 ? `${money(-amount)} left over` : "Fully covered";

function requireNumbers(object, keys, label) {
  for (const key of keys) {
    if (!Number.isFinite(object?.[key])) throw new TypeError(`${label}.${key} must be a finite number.`);
  }
}

// route: "California to Texas". miles: number. result: calculateVerifiedBudget() output. lines: costLines() output.
// employer: employerGap() output or null. shareUrl: link that reopens the same inputs.
export function buildEstimateEmail({ route, miles, sizeLabel, typeLabel, result, lines = [], employer = null, shareUrl = "" }) {
  if (!route || !sizeLabel || !typeLabel) throw new TypeError("route, sizeLabel and typeLabel are required.");
  if (!Number.isFinite(miles)) throw new TypeError("miles must be a finite number.");
  requireNumbers(result, ["move", "other", "contingency", "total", "rangeLow", "rangeHigh", "depositReserve", "reserve", "cashNeeded"], "result");

  const isQuote = result.priceBasis === "user_quote";
  const range = isQuote ? `${money(result.total)} (entered provider quote)` : `${money(result.rangeLow)}–${money(result.rangeHigh)}`;
  if (result.publishedRange) requireNumbers(result.publishedRange, ["totalLow", "totalHigh", "n"], "result.publishedRange");
  const publishedRangeLine = result.publishedRange
    ? [`CMR booked-price range (${result.publishedRange.distanceBand}; n=${result.publishedRange.n}): ${money(result.publishedRange.totalLow)}–${money(result.publishedRange.totalHigh)}. One mover network, not the whole market.`]
    : [];
  const subject = isQuote
    ? `Moving budget: ${route}, ${money(result.total)} (provider quote)`
    : `Moving budget: ${route}, ${money(result.total)} (CMR market reference)`;
  const priceBasisLine = isQuote
    ? "Price basis: the provider quote you entered; no statistical range is inferred."
    : "Price basis: CMR booked median and middle-half range from one mover network.";

  const parts = {
    core: [
      "Relocation budget reference",
      `Route: ${route} (about ${Math.round(miles).toLocaleString("en-US")} miles)`,
      `Home size: ${sizeLabel}`,
      `Move type: ${typeLabel}`,
      "",
      `Budget reference total: ${money(result.total)}`,
      priceBasisLine,
      `Market range / quote basis: ${range}`,
      ...publishedRangeLine,
      ...(result.depositReserve > 0 ? [`Refundable deposit cash (not an expense): ${money(result.depositReserve)}`] : []),
      ...(result.reserve > 0 ? [`Living cash buffer: ${money(result.reserve)}`] : []),
      ...(result.depositReserve > 0 || result.reserve > 0 ? [`Cash to have ready: ${money(result.cashNeeded)}`] : []),
    ],
    breakdown: [`Move ${money(result.move)} + other costs ${money(result.other)} + contingency ${money(result.contingency)}`],
    employer: employer ? [`Covered by your employer: ${money(employer.covered)}`, `Employer gap: ${gapWording(employer.gap)}`] : [],
    lines: lines.length ? ["Costs you entered:", ...lines.map(line => `- ${line.label}: ${money(line.amount)}`)] : [],
    link: shareUrl ? ["Reopen or change this estimate:", shareUrl] : [],
    caveat: [isQuote
      ? "This budget uses the provider quote you entered. Confirm the route, move date, inventory, coverage and included services; the quote was not independently verified by this calculator."
      : "This reference uses CMR booked full-service estimates from one mover network, not a route-specific quote or a national-market guarantee. Keep written quotes from movers."],
  };

  const compose = include => {
    const sections = [parts.core, include.breakdown && parts.breakdown, include.employer && parts.employer, include.lines && parts.lines, include.link && parts.link, parts.caveat]
      .filter(section => section && section.length);
    const body = sections.map(section => section.join("\r\n")).join("\r\n\r\n");
    return { body, href: `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
  };

  const attempts = [
    { breakdown: true, employer: true, lines: true, link: true },
    { breakdown: true, employer: true, lines: false, link: true },
    { breakdown: true, employer: false, lines: false, link: true },
    { breakdown: false, employer: false, lines: false, link: true },
    { breakdown: false, employer: false, lines: false, link: false },
  ];
  for (const include of attempts) {
    const built = compose(include);
    if (built.href.length <= MAX_HREF_LENGTH) {
      return { subject, ...built, trimmed: include !== attempts[0], hasLink: include.link && parts.link.length > 0 };
    }
  }
  const last = compose(attempts[attempts.length - 1]);
  return { subject, ...last, trimmed: true, hasLink: false };
}
