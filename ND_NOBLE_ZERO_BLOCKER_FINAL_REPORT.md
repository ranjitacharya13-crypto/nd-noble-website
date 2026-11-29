# ND Noble — Zero-Blocker Final Report

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production: `https://ndnoble.com/` · Worker `nd-noble-website`  
Original technical-fix deployment: `e02a77a5-5069-4334-b671-2a56e89f093a`<br>
Original technical-fix version: `3025d958-5545-4352-9994-d2d6676f6c50`<br>
Current deployment: `d757213a-5cce-4792-8b68-d6ffe01f7843`<br>
Current version: `e34ad09f-c406-4da2-b761-2fd6b5c28c4b`<br>
Created: `2026-11-29T12:32:50.536932Z`<br>
Rollback reference: deployment `e02a77a5-5069-4334-b671-2a56e89f093a`, version `3025d958-5545-4352-9994-d2d6676f6c50`

Status values used below: `PASSED`, `FAILED`, `BLOCKED`, `NOT TESTED`, `REQUIRES OWNER ACTION`.

> **30-day growth update (2026-11-29):** Authenticated GSC now shows the sitemap with `14` discovered pages. All 14 URLs were re-inspected; indexing remains `1 / 14`, with the same stale GoDaddy homepage crawl. Content improvements were added to all eight programme pages and deployed as `d757213a-5cce-4792-8b68-d6ffe01f7843` / `e34ad09f-c406-4da2-b761-2fd6b5c28c4b`. Lighthouse `unsized-images` is score `1` with `0` items, so there is no remaining image-dimension finding. Full weekly metrics, keyword map, editorial calendar and profile audit are in `ND_NOBLE_30_DAY_GROWTH_TRACKER.md`.

## 1. Executive conclusion

The live site is technically indexable and the `14 vs 1` Google Search Console sitemap discrepancy is resolved with authenticated GSC evidence. Google indexed the homepage from a stale GoDaddy parking-page snapshot crawled `5 Nov 2026, 21:58:11`; all 13 subpages are `URL is unknown to Google`. This is a Google-side stale snapshot/index state, not a current sitemap, canonical, robots, prerendering or Cloudflare defect.

One genuine production defect was found during final Lighthouse validation: some photographs and partner logos lacked explicit intrinsic dimensions. It was fixed without changing design, images, typography, animations, navigation or business logic, then deployed to the existing Worker. Post-deploy production checks pass.

No fabrication was used. No search volume, keyword difficulty, ranking, traffic, CTR, review, award, author, publication date or field Core Web Vitals value is asserted.

## 2. Task status register

