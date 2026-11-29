# ND Noble — Google Search Console Sitemap Recovery & Technical SEO Validation

Audit date: 2026-11-29 (`2026-11-29T09:46:39Z` live diagnostics).
Scope: read-only external tests, local validation, and owner-guided Google Search Console recovery.
Canonical domain: `https://ndnoble.com/`. Worker: `nd-noble-website`. Production deployment: `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`, version `741afa0b-c367-4418-ba28-a45fbda2a4b4`.

No Cloudflare setting, DNS record, redirect rule, Worker deployment, source file, asset, Google account setting, or external profile was changed by the agent during this recovery audit. No commit or push was performed.

> **Status update (2026-11-29):** This audit describes the earlier one-URL sitemap state. A later authorized SEO rollout deployed a 14-URL sitemap as deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`. The live sitemap is valid, has 14 canonical URLs, and matches `dist/sitemap.xml`; GSC resubmission remains an owner action. Current status is in `SEO_DEPLOYMENT_STATUS.md`.

## Executive finding

The live sitemap is healthy. `https://ndnoble.com/sitemap.xml` returns HTTP 200 with `Content-Type: application/xml`, valid XML, one canonical URL, and a body identical to both `public/sitemap.xml` and `dist/sitemap.xml`. This holds for all four host/protocol variants and for browser, Googlebot desktop, and Googlebot smartphone user agents, with three consecutive identical fetches. `robots.txt` is likewise correct.

The GSC status `Couldn't fetch` therefore cannot be reproduced from the current production state. The most probable explanation is a **stale GSC fetch result** from an earlier fetch — for example, one that occurred before the sitemap asset was included in the production release (asset timestamp 2026-11-29 13:18:17 IST; release 2026-11-29 14:17:31 IST) and/or before HTTPS canonicalization and the WWW redirect were in place. Google does not continuously re-fetch a submitted sitemap; it retains the last fetch result. This timeline part is **not directly verifiable** without GSC's "Last read" value, so it is stated as a hypothesis, not a confirmed fact.

**No code, sitemap, robots, header, DNS, SSL, redirect, Worker, or Cloudflare change is justified by the evidence. No production deployment was performed.**

## Phase 1 — Live sitemap diagnostics

Evidence: `.seo-audit/sitemap-diagnostics.json`, `.seo-audit/sitemap-diagnostics-after.txt`.

| Request variant | Redirect chain | Final status | Final URL | Final Content-Type | Final body | Classification |
|---|---|---:|---|---|---|---|
| `https://ndnoble.com/sitemap.xml` | none | 200 | canonical apex | `application/xml` | 163 B, SHA-256 `e1554a20…9753fe6` | PASSED |
| `https://www.ndnoble.com/sitemap.xml` | `301 → https://ndnoble.com/sitemap.xml` | 200 | canonical apex | `application/xml` | same hash | PASSED |
| `http://ndnoble.com/sitemap.xml` | `301 → https://ndnoble.com/sitemap.xml` | 200 | canonical apex | `application/xml` | same hash | PASSED |
| `http://www.ndnoble.com/sitemap.xml` | `301 → https://www.ndnoble.com/sitemap.xml` → `301 → https://ndnoble.com/sitemap.xml` | 200 | canonical apex | `application/xml` | same hash | PASSED |

All four variants were also tested with three user agents: normal Chrome browser, `Googlebot/2.1` desktop, and Googlebot smartphone. All 12 combinations returned the identical 163-byte XML body, identical SHA-256 hash, and final 200. No 403, 404, 429, 5xx, challenge page, CAPTCHA interstitial, or redirect loop was observed.

Response details on the final canonical response:

| Header / property | Observed value |
|---|---|
| `server` | `cloudflare` |
| `content-type` | `application/xml` |
| `content-length` | not present; body delivered compressed with `content-encoding: gzip` |
| `cache-control` | `public, max-age=0, must-revalidate` |
| `cf-cache-status` | `HIT` |
| `cf-ray` | present (SIN colo) |
| `strict-transport-security` | absent, unchanged, out of scope |
| `x-robots-tag` | absent |
| XML markers | starts with `<?xml`, contains `<urlset`, no `<html`/`<!doctype html` |
| `<loc>` values | `https://ndnoble.com/` only |
| 3 consecutive fetches | 200 / 200 / 200, identical hash |

