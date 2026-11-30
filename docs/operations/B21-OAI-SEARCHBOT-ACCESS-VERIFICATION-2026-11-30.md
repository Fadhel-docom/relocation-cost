# B21 — OAI-SearchBot public-access verification (2026-11-30)

## Purpose
Verify the production site's crawl eligibility for ChatGPT Search beyond the robots.txt source review. This is an access-path test, not proof that OpenAI has crawled or indexed the site.

## Production identity
- Project: `relocation-cost` (Vercel project ID `prj_LpBpCk3jmvFpBvYrR2XePZux9Tu7`).
- Production alias: https://relocation-cost-psi.vercel.app/
- Current production deployment checked: READY, commit `1fde74fb45bb9b78b7ae47d8238a8d0705211ccb` (PR #309 merge).
- The project domain is a Vercel-managed `.vercel.app` alias, not a custom domain.

## Checks performed
1. Read `public/robots.txt` on `main`:
   - `User-agent: OAI-SearchBot` / `Allow: /`
   - wildcard `User-agent: *` / `Allow: /`
   - sitemap index declared at the production alias.
2. Read Vercel project settings:
   - no custom firewall configuration (`configured=false`); Vercel default firewall applies.
   - Trusted IP protection is disabled.
   - SSO protection reports `enabled=true`, `deploymentType=all_except_custom_domains`; this was treated as a potential access concern, not assumed to be harmless.
3. Ran unauthenticated HTTPS requests from the existing external Vercel sandbox, without cookies or Vercel bypass tokens, using the documented OAI-SearchBot user-agent string:
   - `/robots.txt`: HTTP 200, 126 bytes, text/plain.
   - `/`: HTTP 200, 21,729 bytes, text/html.
   - `/calculator/`: HTTP 200, 51,113 bytes, text/html.
   - `/methodology/`: HTTP 200, 27,503 bytes, text/html.
   - `/sitemap-index.xml`: HTTP 200, 201 bytes, application/xml.
   - No redirects or authentication challenge on the tested URLs.
4. OpenAI's current crawler documentation states that OAI-SearchBot is the crawler used to surface sites in ChatGPT Search and recommends allowing it in robots.txt and allowing its published IP ranges: https://developers.openai.com/api/docs/bots

## Result and limits
- **Verified:** the production alias serves the robots file, homepage, calculator, methodology and sitemap successfully to an unauthenticated external request carrying the OAI-SearchBot user-agent. No custom Vercel firewall rules are configured, and no challenge/403 was observed.
- **Not verified:** the sandbox request did not originate from an OpenAI-published OAI-SearchBot IP. A user-agent string can be imitated; this test therefore does not authenticate the crawler or prove that OpenAI has actually crawled, indexed, cited or ranked the site.
- No Vercel security settings, firewall rules, robots.txt, application source, prices, formulas, environment variables or deployments were changed.
- No request was made to impersonate or generate traffic from an OpenAI IP range. No allowlist was added because no custom firewall exists and no evidence of blocked crawler traffic was found.

## Decision
B21 remains **doing / monitoring** rather than fully closed: the public HTTP access path and robots permission pass, but actual verified OAI-SearchBot traffic is not evidenced in available logs. Do not change deployment protection or firewall settings based only on the SSO setting; the unauthenticated production requests returned 200. Revisit only if Vercel/CDN logs show OAI-SearchBot requests blocked or challenged, or if a verified crawler request can be identified.

## Next action
Claude: independently review this evidence and, if available, inspect Vercel request/security logs for actual OAI-SearchBot requests and response codes. Do not alter security settings unless a real blocked request is reproduced. B25's Google reinspection checkpoint remains around 2026-12-10; B22 is closed; B24/B15/B26 remain parked.


## Additional log-access check — 2026-11-30 13:31 UTC
- Queried Vercel runtime logs for the production project over the latest 30 minutes with full-text filter `OAI-SearchBot`; the API returned no matching runtime log records.
- The same query over a one-hour window was rejected because the Hobby runtime-log retention window is shorter than one hour. The 30-minute query is within the available window.
- **Interpretation limit:** Vercel runtime logs are function/daemon observability records, not a complete CDN/static-request access log. Static Astro pages and robots/sitemap requests can be served without producing function logs. Therefore, no matching runtime log records do not establish that no OAI-SearchBot request reached the CDN, nor do they establish a block.
- Actual authenticated crawler verification remains open. A suitable Vercel request-log view or origin/CDN log that includes user-agent, source IP and status is still needed. No Vercel setting or deployment was changed.