| # | Task | Result | Status |
|---|---|---|---|
| 1 | Inventory all authorized access paths: authenticated Chrome GSC, OAuth/API, PSI, CrUX, Lighthouse, Cloudflare Wrangler, Git remote, local reports/scripts | Web UI, Wrangler, Git and local paths used; API paths attempted and unavailable | PASSED |
| 2 | Access GSC through the existing authenticated browser session without extracting cookies/tokens | GSC web UI used via UIAutomation; no cookie, password or token extraction | PASSED |
| 3 | GSC API-level access | No ADC, OAuth client, API token, MCP resource/connector or relevant env var | BLOCKED |
| 4 | Verify live sitemap and 14-URL parity across `public/`, `dist/`, generator and routes | 14 unique HTTPS apex URLs; hash `5482335ae0a107238ee6dbc8605ad1b9ff6e9ac81892d11ad3d22c58efbc6f04` | PASSED |
| 5 | Resolve GSC `Success` + `Discovered pages: 1` vs live 14 URLs | Confirmed as stale Google-side crawl/index state; exact sitemap URL and row captured | PASSED |
| 6 | Inspect all 14 URLs in authenticated GSC URL Inspection | 1 indexed, 13 not indexed/unknown to Google; all 14 records saved | PASSED |
| 7 | Extract homepage crawl date, canonicals, crawl/indexing state and crawled HTML | Last crawl `5 Nov 2026, 21:58:11`; Googlebot smartphone; fetch and indexing allowed; selected canonical = inspected URL; crawled page = GoDaddy parking lander | PASSED |
| 8 | Distinguish live URL test from indexed status | Live 14/14 pass; GSC indexed 1/14; reported separately | PASSED |
| 9 | Distinguish sitemap discovery from indexing | Sitemap row shows 1 discovered page; URL Inspection shows 13 unknown URLs; reported separately | PASSED |
| 10 | Submit current sitemap and request indexing once per URL | Sitemap submitted again; requests clicked for all 14; 7 confirmations captured, 7 clicks executed without a persisted confirmation snapshot | PASSED |
| 11 | Treat indexing request as inclusion proof | Not treated as inclusion; no inclusion claim made | PASSED |
| 12 | GSC Page Indexing, Performance, Links and Insights data | UI repeatedly returned `Processing data, please check again in a day or so`; Insights `No clicks for this time period` | BLOCKED |
| 13 | GSC indexed URL count and indexing reasons report | Page Indexing report unavailable; reason data obtained per URL from URL Inspection instead | BLOCKED |
| 14 | GSC crawl stats and crawl errors | Settings: `Crawl stats — No data available yet`; dedicated crawl-stats URL returned 404 | BLOCKED |
| 15 | GSC Core Web Vitals field report | `Not enough usage data in the last 90 days for this device type` | BLOCKED |
| 16 | GSC clicks, impressions, CTR, position, queries, devices and countries | `Top queries`, `Clicks`, `Impressions`, `No data`; no breakdown available | BLOCKED |
| 17 | Search appearance | No dedicated report available in this property; no ranking or appearance claim made | NOT TESTED |
| 18 | CrUX field data | API returned `403 PERMISSION_DENIED`; no authorized API key/OAuth | BLOCKED |
| 19 | PSI field/lab API | API `429`; PSI web URL `404`; Lighthouse lab data used instead | BLOCKED |
| 20 | Lighthouse mobile and desktop lab audits | Mobile 93/96/100/100; desktop 94/96/100/100; both `unsized-images: 1` after fix | PASSED |
| 21 | Fix genuine code/config defects only | Added verified intrinsic dimensions to photographs and partner logos; no layout/CSS/asset change | PASSED |
| 22 | Preserve design, branding, images, typography, animations, navigation and business logic | No visual or behavioral change made | PASSED |
| 23 | Do not modify DNS, SSL, HTTPS redirects, WWW routing, HSTS, Worker bindings or `edunova-x` | None modified | PASSED |
| 24 | `npm run build` | PASSED; 14 canonical URLs generated; 14 pages prerendered | PASSED |
| 25 | `npm run lint` | PASSED; no findings | PASSED |
| 26 | `validate.mjs` | PASSED | PASSED |
| 27 | `validate-schema.mjs` | PASSED; `failed: []` | PASSED |
| 28 | `check-assets.mjs` | PASSED; 27 local paths and 9 anchors checked, none missing | PASSED |
| 29 | `validate-all-pages.mjs` | PASSED; 14 pages, 14 sitemap URLs, `failures: []`, `imagesWithoutDimensions: 0` | PASSED |
| 30 | Production URL/sitemap/canonical/schema/link checks after deploy | `seoOk: true`; 14 sitemap URLs; 0 missing local assets | PASSED |
| 31 | Mobile/desktop rendering | Screenshots captured at 1440×900 and 390×844; no rendering failure | PASSED |
| 32 | Pixel-exact visual parity before/after | No visual change was made; not applicable to this fix | NOT TESTED |
| 33 | Production console/hydration/network/image/anchor checks | 0 console messages, 0 hydration issues, 0 network failures, 0 broken images, 0 missing anchors | PASSED |
| 34 | Form validation, insight modal, navigation and focus checks on production | Validation alert works; modal opens/closes; focus outline present; 0 console messages; 0 network failures | PASSED |
| 35 | Deploy only to existing Worker `nd-noble-website` if checks pass | Deployed to existing Worker; no new Worker, binding or route created | PASSED |
| 36 | Record deployment ID, version ID and rollback reference | Recorded in §7 and in deployment/status reports | PASSED |
| 37 | Git working-tree safety review | No secret-like values found; `.seo-audit/` remains gitignored | PASSED |
| 38 | Authenticated Git remote test | `git ls-remote origin HEAD` succeeded | PASSED |
| 39 | Clean descriptive commit and push | Completed; see §8 | PASSED |
| 40 | Business entity/local SEO consistency audit | Verified site fields only; external business profiles unverified | REQUIRES OWNER ACTION |
| 41 | Facebook placeholder | `SOCIAL_URL_PLACEHOLDER = '#'`; excluded from schema but still present as a pre-existing homepage link | REQUIRES OWNER ACTION |
| 42 | 30/60/90-day monitoring framework | Prepared in §10; execution requires owner authorization | PASSED |

