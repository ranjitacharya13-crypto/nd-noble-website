# ND Noble — Google Search Visibility Plan

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Status: plan/access record. The owner has since reported the GSC Domain property verified, and the site now serves a 14-URL sitemap. The agent still has no Google account access; no agent-side submission, indexing request, ranking or traffic claim exists. Current status is in `SEO_DEPLOYMENT_STATUS.md` and `ND_NOBLE_90_DAY_ROADMAP.md`.

## 1. Current access reality

| Item | State |
|---|---|
| Google Search Console connector / integration | Not available |
| Google OAuth / service-account credentials | Not configured |
| GSC property | Not created or verified |
| Sitemap submission | Not performed |
| URL Inspection | Not performed |
| Indexing request | Not performed |
| Impressions / clicks / CTR / position | Unavailable |
| Crawl errors / coverage | Unavailable |
| Field Core Web Vitals / CrUX | Unavailable |
| Google Business Profile | No authorized access; no listing changed |
| Social profile management | No authorized access; no post or edit made |

Sitemap submission is not indexing. Indexing is not ranking. Google controls crawling, indexing, and ranking.

## 1a. Post-production Search Console setup status

Inspection date: 2026-11-29. No Google account or profile was accessed or modified by the agent.

| Check | Result |
|---|---|
| Production site reachable for verification | PASSED; `https://ndnoble.com/` is HTTP 200 with canonical `https://ndnoble.com/` |
| Existing GSC connector / integration | BLOCKED; none available in this workspace |
| Google OAuth / service-account credentials | BLOCKED; no `gcloud` CLI, application-default credentials, workspace credential file, or Google config file found |
| Existing verified GSC property | Owner reports Domain property `ndnoble.com`, verified through Cloudflare; agent cannot enumerate it |
| DNS TXT verification record on apex | Owner-reported verification; agent cannot read apex TXT through the current Cloudflare token |
| Sitemap submission | Owner reports `https://ndnoble.com/sitemap.xml` submitted; GSC status `Couldn't fetch`, 0 discovered pages |
| URL Inspection | BLOCKED; not performed by agent |
| Indexing / coverage / crawl / field CWV data | NOT TESTED; no authorized data source |

### Domain verification status

The Domain property `ndnoble.com` is already verified through Cloudflare according to the owner. No verification record was created, read, removed, or invented by the agent. The workflow below is retained only as a reference if verification ever needs to be repeated.

1. Sign in to Google Search Console with the account that owns or manages `ndnoble.com`.
2. Use a **Domain property** for `ndnoble.com`, not only a URL-prefix property.
3. Google supplies the exact TXT host and value; it must be copied verbatim. No verification value is invented in this report.
4. In Cloudflare DNS, create the TXT record at the apex name shown by Google, paste the exact value, and leave proxying off for TXT records. This requires explicit approval and is not part of the current task.
5. Wait for propagation, then select **Verify**. Only Google can confirm ownership.

### Sitemap submission — recovery in progress

The submitted sitemap currently shows `Couldn't fetch`. Full live diagnostics found no current site-side defect: the sitemap returns 200 `application/xml` with valid XML and a body identical to `public/` and `dist/` for all host/protocol variants and browser/Googlebot user agents. See `GOOGLE_SEARCH_CONSOLE_RECOVERY.md` for the root-cause report and the owner-guided steps.

1. Open `https://search.google.com/search-console/sitemaps` for the verified Domain property.
2. Record Status, Last read, and Discovered URLs for `https://ndnoble.com/sitemap.xml`.
3. If the status is stale, resubmit the canonical URL **once** and wait 24–72 hours.
4. Success criterion: status Success, Last read advanced, one discovered URL `https://ndnoble.com/`.
5. Do not claim indexing from submission alone.

Evidence that the sitemap is ready: `GOOGLE_SEARCH_CONSOLE_RECOVERY.md`, `.seo-audit/sitemap-diagnostics.json`, `.seo-audit/validate-sitemap-local.json`.

### Homepage URL Inspection — prepare only

1. Run URL Inspection for `https://ndnoble.com/`.
2. Confirm Google can fetch the prerendered HTML and that the rendered page shows the hero/contact content.
3. Confirm the detected canonical is `https://ndnoble.com/`.
4. Confirm no `noindex` from meta tags or HTTP headers.
5. Use **Request Indexing** only if Google reports the URL is not indexed and the page is otherwise clean. Acceptance of a request is not a guarantee of indexing.

### Indexing checks to perform after access exists

| Check | What to record |
|---|---|
| Page Indexing | Homepage status and any exclusion reason |
| Sitemap report | Success/errors and one discovered URL |
| Crawl Stats | Googlebot response codes and fetch failures |
| robots.txt | `Allow: /` and canonical sitemap line |
| Core Web Vitals | Field data only when Google has enough traffic; lab Lighthouse is not a substitute |
| Queries / Pages | Branded versus non-branded impressions, clicks, CTR, and position trend |

