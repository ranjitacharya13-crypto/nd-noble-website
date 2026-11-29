# ND Noble — Technical SEO Report

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production: `https://ndnoble.com/`  
Canonical: `https://ndnoble.com/` only  
Worker: `nd-noble-website`  
Current release: deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`

This report describes the implemented SEO rollout. Earlier plan documents were approval-gated and are now historical; this report and `SEO_DEPLOYMENT_STATUS.md` are the current status sources.

> **Indexability audit (2026-11-29):** A live audit of all 14 production URLs returned `indexableCount: 14`, `failedCount: 0`. Sitemap, canonical, robots, prerendering, duplicate-content, Googlebot-simulation, internal-link and structured-data checks all passed. Authenticated GSC inspection confirmed that the `14 vs 1` state is Google-side: the indexed homepage is an old GoDaddy parking snapshot crawled `5 Nov 2026`, all 13 subpages are `URL is unknown to Google`, and no referring sitemap is detected. GSC field data is unavailable. A Lighthouse image-dimension defect was fixed and deployed as `e02a77a5-5069-4334-b671-2a56e89f093a` / `3025d958-5545-4352-9994-d2d6676f6c50`; no DNS, SSL, redirect, WWW, HSTS or Worker binding change was made. See `ND_NOBLE_INDEXABILITY_AUDIT.md` and `ND_NOBLE_ZERO_BLOCKER_FINAL_REPORT.md`.

## 1. Baseline before this rollout

| Finding | Evidence |
|---|---|
| One sitemap URL and no crawlable programme/article URLs | Prior `public/sitemap.xml` and one-route app |
| Insight content existed only in JavaScript modals | `src/components/News.jsx` |
| Generic homepage title/description and `og:locale en_US` | Prior `index.html` |
| Organization schema existed locally but was not live | Prior master/implementation reports |
| Images lacked explicit dimensions | `ImageReveal` and article images |
| Non-date institution labels used in `<time>` markup | Prior `News.jsx` |

## 2. Implemented crawl architecture

| Item | Implementation |
|---|---|
| Home | `/` |
| Programmes | Eight `/programmes/<slug>/` URLs |
| Insights | Five `/insights/<slug>/` URLs |
| Route source | `src/data/routes.js`, used by app and prerender script |
| Route resolution | `resolveRoute()` normalizes trailing slash, query and hash |
| Static output | `scripts/prerender.js` writes one `index.html` per route and replaces head metadata |
| Sitemap | `scripts/generate-sitemap.mjs` derives all 14 canonical URLs from the route map |
| Robots | `public/robots.txt` allows all and points to `https://ndnoble.com/sitemap.xml` |
| Canonicals | One self-referencing canonical per route |
| History fallback | Existing Worker SPA fallback retained; no binding change |

## 3. Metadata and structured data

| Page type | Metadata / JSON-LD |
|---|---|
| Homepage | `ND-NOBLE \| Training & Consultancy in Coimbatore`; Organization + WebSite + WebPage; `og:locale en_IN`; contact, address, Instagram, YouTube and founder LinkedIn |
| Programme | Unique title/description; Organization + WebSite + WebPage + BreadcrumbList + Service |
| Insight | Unique title/description; Organization + WebSite + WebPage + BreadcrumbList + Article |

Schema rules:

- Primary name `ND-NOBLE`; alternates `ND Noble`, `ND—NOBLE`.
- Facebook placeholder excluded from `sameAs`.
- Founder LinkedIn kept under `founder.sameAs`, not presented as a company profile.
- No ratings, reviews, awards, prices, legal entity claims, founding date or service area invented.
- Article schema has no fabricated `datePublished`, `dateModified` or named author.

## 4. Content and link changes

- Expanded five JS-only insights into crawlable article URLs while preserving modal previews and adding real `href` links.
- Removed non-date `<time>` usage from `News.jsx`.
- Added programme links from homepage programme cards and service/pathway sections.
- Updated `Header.jsx` and `Footer.jsx` with a `home` prop so subpage links target `/#...` or concrete programme pages.
- Centralized email, phone, location, socials and programme values from `src/data/content.js` into `Contact.jsx`.
- Passed explicit `width` and `height` into `ImageReveal` from the source image-size map.
- Kept `Trending Tech Savvy` homepage-only to avoid duplicate intent.

## 5. Pre-deployment validation