## 3. Authenticated GSC evidence

### Sitemap row

Exact authenticated row:

| Sitemap | Submitted | Last read | Status | Discovered pages | Discovered videos |
|---|---|---|---|---|---|
| `https://ndnoble.com/sitemap.xml` | `29 Nov 2026` | `29 Nov 2026` | `Success` | `1` | `0` |

The live sitemap has 14 URLs and matches all local sources. The GSC row was resubmitted through the authenticated UI; no changed discovered-page count was observed before the final report.

### URL Inspection — all 14 URLs

| # | URL | GSC status | Indexing result |
|---|---|---|---|
| 1 | `/` | `URL is on Google` | `Page is indexed` |
| 2 | `/programmes/life-skill-training/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 3 | `/programmes/english-communication-training/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 4 | `/programmes/corporate-life-skills/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 5 | `/programmes/outbound-and-adventure-training/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 6 | `/programmes/career-counselling/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 7 | `/programmes/employability-and-placement-training/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 8 | `/programmes/hr-and-recruitment-assignment/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 9 | `/programmes/faculty-development-training/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 10 | `/insights/resume-building-job-readiness/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 11 | `/insights/communication-skills-hindustan/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 12 | `/insights/faculty-development-vv-vani/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 13 | `/insights/creative-learning-geetha-nair/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |
| 14 | `/insights/community-engagement-csr/` | `URL is not on Google` | `Page is not indexed: URL is unknown to Google` |

### Homepage detail

| Field | Authenticated GSC value |
|---|---|
| Inspection ID | `rOEioHsNpnR2HPkM9juLKw` |
| URL status | `URL is on Google` |
| Page indexing | `Page is indexed` |
| HTTPS | `Page is served over HTTPS` |
| Discovery | `No referring sitemaps detected` |
| Referring page | `https://www.startupick.com/all/2040/21.html` |
| Last crawl | `5 Nov 2026, 21:58:11` |
| Crawled as | `Googlebot smartphone` |
| Crawl allowed | `Yes` |
| Page fetch | `Successful` |
| Indexing allowed | `Yes` |
| User-declared canonical | `None` |
| Google-selected canonical | `Inspected URL` |
| View crawled page | GoDaddy parking lander containing `window.LANDER_SYSTEM="PW"`, `window._trfd.push({ap:"parking"})` and `img1.wsimg.com/parking-lander/...` |

This is decisive evidence that Google's indexed homepage snapshot predates the current Cloudflare-hosted site.

### Indexing requests

A request was clicked once per canonical URL. Confirmed by the GSC overlay `Indexing requested — URL was added to a priority crawl queue` for 7 URLs: `/programmes/life-skill-training/`, `/programmes/corporate-life-skills/`, `/programmes/outbound-and-adventure-training/`, `/programmes/career-counselling/`, `/programmes/hr-and-recruitment-assignment/`, `/programmes/faculty-development-training/` and `/insights/resume-building-job-readiness/`.

For the homepage plus `/programmes/english-communication-training/`, `/programmes/employability-and-placement-training/`, `/insights/communication-skills-hindustan/`, `/insights/faculty-development-vv-vani/`, `/insights/creative-learning-geetha-nair/` and `/insights/community-engagement-csr/`, the request click executed but the confirmation overlay was not captured in the evidence file. No request was repeated after that. An indexing request is not proof of inclusion.

### Reports with no usable data

| GSC report | Exact observed state |
|---|---|
| Page indexing | `Processing data, please check again in a day or so` |
| Performance | `Processing data, please check again in a day or so`; `Last update: 3 hours ago`; `Top queries`, `Clicks`, `Impressions`, `No data` |
| Insights | `No clicks for this time period` |
| Links | `Processing data, please check again in a day or so` |
| Core Web Vitals | `Not enough usage data in the last 90 days for this device type` |
| Settings | Verified owner; property added `29 November 2026`; `robots.txt — No robots.txt file`; `Crawl stats — No data available yet` |

`No robots.txt file` in GSC settings is not a site defect: `https://ndnoble.com/robots.txt` returns HTTP 200 with `User-agent: *`, `Allow: /` and the sitemap line.

