/**
 * Where this visitor came from and which pages they opened before writing.
 *
 * Kept in memory only: nothing is written to the device, so it needs no cookie
 * consent, and it disappears with the tab. It leaves the browser only as part
 * of a form the visitor sends themselves (disclosed in the privacy policy).
 */

const MAX_PAGES = 12;

let origin: string | null = null;
const pages: string[] = [];

function readOrigin(): string {
  const params = new URLSearchParams(window.location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign"]
    .map((k) => params.get(k)?.slice(0, 60))
    .filter(Boolean)
    .join(" / ");
  if (utm) return utm;
  if (params.has("gclid") || params.has("gbraid") || params.has("wbraid")) return "Google oglas";
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    if (host && host !== window.location.hostname.replace(/^www\./, "")) return host;
  } catch {
    /* no referrer */
  }
  return "direktno / nepoznato";
}

export function recordPage(pathname: string): void {
  origin ??= readOrigin();
  if (pages.at(-1) === pathname) return;
  // Keep the landing page whatever happens; drop from the middle instead.
  if (pages.length >= MAX_PAGES) pages.splice(1, 1);
  pages.push(pathname);
}

/** e.g. "google.com → /blog/koliko-kosta-ai-telefonski-asistent → /kontakt" */
export function visitSummary(): string {
  return [origin ?? "nepoznato", ...pages].join(" → ");
}
