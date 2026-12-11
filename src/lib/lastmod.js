// Real "last changed" dates for the sitemap (data/lastmod.json).
// Update a page's date only when its main content changes; an old date is safe, an invented one is not.
export function lastmodFor(url, dates) {
  const path = new URL(url).pathname;
  const key = dates[path]
    ? path
    : path.replace(/^(\/moving-cost\/(?:cities\/)?)[^/]+\/$/, "$1[route]/");
  return dates[key];
}