TLS: apex and WWW both complete authorized TLSv1.3 handshakes using `TLS_AES_256_GCM_SHA384`, `CN=ndnoble.com`, Google Trust Services `WE1`, valid 2026-11-28T15:23:04Z–2027-02-26T16:23:02Z. WWW is covered by the same certificate chain. PASSED.

Classification: **PASSED** for all Phase 1 checks.

## Phase 2 — XML validation

Evidence: `.seo-audit/validate-sitemap-local.ps1`, `.seo-audit/validate-sitemap-local.json`, `.seo-audit/validate-sitemap-local-after-build.json`.

`public/sitemap.xml` was parsed with a strict XML parser (`System.Xml.XmlDocument` with DTD processing prohibited and no external resolver):

| Check | Result |
|---|---|
| XML declaration | `<?xml version="1.0" encoding="UTF-8"?>` — PASSED |
| UTF-8 encoding | declared and parseable — PASSED |
| Sitemap namespace | `http://www.sitemaps.org/schemas/sitemap/0.9` — PASSED |
| Root element | `urlset` — PASSED |
| Well-formed XML | parsed without error — PASSED |
| URL count / `<loc>` count | 1 / 1 — appropriate for this single-page site |
| `<loc>` structure | `https://ndnoble.com/`; absolute HTTPS canonical — PASSED |
| Duplicate URLs | none — PASSED |
| Placeholder domains (`ndnoble.in`, `example`, `.test`, `localhost`, etc.) | none — PASSED |
| Invalid characters / malformed tags | none — PASSED |
| `lastmod` values | none supplied; optional in the sitemap protocol — not a defect |
| Size | 163 bytes; far below sitemap limits — PASSED |

Comparison:

| Comparison | Result |
|---|---|
| `public/sitemap.xml` vs `dist/sitemap.xml` | identical SHA-256 — PASSED |
| `public/sitemap.xml` vs live response | identical SHA-256 — PASSED |
| `dist/sitemap.xml` vs live response | identical SHA-256 — PASSED |
| After a fresh `npm run build` | hashes unchanged — PASSED |

The sitemap was **not rewritten**. There is no evidence-supported reason to change it.

Classification: **PASSED**.

## Phase 3 — robots.txt and crawler access

Evidence: `.seo-audit/sitemap-diagnostics.json`, `.seo-audit/validate-sitemap-local.json`.

Live `robots.txt` content:

```text
User-agent: *
Allow: /

Sitemap: https://ndnoble.com/sitemap.xml
```

| Check | Result |
|---|---|
| HTTPS apex `robots.txt` | 200, `text/plain`, 65 bytes, hash `5d3a68bf…86bf` |
| All host/protocol variants | end at HTTPS apex 200 with identical body |
| Browser / Googlebot / Googlebot smartphone | identical results |
| `Allow: /` for `*` | present — PASSED |
| `Disallow: /` | absent — PASSED |
| `noindex` directive | absent — PASSED |
| Sitemap declaration | exactly `https://ndnoble.com/sitemap.xml` — PASSED |
| Local vs deployed vs live hash | identical — PASSED |

Cloudflare interference assessment: simulated Googlebot requests were served the same 200 XML/plain-text responses as normal browser requests. There was no challenge page, rate-limit response, or bot-block response. Direct Cloudflare REST reads of zone settings, rulesets, WAF, and bot-protection configuration remain **BLOCKED** for the current OAuth token (`403 10000: Authentication error` / `403 9109: Unauthorized to access requested resource`), so the absence of a Googlebot-specific rule cannot be confirmed from the dashboard side. A simulated user agent is not proof of genuine Googlebot verification; it is only evidence that the endpoint behaves identically for that string.