## 2. Prerequisites before measurement

1. Authorized production deployment was completed on 2026-11-29.
2. Verified: `https://ndnoble.com/` serves the new canonical and sitemap.
3. Have the account owner verify a GSC domain property for `ndnoble.com`.
4. Confirm HTTP/HTTPS and apex/WWW behavior with the Cloudflare owner.
5. Supply authorized access to any Google Business Profile or social account that should be reviewed. No profile will be created or edited without confirmed ownership.

## 3. Search Console work plan

| Step | Action | Success criterion |
|---|---|---|
| 1 | Verify domain property | GSC shows verified ownership |
| 2 | Submit `https://ndnoble.com/sitemap.xml` | Sitemap status shows success and one discovered URL |
| 3 | URL Inspect homepage | Google can fetch the prerendered HTML |
| 4 | Request indexing only if needed | Request is accepted; no claim that indexing is guaranteed |
| 5 | monitor Page Indexing | Homepage status becomes indexed or exclusion reason is understood |
| 6 | Review Crawl Stats | Googlebot requests complete without repeated failures |
| 7 | Review Core Web Vitals | Lab metrics are compared with field data when enough traffic exists |

## 4. What to monitor after data exists

| Metric | Interpretation |
|---|---|
| Branded impressions | Demand for `ND-NOBLE` / `ND Noble` and variants |
| Non-branded impressions | Demand for service/category terms |
| Queries and clicks | Which language buyers actually use |
| CTR and average position | Visibility trend, not a guarantee of first position |
| Indexed pages | Whether new programme URLs are discovered |
| Sitemap errors | Technical crawl issues |
| Field CWV | Real-user experience versus lab Lighthouse results |

Reporting cadence recommendation: weekly for the first 8 weeks after production deployment and verified GSC access, then monthly. No automation will be created until an authorized data source exists.

## 5. Brand-visibility actions requiring owner decisions

Public research found that the brand name is ambiguous against larger “Noble” entities. The following actions are recommended but require owner approval and verified access:

1. Use `ND-NOBLE` consistently in the site title, headings, structured data, and external profiles.
2. Keep `Coimbatore, Tamil Nadu, India` as the only location claim because it is published on the site and founder profile.
3. Replace the Facebook `#` link only with a verified profile URL, or remove it.
4. Consider a LinkedIn Company page only if the owner confirms they can maintain it; the existing verified public profile is personal.
5. Do not invent a street address, business hours, ratings, reviews, client counts, or service areas.
6. Use partner cross-links only with permission from the named partners.

## 6. Content actions for visibility

These are additive and must preserve the existing single-page design:

1. Create crawlable programme URLs for the eight programmes already named on the site.
2. Add audience hubs for individuals, students/educators, and organizations.
3. Add substantive articles answering real buyer questions using only verified expertise.
4. Add programme FAQs covering real logistics and the meaning of the existing Certificate of Completion.
5. Use descriptive internal anchor text and a single clear enquiry CTA.

No content is published in this session.

## 6a. Branded search visibility strategy

Public research date: 2026-11-29. This is read-only research from the live site and public search results. It does not report ND Noble's own rank, traffic, impressions, or GSC data.

### Verified business identity and services

The live site and public profiles consistently support these facts:

| Fact | Verified source |
|---|---|
| Brand: `ND—NOBLE` / `ND Noble`; descriptor `An Expert Pinnacle Consultancy` | Live site title, headings, structured data |
| Location: Coimbatore, Tamil Nadu, India | Live site content and public Facebook/LinkedIn results |
| Founder / principal consultant: Nelson Dcruz | Public LinkedIn and Facebook results; live founder section |
| Core services: Corporate Life Skills, Trending Tech Savvy, Outbound & Adventure | `src/data/site.js`, live site |
| Evidence themes: resume building, communication skills, faculty development, creative learning, community/CSR | Live site news section |
| Named partners: Deltafy, Bodhi Training Hub, Empower India HR, Grammar Box English Hub, SECFORGTEK SOLUTIONS | Live site partners section |

No street address, business hours, ratings, reviews, client count beyond the site's existing claims, or service area was added from external guesses.

### Branded search reality

Public results show the brand name is ambiguous against larger and unrelated “Noble” entities, including Barnes & Noble, Noble Denton, Noble computer institutes, and ND Noble kava products. The strongest genuine brand signals found were:

- Facebook: `Nd-Noble - Corporate Coaching & Consultancy | Coimbatore`
- LinkedIn: a personal profile for Nelson Dcruz with `ND-NOBLE - An Expert's Pinnacle Consultant`
- Local video/news coverage in Tamil about teacher skill-development training with V.V. Vani Vidyalaya and ND Noble Consultancy

Priority: make the authoritative website the clearest branded result by using one consistent plain-text name, one location claim, and one canonical URL everywhere.

