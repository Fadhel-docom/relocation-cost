import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { lastmodFor } from "./lastmod.js";

const dates = JSON.parse(fs.readFileSync("data/lastmod.json", "utf8"));
const site = "https://example.com";

test("every page file has a past, valid date", () => {
  const files = fs.readdirSync("src/pages", { recursive: true })
    .filter(f => f.endsWith(".astro") && f !== "404.astro");
  for (const f of files) {
    const path = ("/" + f.replace(/\.astro$/, "").replace(/(^|\/)index$/, "")).replace(/\/?$/, "/");
    assert.match(dates[path] ?? "", /^\d{4}-\d{2}-\d{2}$/, path);
    assert.ok(new Date(dates[path]) <= new Date(), path);
  }
});

test("route URLs use their template date, hubs use their own", () => {
  assert.equal(lastmodFor(`${site}/moving-cost/ca-to-tx/`, dates), dates["/moving-cost/[route]/"]);
  assert.equal(lastmodFor(`${site}/moving-cost/cities/chicago-to-atlanta/`, dates), dates["/moving-cost/cities/[route]/"]);
  assert.equal(lastmodFor(`${site}/moving-cost/cities/`, dates), dates["/moving-cost/cities/"]);
  assert.equal(lastmodFor(`${site}/`, dates), dates["/"]);
});