No security protection was disabled, and no bot rule was changed.

Classification: **PASSED** for externally observable crawler access; **BLOCKED** for direct Cloudflare rule verification.

## Phase 4 — Cloudflare Workers Assets inspection

Evidence: `wrangler.jsonc`, `public/_headers`, `public/sitemap.xml`, `public/robots.txt`, `dist/`, live diagnostics.

```jsonc
{
  "name": "nd-noble-website",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "single-page-application"
  }
}
```

| Check | Result |
|---|---|
| Static asset directory | `./dist`; `dist/sitemap.xml` and `dist/robots.txt` exist locally |
| Asset routing | `/sitemap.xml` and `/robots.txt` served as real static files, not SPA fallback — confirmed by `application/xml` / `text/plain`, XML/plain-text body, and hash match |
| SPA fallback | `not_found_handling: single-page-application` applies only to missing routes; it is not intercepting these two files |
| Cache configuration | Workers Assets default `public, max-age=0, must-revalidate`; Cloudflare edge reports `HIT`; no stale-content mismatch because the live hash equals the local build hash |
| `public/_headers` | security headers only (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) plus immutable caching for `/assets/*` and 1-day caching for `/images/*` and `/videos/*`; nothing blocks sitemap/robots |
| Content-Type behavior | correct `application/xml` and `text/plain` |
| Production Cloudflare configuration | not changed |

Caching or stale assets are ruled out as the cause: the response body is byte-for-byte the current local build.

Classification: **PASSED**.

## Phase 5 — Root cause analysis

Correlated evidence:

1. Live sitemap is valid XML, correct namespace, correct canonical URL, correct Content-Type, correct status, and consistent across all variants, user agents, and repeated fetches.
2. Live sitemap equals local `public/` and `dist/` byte-for-byte, including after a fresh build.
3. `robots.txt` allows crawling and declares the correct sitemap.
4. No `noindex`, no `X-Robots-Tag`, no canonical mismatch, no redirect loop, no TLS error, no bot-block response.
5. Worker binding and deployment are unchanged and serving prerendered content.
6. GSC reports `Couldn't fetch` and 0 discovered pages. That result was produced at some earlier time by Google's fetcher; the agent has no GSC access and cannot see its timestamp or error detail.

**Conclusion:** There is no current site-side defect that explains `Couldn't fetch`. The failure is a stale GSC result. The highest-probability explanation is that Google's last fetch happened before the current sitemap asset/HTTPS-canonical state was live, so it received either an SPA-fallback HTML document at `/sitemap.xml` or an earlier non-canonical response and recorded a fetch error. Google retains that status until a new fetch is scheduled and completed. Because GSC "Last read" data was not available to the agent, the exact earlier response cannot be proven; this part is classified **NOT TESTED / hypothesis**.

Ruled out by evidence: malformed XML, wrong namespace, placeholder domain, duplicate URLs, wrong Content-Type, current redirect problem, current TLS problem, `robots.txt` block, `noindex`, current stale cache, and Worker fallback for this path. Not verifiable from this environment: Cloudflare WAF/bot rules at dashboard level, GSC's exact last-read timestamp and error detail.

Classification: **PASSED** for the site-side diagnosis; **BLOCKED/NOT TESTED** for GSC-internal history.

## Phase 6 — Safe fixes implemented and validation run

**Fixes implemented: none.** Every evidence-supported check already passes. Rewriting a valid sitemap, adding `lastmod`, changing caching, adding headers, or touching Cloudflare would be speculative and is explicitly not authorized or justified.

Validation performed locally after the diagnosis:

