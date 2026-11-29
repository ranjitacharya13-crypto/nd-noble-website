# ND Noble — SEO, Performance, and Deployment Status

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production domain: `https://ndnoble.com/`  
Canonical domain: `https://ndnoble.com/` only  
Worker: `nd-noble-website`  
Status: **SEO implementation deployed and verified; GSC, field data, and external profile actions remain owner-gated or blocked**

> **Indexability audit (2026-11-29):** All 14 live URLs passed a fresh production audit: `indexableCount: 14`, `failedCount: 0`, `failedPaths: []`. The sitemap is valid with 14 unique canonical URLs and matches `public/`, `dist/` and the generator. Authenticated GSC access confirmed the `14 vs 1` cause: Google's indexed homepage snapshot is an old GoDaddy parking page crawled `5 Nov 2026, 21:58:11`, none of the 13 subpages are known to Google, and no referring sitemap is detected. Field data is unavailable (GSC reports insufficient usage data). A genuine Lighthouse image-dimension defect was then fixed and deployed as `e02a77a5-5069-4334-b671-2a56e89f093a` / `3025d958-5545-4352-9994-d2d6676f6c50`. The current release is the 30-day growth content deployment `d757213a-5cce-4792-8b68-d6ffe01f7843` / `e34ad09f-c406-4da2-b761-2fd6b5c28c4b`, with the image-dimension release as rollback reference. Evidence and exact actions: `ND_NOBLE_30_DAY_GROWTH_TRACKER.md` and `ND_NOBLE_ZERO_BLOCKER_FINAL_REPORT.md`.

This is the current consolidated status report. Earlier approval-gated plan documents are historical. Current role-specific reports:

- `ND_NOBLE_INDEXABILITY_AUDIT.md`
- `ND_NOBLE_TECHNICAL_SEO_REPORT.md`
- `ND_NOBLE_KEYWORD_STRATEGY.md`
- `ND_NOBLE_CONTENT_STRATEGY.md`
- `ND_NOBLE_PERFORMANCE_REPORT.md`
- `ND_NOBLE_DEPLOYMENT_REPORT.md`
- `ND_NOBLE_90_DAY_ROADMAP.md`
- `ENGINEERING_CHANGELOG.md`
- `ACCESSIBILITY_AUDIT.md`
- `VISUAL_REGRESSION_REPORT.md`
- `CLOUDFLARE_DEPLOYMENT_REPORT.md`
- `GOOGLE_SEARCH_CONSOLE_RECOVERY.md`
- `GOOGLE_SEARCH_VISIBILITY_PLAN.md`
- `ND_NOBLE_GOOGLE_VISIBILITY_MASTER_REPORT.md`

## 1. Current production release

| Item | Value |
|---|---|
| Deployment date | `2026-11-29T10:39:13.072955Z` (16:09:13 IST) |
| Deployment ID | `a4d46ead-7bfc-4c58-88ab-23ff94117b9a` |
| Version ID | `b9288318-7601-468c-a4ac-f3ea4d62fdcd` |
| Source | `wrangler` |
| Strategy | 100% of one version |
| Command | `npx wrangler deploy --config wrangler.jsonc` |
| Worker | `nd-noble-website` |
| Config | `wrangler.jsonc`; bindings unchanged |
| Output | `dist/` |
| Previous production release | Deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`, version `741afa0b-c367-4418-ba28-a45fbda2a4b4` |
| Result | PASSED |

Wrangler read 51 files from `dist/`, uploaded 17 new/modified assets, reported 15 already uploaded, and completed successfully. Evidence: `.seo-audit/deployments-seo-rollout.json`.

## 2. What was implemented

| Area | Implementation |
|---|---|
| Routes | Home + eight programme pages + five insight pages |
| Prerendering | One `index.html` per route with route-specific head metadata and canonical JSON-LD |
| Sitemap | Generated from the route map; 14 canonical URLs |
| Robots | Allows all and points to `https://ndnoble.com/sitemap.xml` |
| Metadata | New homepage title/description/OG/Twitter, `og:locale en_IN`, 14 unique page metadata sets |
| Brand/schema | Primary `ND-NOBLE`; alternates `ND Noble`, `ND—NOBLE`; contact/address/social/founder values centralized |
| Programme schema | Organization + WebSite + WebPage + BreadcrumbList + Service |
| Insight schema | Organization + WebSite + WebPage + BreadcrumbList + Article; no invented dates or authors |
| Internal links | Programme cards, expertise pathways, news cards, related pages and `/#contact` CTAs |
| Insight conversion | Five JS-only modal items now have crawlable article URLs and real `href` links |
| Images | Source-derived `width`/`height` passed to `ImageReveal`; no non-date `<time>` markup |
| Performance | Hero text visible earlier; intro curtain shortened; video `preload="metadata"` |
| Accessibility | Decorative footer wordmark marked `aria-hidden`; gold CTA label background made explicit |