| Check | Result | Classification |
|---|---|---|
| `npm run build` | 2,601 modules; 14 sitemap URLs; homepage 196,440 prerendered characters; all 14 routes prerendered; known non-blocking >500 kB chunk warning | PASSED with warning |
| `npm run lint` | No errors or warnings | PASSED |
| `.seo-audit/validate.mjs` | JSON-LD valid; canonical `https://ndnoble.com/`; one H1; hero/contact prerendered; OG/Twitter images present; 0 old-domain references | PASSED |
| `.seo-audit/validate-schema.mjs` | All source cross-checks passed; facebook placeholder excluded; no fake ratings/reviews; no placeholder domains | PASSED |
| `.seo-audit/check-assets.mjs` | 27 local paths checked, 0 missing; 9 anchors checked, 0 missing | PASSED |
| `.seo-audit/validate-all-pages.mjs` | 14 pages; 14 sitemap URLs; 0 broken internal links; 0 images without dimensions; 0 unsupported claims in new pages; 0 failures | PASSED |
| Sitemap XML parse | Valid `urlset`, 14 `<url>` entries | PASSED |
| Wrangler dry run | 51 files read, no bindings, exited before deploy | PASSED |

Evidence: `.seo-audit/build-seo-rollout.txt`, `lint-seo-rollout.txt`, `validate-seo-rollout.json`, `validate-schema-seo-rollout.json`, `check-assets-seo-rollout.json`, `validate-all-pages-seo-rollout.json`.

The homepage validator intentionally reports one placeholder link: the pre-existing Facebook `#`. It remains excluded from schema and is owner-gated.

## 6. Production verification after release

| Check | Result | Classification |
|---|---|---|
| Home + 8 programme + 5 insight URLs | All HTTP 200 | PASSED |
| Title / canonical / H1 | Unique title, self-canonical and exactly one H1 on each of 14 pages | PASSED |
| JSON-LD | Expected graph types on every page; all parsed | PASSED |
| Sitemap | Live sitemap hash matches `dist/sitemap.xml`; 14 URLs | PASSED |
| Asset references | Live homepage asset paths match local `dist/index.html` | PASSED |
| Robots | HTTP 200, `text/plain`, canonical sitemap line | PASSED |
| Content type | HTML pages `text/html`, sitemap `application/xml`, robots `text/plain` | PASSED |
| Security headers | `nosniff`, `strict-origin-when-cross-origin`, `SAMEORIGIN`, restrictive Permissions-Policy present | PASSED |
| Production noindex | `X-Robots-Tag` absent on sampled pages | PASSED |
| Hashed asset cache | `/assets/index-x7gEdWBb.js` returns `public, max-age=31536000, immutable` | PASSED |
| DNS / SSL / redirects / HSTS / bindings | Unchanged by this rollout | PASSED for scope compliance |

Evidence: `.seo-audit/production-rollout-verification.txt`, `deployments-seo-rollout.json`.

## 7. Search Console state

The owner previously verified a GSC Domain property and submitted the sitemap; the sitemap status was reported as `Couldn't fetch` with 0 discovered pages before this rollout. The site-side sitemap is now healthy and has 14 URLs, but the agent has no GSC access.

| Metric | Status |
|---|---|
| Indexed URLs | BLOCKED / NOT TESTED |
| URL Inspection | BLOCKED / REQUIRES OWNER ACTION |
| Impressions, clicks, CTR, position | BLOCKED / NOT TESTED |
| Crawl errors | BLOCKED / NOT TESTED |
| Field Core Web Vitals | NOT TESTED |

## 8. Performance summary

Single-run Lighthouse lab samples in this phase:

| Sample | Performance | FCP | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|
| Production before rollout | 71 | 2.8 s | 6.9 s | 0 | 90 ms |
| Production after rollout | 80 | 3.1 s | 3.1 s | 0 | 310 ms |
| Local final build | 89 | 2.4 s | 3.2 s | 0.003 | 50 ms |

These are laboratory observations, not field Core Web Vitals. See `ND_NOBLE_PERFORMANCE_REPORT.md`.

## 9. Rollback

Rollback requires separate authorization:

1. Restore the affected source files or revert the working-tree diff; remove the new route/page/content files.
2. Restore prior `index.html` metadata/schema, `package.json` build script, `News.jsx`, `Header.jsx`, `Footer.jsx`, `ImageReveal` attributes and performance timing values.
3. Rebuild and re-run all validators.
4. Redeploy the prior production deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0` / version `741afa0b-c367-4418-ba28-a45fbda2a4b4`.

Rollback must not touch DNS, SSL, HTTPS redirects, WWW routing, HSTS, Worker bindings or `edunova-x`. No rollback was performed.

## 10. Classification

| Area | Classification |
|---|---|
| Crawl architecture and prerendering | PASSED |
| Metadata, canonicals and sitemap | PASSED |
| Structured data | PASSED |
| Internal links and image dimensions | PASSED |
| Build, lint and validators | PASSED |
| Production deployment and live verification | PASSED |
| Cloudflare/DNS/SSL/redirect/binding scope compliance | PASSED |
| GSC indexing and metrics | BLOCKED / NOT TESTED |
| Field Core Web Vitals | NOT TESTED |
| Owner facts and profile ownership | REQUIRES OWNER ACTION |
| Commit / push / destructive Git action | NOT PERFORMED |
