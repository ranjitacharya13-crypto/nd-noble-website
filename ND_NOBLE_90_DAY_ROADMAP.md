# ND Noble — 90-Day SEO Roadmap

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Baseline release: deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`

This roadmap starts after the implemented 14-URL crawl architecture is live. It is a measurement and authority-building plan, not a ranking or traffic guarantee.

## Days 0–7 — Confirm foundations

| Action | Owner / agent | Success criterion | Classification |
|---|---|---|---|
| Check GSC sitemap Last read; resubmit `https://ndnoble.com/sitemap.xml` once if stale | Owner | Sitemap status Success; discovered pages advance toward 14 | REQUIRES OWNER ACTION |
| Run URL Inspection on homepage and at least two new URLs | Owner | Clean live test; no blocking canonical/indexing issue | REQUIRES OWNER ACTION |
| Confirm business email, phone, location, Instagram, YouTube and Facebook URL/removal | Owner | Written verified values or instruction to remove | REQUIRES OWNER ACTION |
| Check whether company LinkedIn and GBP already exist | Owner | Ownership/existence confirmed; no duplicate created | REQUIRES OWNER ACTION |
| Keep DNS/SSL/redirect/HSTS/bindings unchanged | Agent and owner | No configuration drift | PASSED for current state |

## Days 8–30 — Verify discovery

| Action | Owner / agent | Success criterion | Classification |
|---|---|---|---|
| Monitor Pages report for the 14 canonical URLs | Owner | Expected URLs discovered; unexpected variants identified | REQUIRES OWNER ACTION |
| Review Coverage/Indexing issues | Owner | No canonical conflicts, blocked resources or 404s from the rollout | REQUIRES OWNER ACTION |
| Confirm internal links are followed in crawl | Agent can inspect source; owner checks GSC | Programme and insight URLs appear in crawl data | PASSED for source; GSC NOT TESTED |
| Re-run site validators after any content edit | Agent | Build, lint, schema, all-page validators pass | PASSED for current build |
| Do not repeatedly request indexing | Owner | Requests limited to genuine fixes | REQUIRES OWNER ACTION |

## Days 31–60 — Refine from real queries

| Action | Owner / agent | Success criterion | Classification |
|---|---|---|---|
| Export GSC queries, impressions, CTR and average position | Owner | Authorized data available to agent or shared safely | BLOCKED until owner provides data |
| Map real queries to existing canonical pages | Agent | Query-to-page decisions recorded in keyword strategy | NOT TESTED; requires data |
| Update one page at a time where real query evidence supports it | Agent, with approval | Validators and visual QA pass; no duplicate intent added | REQUIRES APPROVAL |
| Strengthen internal links from high-impression pages | Agent, with approval | Related programme/insight links added without sitewide keyword stuffing | REQUIRES APPROVAL |
| Owner-managed profile consistency | Owner | Verified profiles use the same brand/contact facts; no fake listings | REQUIRES OWNER ACTION |

## Days 61–90 — Authority and performance

| Action | Owner / agent | Success criterion | Classification |
|---|---|---|---|
| Review field Core Web Vitals in GSC/CrUX if available | Owner | Real-device data, not just Lighthouse | NOT TESTED |
| If needed, run one performance experiment at a time | Agent, with design/deploy approval | Matched desktop/mobile visual QA; before/after lab comparison | REQUIRES APPROVAL |
| Pursue genuine mentions or partnerships only | Owner | Real, permission-based references; no paid/fake links | REQUIRES OWNER ACTION |
| Review content gaps from actual queries | Agent + owner | New page only if unique, verified and non-duplicate | REQUIRES APPROVAL |
| Produce a 90-day measurement summary | Agent once data exists | Clear PASSED / FAILED / BLOCKED / NOT TESTED statuses | NOT TESTED yet |

## Guardrails for all 90 days

- Production/canonical remains `https://ndnoble.com/` only.
- Never modify DNS, SSL, HTTPS redirects, WWW routing, HSTS, Worker bindings or `edunova-x` without separate explicit authorization.
- No fake reviews, testimonials, customers, awards, credentials, statistics, backlinks or doorway pages.
- No invented keyword volumes, rankings, traffic or CTR.
- No commit/push unless separately instructed.
- No repeated indexing requests after a clean live test.
- Keep the existing visual identity, interactions, form behavior and business facts.

## Classification

| Area | Classification |
|---|---|
| Implemented technical foundation | PASSED |
| GSC verification/indexing | REQUIRES OWNER ACTION / BLOCKED for agent |
| Real query data | NOT TESTED |
| Field Core Web Vitals | NOT TESTED |
| External authority actions | REQUIRES OWNER ACTION |
| Ranking/traffic guarantee | Not offered |