`Trending Tech Savvy` remains homepage-only. No fake reviews, ratings, testimonials, statistics, awards, prices, durations, backlinks, doorway pages, or duplicate service pages were added.

## 3. Pre-deployment validation

| Check | Result | Classification |
|---|---|---|
| `npm run build` | 2,601 modules; 14 URLs in sitemap; all 14 routes prerendered; known >500 kB chunk warning | PASSED with warning |
| `npm run lint` | No errors or warnings | PASSED |
| `.seo-audit/validate.mjs` | Valid JSON-LD, canonical, H1, prerendered hero/contact, OG/Twitter image, 0 old-domain references | PASSED |
| `.seo-audit/validate-schema.mjs` | All source cross-checks passed; Facebook placeholder excluded | PASSED |
| `.seo-audit/check-assets.mjs` | 27 local paths, 0 missing; 9 anchors, 0 missing | PASSED |
| `.seo-audit/validate-all-pages.mjs` | 14 pages, 14 sitemap URLs, 0 failures | PASSED |
| Sitemap XML | Valid `urlset`, 14 `<url>` entries | PASSED |
| Wrangler dry run | No bindings; exit before deploy | PASSED |

Evidence files are in the gitignored `.seo-audit/` directory: `build-seo-rollout.txt`, `lint-seo-rollout.txt`, `validate-seo-rollout.json`, `validate-schema-seo-rollout.json`, `check-assets-seo-rollout.json`, `validate-all-pages-seo-rollout.json`.

## 4. Live production verification

| Check | Result | Classification |
|---|---|---|
| 14 canonical URLs | All HTTP 200 | PASSED |
| Titles | Unique and route-specific on all 14 pages | PASSED |
| Canonicals | Self-referencing `https://ndnoble.com/...` on all 14 pages | PASSED |
| H1 | Exactly one per page | PASSED |
| JSON-LD | Expected graph types parsed on all pages | PASSED |
| Sitemap | Live hash matches `dist/sitemap.xml`; 14 URLs | PASSED |
| Robots | HTTP 200, correct sitemap line | PASSED |
| Asset references | Live matches local build | PASSED |
| Security headers | `nosniff`, referrer policy, `SAMEORIGIN`, Permissions-Policy | PASSED |
| Production noindex | `X-Robots-Tag` absent on sampled URLs | PASSED |
| Hashed asset caching | Immutable one-year cache present | PASSED |
| DNS/SSL/redirect/WWW/HSTS/bindings/edunova-x | Unchanged by this rollout | PASSED for scope compliance |

Evidence: `.seo-audit/production-rollout-verification.txt`.

## 5. Performance

Single-run Lighthouse lab samples:

| Sample | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Production before rollout | 71 | 96 | 100 | 100 | 2.8 s | 6.9 s | 0 | 90 ms |
| Production after rollout | 80 | 96 | 100 | 100 | 3.1 s | 3.1 s | 0 | 310 ms |
| Local final build | 89 | 96 | 100 | 100 | 2.4 s | 3.2 s | 0.003 | 50 ms |
| Programme-page sample | 91 | 95 | 100 | 100 | — | 2.9 s | 0 | 50 ms |

LCP improved directionally. FCP and TBT worsened in the single production-after sample, so no blanket improvement is claimed. These are lab results, not field Core Web Vitals. See `ND_NOBLE_PERFORMANCE_REPORT.md`.

## 6. Visual, browser, and accessibility QA

| Check | Result | Classification |
|---|---|---|
| Structural/design preservation in source | Brand, colors, fonts, layout, images, interactions and forms retained | PASSED |
| Desktop/mobile HTTP and render checks | Completed on local preview and production URLs | PASSED |
| Automated browser console/hydration/interaction suite | Last full suite was on the previous release; not re-run after this rollout | NOT TESTED for current code |
| Pixel-exact visual parity after timing changes | Animated frame variance prevents pixel-exact certification | NOT TESTED |
| Lighthouse accessibility | 95–96; remaining contrast findings require design approval | PASSED partially; design-gated |
| Field Core Web Vitals | No authorized field data | NOT TESTED |