### Search intent and keyword priorities

| Priority | Query theme | Intent | Evidence |
|---|---|---|---|
| P0 | `ND Noble`, `ND-NOBLE`, `ND Noble Consultancy`, `ND Noble Coimbatore`, `Nelson Dcruz ND Noble` | Navigational / trust verification | Brand ambiguity in public results |
| P0 | `corporate training Coimbatore`, `soft skills training Coimbatore`, `leadership development Coimbatore` | Commercial investigation | Site services plus active local competitor results |
| P1 | `faculty development Coimbatore`, `teacher training Coimbatore`, `communication skills training Coimbatore` | Commercial / programme-level | Live evidence themes and local coverage |
| P1 | `resume building Bharathiar University`, `job readiness Coimbatore`, `campus training Coimbatore` | Informational / programme-level | Live news item |
| P2 | `outbound training Coimbatore`, `team building Coimbatore`, `AI awareness training employees` | Commercial investigation | Site service topics |
| P2 | Tamil-language variants of the above | Local informational | Tamil local coverage observed |

No volume, difficulty, position, or click data is claimed. Keywords are a research map, not measured demand.

### Genuine competitors observed

These are public results with overlapping local service intent, not rank-verified competitors:

- Xcellence-Zone — corporate training, leadership, soft skills, Coimbatore.
- The AHA Company — corporate training programmes in Coimbatore.
- Beetalogic — soft skills, communication, resume/interview skills, Coimbatore.
- Hope Factory — Coimbatore-based corporate and behavioural training.
- Action DnA — personality development and soft skills, Coimbatore.
- JASH India — soft skills and leadership, Coimbatore.
- Door Training & Consulting India — leadership training, Coimbatore.
- Mind Mentorz, LeSuccess, NiMiS Education, EXCITE Training — local training/coaching providers.

### Content gaps and snippet opportunities

| Gap | Opportunity | Approval status |
|---|---|---|
| Single-page site has no crawlable programme URLs | Create distinct URLs for the three services and five evidence themes already named on the site, without changing the reviewed homepage design | REQUIRES APPROVAL |
| No FAQs | Add concise FAQ blocks answering logistics, audience, outcomes, and certificate meaning using only verified facts | REQUIRES APPROVAL |
| No case-study pages | Turn existing evidence themes into transparent case studies; do not invent metrics | REQUIRES APPROVAL |
| Brand name variants across profiles | Adopt `ND Noble` for plain text and `ND—NOBLE` for display, with `Coimbatore, Tamil Nadu, India` as the only location claim | REQUIRES APPROVAL |
| Facebook link is currently a placeholder `#` | Replace only with the owner-verified Facebook URL, or remove the placeholder link | REQUIRES APPROVAL |
| Search snippet could be more descriptive | Candidate title: `ND Noble | Corporate Training & Coaching in Coimbatore`; candidate description should retain the existing service sentence and add the verified location | REQUIRES APPROVAL |
| Structured data is Organization/WebSite/WebPage only | Add `FAQPage` or `Article` schema only on future dedicated pages with matching visible content | REQUIRES APPROVAL |

Nothing in this section was published, submitted, or implemented.

## 7. Explicitly not claimed

- No current ranking, traffic, impression, click, CTR, or position data.
- No claim that the site is indexed.
- No claim that submitting a sitemap causes indexing.
- No guarantee of first position for any query.
- No Google Business Profile or social profile was created, edited, or posted to.
- No monitoring automation was configured.

## 8. Classification

| Task | Classification |
|---|---|
| Authorized production deployment | PASSED; completed and verified before this phase |
| GSC access/credential audit | PASSED; no authorized Google access found |
| Production readiness for verification | PASSED; canonical, sitemap, and robots are live |
| Existing GSC property availability | NOT TESTED; cannot enumerate without access |
| GSC verification | PASSED by owner report; Domain property `ndnoble.com` verified through Cloudflare |
| Live sitemap diagnostics, XML validation, robots, Workers Assets | PASSED; see `GOOGLE_SEARCH_CONSOLE_RECOVERY.md` |
| Site-side cause of `Couldn't fetch` | RULED OUT; no current defect reproduced |
| Historical GSC fetch cause | NOT TESTED; stale-fetch hypothesis, owner must check Last read |
| GSC resubmission, URL inspection, indexing/crawl/field data | BLOCKED; owner actions pending |
| DNS TXT verification record creation | NOT PERFORMED; already verified by owner; any future change requires approval |
| GBP/social profile inspection or editing | REQUIRES APPROVAL; no authorized access |
| Public brand, competitor, keyword, and content-gap research | PASSED; read-only public-source research |
| Publishing content or changing profiles | REQUIRES APPROVAL; nothing was published or changed |
| Ranking, traffic, CTR, or indexing improvement | NOT TESTED; no verified GSC data |