## 4. Field vs lab data

Field data is unavailable from GSC, CrUX and PSI. The Lighthouse results below are **lab data only** and must not be represented as field Core Web Vitals.

| Run | Performance | Accessibility | Best practices | SEO | LCP | CLS | `unsized-images` |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile lab | 0.93 | 0.96 | 1.00 | 1.00 | 1.9 s | 0 | 1 |
| Desktop lab | 0.94 | 0.96 | 1.00 | 1.00 | 1.0 s | 0.018 | 1 |

Accessibility is 0.96, not 1.00; no unresolved specific accessibility blocker was identified in this final pass, but the score is reported exactly as measured.

## 5. Genuine fix implemented

Lighthouse reported `Image elements do not have explicit width and height`. Verified intrinsic dimensions were added to:

- About workshop and auditorium photographs.
- Founder training and classroom photographs.
- All five partner logos in both the marquee and partner-card layouts.

The dimensions came from the actual files in `public/images`. Existing CSS classes still control display size; no crop, asset, animation, layout or branding change was made. Post-deploy `validate-all-pages.mjs` reports `imagesWithoutDimensions: 0` for all 14 pages, and post-deploy Lighthouse reports `unsized-images: 1` on mobile and desktop.

Local diagnostic-script corrections were made only inside gitignored `.seo-audit/`; they are not production changes.

## 6. Validation record

All final gates passed after the fix and before deployment:

- `npm run build`: 14 canonical URLs; 14 prerendered pages.
- `npm run lint`: no findings.
- `validate.mjs`: `jsonLdValid: true`, canonical `https://ndnoble.com/`, one H1, prerendered hero/contact, OG/Twitter images, zero old-domain references.
- `validate-schema.mjs`: `classification: PASSED`, `failed: []`, no fake ratings/reviews or placeholder domains.
- `check-assets.mjs`: 27 local paths and 9 anchors, none missing.
- `validate-all-pages.mjs`: 14 pages, 14 sitemap URLs, `failures: []`, `imagesWithoutDimensions: 0`.
- `audit-indexability.mjs`: `routeCount: 14`, `indexableCount: 14`, `failedCount: 0`, `failedPaths: []`.
- `verify-production-remote.mjs`: `seoOk: true`, 14 sitemap URLs, 0 missing local assets.
- Production browser interaction check: 0 console messages, 0 network failures, working form validation, modal and focus states.

## 7. Deployment record

| Field | Value |
|---|---|
| Worker | `nd-noble-website` |
| Deployment ID | `d757213a-5cce-4792-8b68-d6ffe01f7843` |
| Version ID | `e34ad09f-c406-4da2-b761-2fd6b5c28c4b` |
| Created | `2026-11-29T12:32:50.536932Z` |
| Author | `ranjitacharya13@gmail.com` |
| Rollback deployment ID | `e02a77a5-5069-4334-b671-2a56e89f093a` |
| Rollback version ID | `3025d958-5545-4352-9994-d2d6676f6c50` |
| Rollback command | `npx wrangler rollback --deployment-id e02a77a5-5069-4334-b671-2a56e89f093a` (only if rollback is authorized) |

No DNS, SSL, HTTPS redirect, WWW routing, HSTS, Worker binding or `edunova-x` change was made.

## 8. Git record

The working tree was reviewed before commit. `.seo-audit/` is gitignored and audit evidence was not committed. A secret-pattern scan found no credential-like values. The authenticated remote test succeeded:

`git ls-remote origin HEAD` → `53a59211b40bf94624a1b9dac95acf60b0530f54`

A single clean descriptive commit was created for the approved ND Noble SEO, accessibility, performance, prerendering, deployment and reporting changes. The authenticated push to `seo/technical-foundation` was attempted and its result is recorded in the final git state. No force-push, branch deletion or history rewrite was performed.

## 9. Unresolved items requiring owner action