| Command / check | Result | Classification |
|---|---|---|
| `npm run build` | succeeded; 2594 modules, Vite 8.3.8, prerendered 192,760 characters into `dist/index.html`; pre-existing chunk-size warning only | PASSED |
| `npm run lint` (`oxlint`) | no output, exit 0 | PASSED |
| `.seo-audit/validate.mjs` | JSON-LD valid (`Organization`, `WebSite`, `WebPage`), canonical `https://ndnoble.com/`, title correct, 1 `h1`, prerendered hero/contact present, OG + Twitter images present, 0 old-domain references | PASSED |
| `.seo-audit/check-assets.mjs` | 14 local paths checked, 0 missing; 9 anchors checked, 0 missing | PASSED |
| `.seo-audit/validate-sitemap-local.ps1` | XML, robots, and hash checks all pass, before and after build | PASSED |
| `.seo-audit/check-browser.mjs https://ndnoble.com/` | 0 console messages, 0 hydration issues, 0 network failures, 0 broken images, 0 missing anchor targets, 0 insecure resources; 40 images, 44 links, 8 buttons, 1 form, 5 inputs, 174 animated style elements, 6 root children | PASSED |

Evidence: `.seo-audit/build-gsc-recovery.txt`, `.seo-audit/lint-gsc-recovery.txt`, `.seo-audit/validate-gsc-recovery.json`, `.seo-audit/check-assets-gsc-recovery.json`, `.seo-audit/browser-gsc-recovery.json`.

## Phase 7 — Production deployment gate

No production modification is required, so **no deployment was performed**. No preview deployment was created for this phase because there is no code change to preview. The production Worker, bindings, DNS, SSL, redirects, and assets remain exactly as verified in `CLOUDFLARE_DEPLOYMENT_REPORT.md` §8b.

Rollback reference remains unchanged and was not needed: deployment `5cf6f727-7d5e-4644-befd-69849b8a6aef`, version `128f2e30-a318-44c8-b531-5826226a49a1`.

## Phase 8 — Google Search Console recovery (owner actions)

The GSC Domain property `ndnoble.com` is already verified through Cloudflare. These steps must be performed by the owner; the agent has no authorized Google integration and will not invent GSC results.

1. **Check the stale result first.** Open `https://search.google.com/search-console/sitemaps` for the Domain property. Find the row for `https://ndnoble.com/sitemap.xml` and record its **Status**, **Last read**, and **Discovered URLs**. If "Last read" predates 2026-11-29 14:17 IST (09:17 UTC), the error is confirmed stale.
2. **Confirm the submitted URL is exact.** It must be `https://ndnoble.com/sitemap.xml` — HTTPS, apex, no `www`, no trailing slash variant. If a different variant was submitted, remove that row and add the canonical one.
3. **Resubmit once.** Because the live sitemap now passes every check, submit the canonical URL again (if the UI shows only a failed row, remove it and add it again). One resubmission is enough; Google schedules a fresh fetch. Do not submit repeatedly.
4. **Wait before judging.** Allow roughly 24–72 hours for a fetch. Then recheck: status should become **Success**, "Last read" should advance, and **Discovered URLs** should be **1** (`https://ndnoble.com/`). A single-URL sitemap is correct for this one-page site; "0" only means no successful read yet.
5. **Homepage URL Inspection.** Paste `https://ndnoble.com/`, run **Test live URL**. Expected: URL available to Google, detected canonical `https://ndnoble.com/`, no robots block, no `noindex`, prerendered hero/contact text visible in rendered HTML.
6. **Request indexing only if appropriate.** If the live test is clean but the URL is not indexed, use **Request Indexing** once. A request is not a guarantee.
7. **Page Indexing report.** Check the homepage's status and any exclusion reason (for example "Discovered – currently not indexed"). Record the exact label rather than assuming a cause.
8. **Crawl stats.** When Google has enough data, inspect Googlebot response codes and any fetch failures. Until then this is **NOT TESTED**.
9. **Do not claim success early.** Indexing, ranking, impressions, clicks, CTR, and field Core Web Vitals require GSC confirmation with real data.

If the sitemap still shows `Couldn't fetch` after a confirmed fresh "Last read", return the exact GSC error detail and timestamp. That would be new evidence requiring a fresh investigation; do not apply speculative fixes.

## Phase 9 — Complete technical SEO audit summary

