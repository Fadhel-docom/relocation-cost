# iMoving live quote API research — 2026-12-04

## Finding

iMoving publishes an official Agent API for live full-service moving offers:

- API specification: https://www.imoving.com/api/agent/v1/openapi.json
- AI-assistant documentation: https://www.imoving.com/ai-assistants/
- Quote endpoint: `GET /api/agent/v1/quotes`
- Move-size endpoint: `GET /api/agent/v1/move-sizes`

The API documentation says no API key is required. A quote request needs origin ZIP, destination ZIP, move-size ID and move date; it returns the number of available movers, a price range, individual offers, mover ratings/review counts and booking URLs. Requests are rate-limited per client and HTTP 429 responses include a Retry-After value.

The quote is for typical inventory priced between ZIP-code centers. iMoving explicitly says the final price is determined after the customer confirms the item list and exact addresses; packing, storage and other extras are not included. Therefore it is a **from-price / live market offer**, not a guaranteed final relocation budget.

## Verified example

The official iMoving AI-assistant page links to a live example for Los Angeles, CA → Austin, TX, 3-bedroom. The response returned:

- ZIP centers: 90012 → 78701
- Move size: 3 Bedroom (26 ft. truck), 1,800 cu ft
- Move date: 2027-01-03 (the API's default 30-day horizon)
- 14 offers
- Price range: $11,277.36–$14,097.60

The API response labels the prices as binding offers for the typical inventory, but also states that final price may change after exact inventory and addresses are confirmed. This is a useful route/date/size validation example, not a universal price coefficient.

## Product fit

This is a strong candidate for a **live full-service quote engine**. It is not a DIY/U-Haul rental pricing source and does not replace the separate DIY rental quote workflow.

A future integration would require:
1. ZIP-code inputs for origin and destination (state-center distances are not sufficient).
2. A move-date input.
3. An explicit mapping from our shipment-volume bands/inventory to iMoving's official move-size IDs.
4. Clear display of the lowest/highest offer, mover name, rating/review count, booking link, quote date, ZIP-center limitation and excluded extras.
5. Rate-limit handling and no stale quote caching presented as live.

## Permission boundary — do not integrate yet

The OpenAPI file links to iMoving's general Terms and Conditions. The version reviewed here is dated 2026-11-26. The terms state that platform use is personal and that third-party use requires prior written consent; they also prohibit mass-access/scraping of platform content.

Although the Agent API is explicitly documented for AI assistants and is unauthenticated, that is not sufficient evidence that Relocation Cost may embed the API in its own public commercial calculator. **Do not call this API from the public site, proxy it, cache its offers, or redistribute the offer data until iMoving gives written permission for this website/product use.**

Permitted current use in this research: ChatGPT acting as an assistant may inspect the official examples to evaluate source quality. A future public-site integration needs written authorization and clear attribution/terms review. Until then, keep the calculator quote-first and optionally direct visitors to iMoving's own site to obtain their own quote.

## Sources

- iMoving Agent API OpenAPI: https://www.imoving.com/api/agent/v1/openapi.json
- iMoving for AI Assistants: https://www.imoving.com/ai-assistants/
- Official LA → Austin live quote example: https://www.imoving.com/api/agent/v1/quotes?from=Los%20Angeles%2CCA&to=Austin%2CTX&size=3-bedroom
- iMoving Terms and Conditions (updated 2026-11-26): https://www.imoving.com/terms-and-conditions/


## DIY / U-Haul API finding

U-Haul's own FAQ confirms that a one-way rate depends on truck size, origin, destination and move date, with a route-specific mileage/day allowance: https://www.uhaul.com/FrequentlyAskedQuestions/Truck-Rentals/?questionId=689. The search found no official U-Haul developer API. A third-party wrapper (Scavio) advertises rates read from U-Haul's public quote form, but it requires its own API key and metered credits; it is not an official U-Haul API and is not suitable for this project under the no-payment constraint. Do not scrape U-Haul or add a third-party metered dependency. For DIY, keep the actual route/date/truck-size quote as a required visitor input until U-Haul provides an authorized free API or we obtain a permitted data arrangement.
