# ND Noble — Deployment Report

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production domain: `https://ndnoble.com/`  
Worker: `nd-noble-website`  
Config: `wrangler.jsonc` (unchanged bindings)

> **Current status (2026-11-29):** The latest scoped release is Worker version `12e5fae1-522d-46dc-800c-88654f2ca2a7`, created `2026-11-29T13:56:19.689Z`, with `936bfc37-da7f-4acb-9cd5-70ebd478aa2c` as the rollback reference. All 14 production URLs still pass the indexability, canonical, robots, prerendering, internal-link and structured-data checks. The release removes the unverified Facebook placeholder link; no external profile was changed.

## 1. Authorization and scope

The SEO implementation was authorized for ordinary reversible code/content changes and conditional deployment to the existing `nd-noble-website` Worker. No DNS, SSL, HTTPS redirect, WWW routing, HSTS, Worker binding, `edunova-x`, Google account, external profile, commit or push action was performed.

## 2. Pre-deployment gates

| Gate | Result |
|---|---|
| Build | PASSED; 14 routes prerendered; 14 sitemap URLs generated |
| Lint | PASSED with no warnings |
| Homepage metadata/schema validator | PASSED |
| Centralized business schema validator | PASSED |
| Asset/anchor validator | PASSED; 0 missing |
| All-page validator | PASSED; 0 failures |
| Sitemap XML | PASSED; valid `urlset` with 14 URLs |
| Wrangler dry run | PASSED; 51 files read from `dist/`, no bindings, exit before deploy |
| Wrangler authentication | Verified OAuth login to the existing account with Workers write scope |

## 3. Deployment executed

| Field | Value |
|---|---|
| Command | `npx wrangler deploy --config wrangler.jsonc` |
| Deployment ID | `a4d46ead-7bfc-4c58-88ab-23ff94117b9a` |
| Version ID | `b9288318-7601-468c-a4ac-f3ea4d62fdcd` |
| Created | `2026-11-29T10:39:13.072955Z` (16:09:13 IST) |
| Source | `wrangler` |
| Strategy | 100% of one version |
| Asset files read | 51 from `dist/` |
| New/modified assets uploaded | 17 |
| Already uploaded | 15 |
| Total upload size | 0.31 KiB / 0.22 KiB gzip for the Worker script; uploaded static assets listed by Wrangler included `/index.html`, all 13 new programme/insight `index.html` files, `/sitemap.xml`, `/assets/index-x7gEdWBb.js` and `/assets/index-7Og9pba8.css` |
| Result | PASSED |

Evidence: `.seo-audit/deployments-seo-rollout.json`.

The previous production release was deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`, version `741afa0b-c367-4418-ba28-a45fbda2a4b4`.

## 4. Post-deployment verification

| Check | Result | Classification |
|---|---|---|
| Homepage | HTTP 200; correct title, canonical, H1 and graph | PASSED |
| Eight programme URLs | All HTTP 200; unique self-canonicals and one H1 each | PASSED |
| Five insight URLs | All HTTP 200; unique self-canonicals and one H1 each | PASSED |
| Sitemap | HTTP 200, `application/xml`; live hash matches `dist/sitemap.xml`; 14 URLs | PASSED |
| Robots | HTTP 200, `text/plain`; canonical sitemap line present | PASSED |
| Live/local asset match | `/assets/index-7Og9pba8.css` and `/assets/index-x7gEdWBb.js` match local build | PASSED |
| Security headers | `nosniff`, `strict-origin-when-cross-origin`, `SAMEORIGIN`, restrictive Permissions-Policy on sampled pages | PASSED |
| Production noindex | `X-Robots-Tag` absent | PASSED |
| Hashed asset cache | `public, max-age=31536000, immutable` | PASSED |
| Cloudflare configuration | No zone, DNS, SSL, redirect, route, binding or HSTS mutation by agent | PASSED |
| Lighthouse after release | Performance 80, Accessibility 96, Best Practices 100, SEO 100; LCP 3.1 s, CLS 0 | PASSED as single lab sample |
| GSC indexing / metrics | No authorized access | BLOCKED / NOT TESTED |

Evidence: `.seo-audit/production-rollout-verification.txt`, `lighthouse-production-after-seo-rollout.json`.

## 5. Observed domain behavior

The previously owner-applied canonical configuration remains in force: apex-only canonical target, Always Use HTTPS and a single WWW-to-apex 301. This rollout did not alter that behavior. No new domain or placeholder domain was introduced.

## 6. Rollback plan

Rollback requires separate authorization and must be reversible:

1. Record the current version ID `b9288318-7601-468c-a4ac-f3ea4d62fdcd`.
2. Restore source files/diffs and remove the new route/page/content files if a full code rollback is required.
3. Rebuild and re-run all validators.
4. Redeploy prior deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0` / version `741afa0b-c367-4418-ba28-a45fbda2a4b4`, or an earlier reviewed version only with explicit instruction.
5. Do not modify DNS, SSL, HTTPS redirects, WWW routing, HSTS, bindings or `edunova-x`.

No rollback was performed.

## 7. Repository state

The deployment source and documentation are committed and pushed on `seo/technical-foundation`. `.seo-audit/` is gitignored. No destructive Git command was used.

## 8. Classification

| Area | Classification |
|---|---|
| Authorized deployment | PASSED |
| Pre-deployment gates | PASSED |
| Live route and metadata verification | PASSED |
| Sitemap/robots/header verification | PASSED |
| Scope compliance | PASSED |
| GSC actions and field data | BLOCKED / NOT TESTED |
| Commit / push / rollback | Commit/push completed; rollback not performed |

## 8. Current scoped release addendum — 2026-11-29

The latest release removes the visible unverified Facebook `#` placeholder from the contact UI. It does not add a Facebook profile or modify external accounts.

| Field | Value |
|---|---|
| Current version | `12e5fae1-522d-46dc-800c-88654f2ca2a7` |
| Created | `2026-11-29T13:56:19.689Z` |
| Previous version / rollback reference | `936bfc37-da7f-4acb-9cd5-70ebd478aa2c` |
| Build/lint/validators | Passed |
| Live remote verification | `seoOk: true`; homepage, robots, sitemap and favicon HTTP 200 |
| Indexability | `14/14`, zero failures |
| Git state | Commit and push completed after documentation update |