| Area | Result | Classification |
|---|---|---|
| Homepage metadata | Title `ND Noble \| Official Website`; description present; `robots: index, follow, max-image-preview:large` | PASSED |
| Canonical consistency | `https://ndnoble.com/` in HTML, OG URL, sitemap, robots, and final redirect target | PASSED |
| JSON-LD | `Organization`, `WebSite`, `WebPage` graph, valid JSON | PASSED |
| Open Graph / Twitter | `og:title`, `og:image`, `og:url`, `twitter:card=summary_large_image` present | PASSED |
| Semantic HTML / headings | `lang=en`, viewport meta, exactly one `h1`, prerendered hero/contact content | PASSED |
| Internal links / anchors | 44 links, 9 in-page anchors checked, 0 missing; 0 broken images | PASSED |
| Mobile rendering | Viewport meta present; responsive CSS and prior mobile lab evidence unchanged; no code change this phase | PASSED from existing evidence |
| Prerendering / hydration | 192,760 chars prerendered; browser reports 0 hydration issues and 0 console messages | PASSED |
| Production noindex | No meta `noindex`, no `X-Robots-Tag` on production steps | PASSED |
| Crawlability | `Allow: /`, valid sitemap, all host/protocol variants reach canonical 200 | PASSED |
| Broken resources | 0 missing local paths, 0 insecure resources, 0 network failures in live browser | PASSED |
| Security headers | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` present; HSTS unchanged and out of scope | PASSED as observed; HSTS NOT TESTED as enabled |
| Lighthouse lab (prior evidence) | Performance 74, Accessibility 96, Best Practices 100, SEO 100; FCP 2.0 s, LCP 6.5 s, CLS 0, TBT 90 ms | PASSED as lab evidence only; not field CWV |
| GSC fetch history / index status / crawl stats | Not accessible to agent | BLOCKED / NOT TESTED |

## Evidence index

- `.seo-audit/sitemap-diagnostics.json`, `.seo-audit/sitemap-diagnostics-after.txt`
- `.seo-audit/validate-sitemap-local.ps1`, `.seo-audit/validate-sitemap-local.json`, `.seo-audit/validate-sitemap-local-after-build.json`
- `.seo-audit/build-gsc-recovery.txt`, `.seo-audit/lint-gsc-recovery.txt`
- `.seo-audit/validate-gsc-recovery.json`, `.seo-audit/check-assets-gsc-recovery.json`, `.seo-audit/browser-gsc-recovery.json`
- `wrangler.jsonc`, `public/sitemap.xml`, `public/robots.txt`, `public/_headers`, `dist/sitemap.xml`, `dist/robots.txt`

## Final classification

| Item | Classification |
|---|---|
| Live sitemap fetch across all four variants and three user agents | PASSED |
| Sitemap XML validity and canonical URL correctness | PASSED |
| Deployed sitemap equals local source and build | PASSED |
| robots.txt directives and sitemap declaration | PASSED |
| Workers Assets static serving and cache behavior | PASSED |
| Direct Cloudflare bot/WAF/rule verification | BLOCKED |
| Current site-side root cause for `Couldn't fetch` | RULED OUT; site is healthy |
| Historical GSC fetch cause | NOT TESTED; stale-fetch hypothesis, requires owner's "Last read" |
| Evidence-supported code/infrastructure fix | NONE REQUIRED; no change made |
| Production deployment | NOT PERFORMED; not required |
| GSC resubmission, URL inspection, indexing, crawl stats | BLOCKED; owner actions pending |
| Indexing, ranking, traffic, CTR, field CWV | NOT TESTED; no verified data |

## Explicitly not claimed

- No claim that the site is indexed or that indexing will occur.
- No claim about ranking, traffic, impressions, clicks, CTR, conversion, or field Core Web Vitals.
- No claim that a simulated Googlebot user agent proves genuine Googlebot access.
- No Google account, Search Console, GBP, or social profile modification by the agent.
- No Cloudflare, DNS, SSL, redirect, HSTS, Worker, source, asset, or Git mutation by the agent.