## 7. Cloudflare state

- Existing production binding and Worker architecture unchanged.
- Previously owner-applied Always Use HTTPS and WWW-to-apex 301 remain in force; this rollout did not touch them.
- No DNS, SSL, certificate, redirect rule, HSTS, route, binding or `edunova-x` mutation by the agent.
- Direct Cloudflare REST reads of zone settings/rules remain BLOCKED by token permissions; externally observable behavior was verified.

## 8. Google and external platforms

| Item | Status |
|---|---|
| GSC Domain property | Owner previously reported verified through Cloudflare |
| Old sitemap status | Owner previously reported `Couldn't fetch` and 0 discovered pages before this rollout |
| Current site-side sitemap | PASSED; 14 URLs, valid XML, correct robots reference |
| GSC Last read / resubmission | REQUIRES OWNER ACTION; resubmit once only if stale |
| URL Inspection / indexing | BLOCKED / REQUIRES OWNER ACTION |
| Impressions, clicks, CTR, position, crawl errors | BLOCKED / NOT TESTED |
| Field Core Web Vitals | NOT TESTED |
| GBP / company LinkedIn / Facebook / branded mailbox / profile ownership | REQUIRES OWNER ACTION |

No indexing, ranking, traffic, CTR, conversion, or field-CWV improvement is claimed.

## 9. Working tree

Modified tracked files include `.gitignore`, `index.html`, `package.json`, `package-lock.json`, `src/App.jsx`, `src/main.jsx`, and multiple components in `src/components/`.

New untracked files include `src/data/content.js`, `src/data/routes.js`, `src/lib/seo.js`, `src/pages/`, `PageShell.jsx`, `PageBreadcrumb.jsx`, `ScrollProgress.jsx`, `scripts/`, `public/robots.txt`, `public/sitemap.xml`, `public/_headers`, `wrangler.jsonc`, and all current reports.

`.seo-audit/` is gitignored. No commit, push, or destructive Git command was performed.

## 10. Rollback

Requires separate authorization:

1. Record current version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`.
2. Restore affected source files and remove new route/page/content files if a full code rollback is needed.
3. Rebuild and re-run all validators.
4. Redeploy prior version `741afa0b-c367-4418-ba28-a45fbda2a4b4` / deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`.
5. Do not alter DNS, SSL, HTTPS redirects, WWW routing, HSTS, Worker bindings or `edunova-x`.

No rollback was performed.

## 11. Exact next actions

| Order | Action | Classification |
|---|---|---|
| 1 | Owner checks GSC sitemap Last read and resubmits once if stale. | REQUIRES OWNER ACTION |
| 2 | Owner runs URL Inspection on the homepage and a sample of new URLs. | REQUIRES OWNER ACTION |
| 3 | Owner verifies business email/phone/location and official Instagram/YouTube control. | REQUIRES OWNER ACTION |
| 4 | Owner supplies a verified Facebook URL or instructs removal of `#`. | REQUIRES OWNER ACTION |
| 5 | Owner confirms company LinkedIn / GBP existence and ownership; no duplicates. | REQUIRES OWNER ACTION |
| 6 | Agent maps real GSC queries to the 14 canonical URLs once data is shared. | NOT TESTED; data required |
| 7 | Repeat production Lighthouse runs before interpreting performance stability. | NOT TESTED |
| 8 | Run one performance or contrast experiment at a time only with design and deploy approval. | REQUIRES APPROVAL |

## 12. Final classification

| Area | Classification |
|---|---|
| Authorized implementation and deployment | PASSED |
| Build, lint, schema, links, sitemap | PASSED |
| Live route/metadata/header verification | PASSED |
| Scope compliance | PASSED |
| Cloudflare direct zone reads | BLOCKED |
| GSC account actions and metrics | BLOCKED / REQUIRES OWNER ACTION |
| Indexing, ranking, traffic, CTR, conversion | NOT TESTED |
| Field Core Web Vitals | NOT TESTED |
| Current full browser interaction suite | NOT TESTED |
| Pixel-exact visual parity | NOT TESTED |
| Owner business/profile facts | REQUIRES OWNER ACTION |
| Commit / push / destructive Git action | NOT PERFORMED |