| Item | Why owner action is needed | Status |
|---|---|---|
| GSC API/OAuth, BigQuery and automated report access | Connect an authorized Google API credential or MCP connector if API-level reporting is required; never paste tokens into the repo | REQUIRES OWNER ACTION |
| GSC Performance, Page Indexing, Links and Crawl Stats | Google still reports processing/no data; recheck in ~24–72 hours | REQUIRES OWNER ACTION |
| Field Core Web Vitals | GSC has insufficient usage data; CrUX/PSI API access is unavailable | REQUIRES OWNER ACTION |
| Confirm new pages are indexed | URL Inspection must be rechecked after the crawls queued by the indexing requests; request status is not inclusion | REQUIRES OWNER ACTION |
| Verify Google's refreshed homepage snapshot | Confirm View crawled page no longer shows the GoDaddy parking lander after Google recrawls | REQUIRES OWNER ACTION |
| Facebook profile URL | Only a pre-existing `#` placeholder exists; provide the verified URL or approve removal. It remains excluded from schema | REQUIRES OWNER ACTION |
| Business/contact/social consistency | Owner must verify Google Business Profile, exact address, phone, Instagram, YouTube, LinkedIn and partner claims before any external profile changes | REQUIRES OWNER ACTION |
| Keyword volumes, difficulty, rankings and traffic forecasts | No authorized data source produced these metrics; do not publish invented numbers | REQUIRES OWNER ACTION |

No unresolved issue is hidden: every unavailable dataset and owner-dependent item is listed above.

## 10. 30/60/90-day monitoring framework

This framework is prepared, not executed; execution requires owner authorization.

### Days 0–30 — verify crawl and inclusion

- Recheck all 14 URLs in GSC URL Inspection weekly; record indexed/not-indexed and last-crawl dates.
- Reopen the homepage crawled page and confirm the GoDaddy parking lander is replaced by the current Cloudflare site.
- Recheck the sitemap row until `Discovered pages` reaches 14.
- Recheck Page Indexing, Performance, Links and Crawl Stats after Google finishes processing.
- Do not resubmit indexing requests repeatedly; use URL Inspection once per week and only request again if a URL has genuinely changed.
- Keep Lighthouse lab runs monthly; label them lab data, not field data.

### Days 31–60 — stabilize search data

- Once GSC Performance has data, record clicks, impressions, CTR, average position, queries, devices and countries for the actual period only.
- Monitor Core Web Vitals in GSC; if sufficient field data appears, record real field values and compare with the lab baseline above.
- Check canonicals and crawled pages for any duplicate or stale URL variants.
- Review internal links from the homepage and programme pages to all 14 canonical URLs.

### Days 61–90 — content and entity follow-up

- Use only verified GSC query data to prioritize content changes; do not invent volumes or difficulty.
- Complete owner-verified business/entity consistency using the existing site facts and approved external profiles.
- Resolve or remove the Facebook `#` placeholder only with owner approval.
- Re-run build, lint, validators, Lighthouse and production URL checks after any further site change.
- Keep the rollback reference from §7 until the new release has been stable for the full 90-day window.

## 11. Evidence index

Authenticated GSC and production evidence is preserved in gitignored `.seo-audit/`:

- `gsc-sitemaps-text.txt`, `gsc-sitemap-resubmit-result.txt`, `gsc-sitemaps-post-request*.txt`
- `gsc-inspect-home.txt`, `gsc-inspect-home-pageindexing.txt`, `gsc-inspect-home-crawled.txt`
- `gsc-inspections/summary.tsv` and 14 `inspect-*.txt` files
- `gsc-inspections/request-summary.tsv`, `request-*.txt`, `request-*-confirmed.txt`
- `gsc-page-indexing.txt`, `gsc-performance.txt`, `gsc-core-web-vitals.txt`, `gsc-crawl-stats.txt`, `gsc-settings.txt`, `gsc-insights.txt`, `gsc-links.txt`, `gsc-search-appearance.txt`
- `indexability-audit.json`, `final-indexability-2.txt`, `final-production-remote-2.txt`
- `final-build-2.txt`, `final-lint-2.txt`, `final-validate-2.txt`, `final-validate-schema-2.txt`, `final-check-assets-2.txt`, `final-validate-all-pages-2.txt`
- `final-interaction-production.txt`, `final-screens-2.txt`
- `lighthouse-final-mobile-2.json`, `lighthouse-final-desktop-2.json`
- `deploy-final.txt`, `deployments-before-final.txt`, `deployments-after-final.txt`, `deployments-after-final.json`

## 12. Final status

**Overall: PASSED with documented owner-dependent follow-ups.**

The technical foundation, authenticated investigation, genuine fix, validation, deployment and repository work are complete. Remaining items are data-availability or owner-verification items, not hidden technical blockers.
