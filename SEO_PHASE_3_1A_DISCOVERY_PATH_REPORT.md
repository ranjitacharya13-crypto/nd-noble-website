# ND Noble Phase 3.1A — Google Discovery Path Investigation

Date: 6 December 2026  
Production: `https://ndnoble.com/`  
Scope: read-only investigation plus current Search Console monitoring; no source, DNS, Cloudflare, indexing-request, or production deployment changes were made.

## Live monitoring update — 6 December 2026

Search Console now reports `https://ndnoble.com/sitemap.xml` as **Success**, submitted on 6 December 2026, last read on 6 December 2026, with **14 discovered pages**. The Page indexing report still displays its older 30 November 2026 update and continues to show 1 indexed URL and 4 legacy exclusions. Therefore the sitemap reread is Google-confirmed, but no additional URL indexing has been confirmed.

## Executive summary

The 13 legitimate programme and insight URLs are not blocked by the site. A live audit of all 14 canonical sitemap URLs found:

- 14/14 HTTP 200 responses.
- 14/14 self-referencing canonical URLs.
- 14/14 `index, follow, max-image-preview:large` directives.
- 14/14 sitemap inclusion.
- 14/14 prerendered HTML pages with crawlable content.
- 14/14 valid Googlebot smartphone and desktop responses.
- 14/14 pages with internal inbound links; no orphan pages.
- 0 broken internal links and 0 failed indexability checks.

Google Search Console independently reports a different state: only the homepage is indexed, while the 13 legitimate URLs are `URL is unknown to Google`, with no referring sitemap, no referring page, and no crawl date. The submitted sitemap is successful and contains 14 discovered URLs, but its last read remains 29 November 2026 after resubmission on 6 December 2026.

The verified root cause is therefore **Google-side discovery/crawl processing lag or stale discovery evidence**, not a robots, canonical, HTTP, sitemap-consistency, rendering, or orphan-page defect. It is not possible to prove which Google scheduling or processing step is delayed from the available UI evidence.

## 1. Sitemap consistency

| Check | Result |
|---|---|
| Repository sitemap | 14 unique canonical URLs |
| Live `https://ndnoble.com/sitemap.xml` | HTTP 200, `application/xml`, 14 URLs |
| Repository/live content | Matches |
| Route map/generator/live sitemap | Matches |
| Submitted Search Console sitemap | `https://ndnoble.com/sitemap.xml` |
| Search Console status | Success |
| Search Console discovered pages | 14 |
| Submitted date | 6 Dec 2026 |
| Last read | 29 Nov 2026; pending refresh |
| URL scheme | HTTPS only |
| Host | Apex `ndnoble.com`; no `www` sitemap entries |
| Trailing slash | All sitemap paths use the canonical trailing slash |
| Query strings/fragments | None |
| Duplicate sitemap entries | None |
| Artificial `lastmod` | None |

Host checks show intentional canonical consolidation: HTTP and `www` variants redirect to the HTTPS apex. Sitemap URLs themselves resolve directly with HTTP 200 and do not redirect.

## 2. All 14 sitemap URLs

The technical columns below were verified by the live production audit. Google status columns were verified individually through URL Inspection during the Phase 2/3.1A investigation.

| URL | HTTP | Canonical | Robots | Sitemap | Google status | Google canonical | Last crawl | Exclusion / action |
|---|---:|---|---|---|---|---|---|---|
| `/` | 200 | Self | index, follow | Yes | **Indexed** | Inspected URL | 5 Nov 2026, 21:58:11 | Keep monitoring |
| `/programmes/life-skill-training/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; do not resubmit request |
| `/programmes/english-communication-training/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/programmes/corporate-life-skills/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/programmes/outbound-and-adventure-training/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/programmes/career-counselling/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/programmes/employability-and-placement-training/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/programmes/hr-and-recruitment-assignment/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/programmes/faculty-development-training/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/insights/resume-building-job-readiness/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/insights/communication-skills-hindustan/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/insights/faculty-development-vv-vani/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/insights/creative-learning-geetha-nair/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |
| `/insights/community-engagement-csr/` | 200 | Self | index, follow | Yes | Unknown to Google | N/A | N/A | No crawl; await sitemap processing |

For the 13 unknown URLs, Search Console showed: `URL is not on Google`, `URL is unknown to Google`, `No referring sitemaps detected`, `Referring page: None detected`, `Last crawl: N/A`, and `Google-selected canonical: N/A`. These are Google-confirmed observations, not assumptions about indexing.

## 3. Internal discovery path map

The live audit found no orphan pages. Every legitimate sitemap URL has a direct homepage link and/or contextual links from programme or insight pages. Links are ordinary crawlable `<a href="...">` destinations; the pages are not dependent on opening a modal to expose their canonical URLs.

| Target | Total internal links on target | Unique inbound source pages | Key inbound sources |
|---|---:|---:|---|
| `/` | 58 | 13 | All legitimate programme and insight pages |
| `/programmes/life-skill-training/` | 32 | 7 | Homepage; English Communication; Outbound; Career; Employability; Faculty Development; Creative Learning |
| `/programmes/english-communication-training/` | 32 | 6 | Homepage; Life Skills; Corporate Life Skills; Career; Employability; Communication Skills insight |
| `/programmes/corporate-life-skills/` | 32 | 13 | Homepage and the other programme/insight pages |
| `/programmes/outbound-and-adventure-training/` | 32 | 13 | Homepage and the other programme/insight pages |
| `/programmes/career-counselling/` | 32 | 3 | Homepage; Life Skills; Employability |
| `/programmes/employability-and-placement-training/` | 32 | 4 | Homepage; English Communication; Career; HR; Resume insight |
| `/programmes/hr-and-recruitment-assignment/` | 32 | 3 | Homepage; Corporate Life Skills; Faculty Development |
| `/programmes/faculty-development-training/` | 32 | 4 | Homepage; Outbound; HR; Faculty Development insight |
| `/insights/resume-building-job-readiness/` | 29 | 7 | Homepage; Career; Employability; other insights |
| `/insights/communication-skills-hindustan/` | 29 | 7 | Homepage; Life Skills; English Communication; other insights |
| `/insights/faculty-development-vv-vani/` | 29 | 6 | Homepage; Faculty Development; other insights |
| `/insights/creative-learning-geetha-nair/` | 29 | 5 | Homepage; Outbound; other insights |
| `/insights/community-engagement-csr/` | 29 | 2 | Homepage; Corporate Life Skills |

The homepage exposes all 13 legitimate URLs. Programme pages expose related programmes and insights. Insight pages expose related content and relevant programme pathways. No blind link expansion is recommended.

## 4. Accessibility and crawlability evidence

All 14 URLs passed the existing live indexability audit:

- HTTP status: 200.
- Redirect chain: empty for canonical sitemap URLs.
- Canonical: exact self-referencing HTTPS apex URL.
- Robots meta: `index, follow, max-image-preview:large`.
- `X-Robots-Tag`: absent.
- `robots.txt`: HTTP 200, wildcard allowed, no programme/insight disallow, sitemap reference present.
- Rendered HTML: prerendered content present before JavaScript hydration.
- Googlebot smartphone and desktop probes: HTTP 200 and canonical match browser output.
- Structured data: valid on every route.
- Duplicate-content heuristic: no sitemap route duplicated the homepage.
- Broken internal links: none.

## 5. Google discovery evidence

### Confirmed in Search Console

- Property: `ndnoble.com`.
- Sitemap: Success, 14 discovered pages.
- Last sitemap read: 29 Nov 2026.
- Sitemap submitted again: 6 Dec 2026.
- Page indexing report: 1 indexed, 4 excluded, report last updated 30 Nov 2026.
- Homepage: indexed; last crawl 5 Nov 2026, 21:58:11; crawl allowed; fetch successful; indexing allowed; Google-selected canonical was the inspected URL.
- 13 legitimate URLs: unknown to Google; no referring sitemap/page; no crawl date; no Google-selected canonical.

### Interpretation

The successful sitemap submission and 14 discovered-page count do not mean Google has crawled those pages. The URL Inspection evidence explicitly shows that Google has not yet associated the 13 URLs with a crawl or referring sitemap. The current evidence supports a stale or pending Google discovery pipeline after the sitemap resubmission, but does not identify an internal Google failure mode.

## 6. Legacy exclusions

Search Console reports four excluded URLs:

- Three `Page with redirect` examples: HTTP root, `/lander`, and a legacy `/w/clouds-shagun-kandpal/...` URL with query parameters.
- One `Duplicate without user-selected canonical`: `https://ndnoble.com/lander`.

These are not sitemap entries and should not be forced into the index. The canonical public URLs are the 14 HTTPS apex URLs in the sitemap.

## 7. Brand query evidence

The comparable three-month report remains:

- 63 impressions.
- 0 clicks.
- 0% CTR.
- Average position 43.2.
- Pages report: all 63 impressions belong to `https://ndnoble.com/`.

Visible queries are dominated by unrelated searches such as `nobel booksellers`, `barnes and noble grand forks nd`, `barnes noble`, `book store noble`, and location variants of Barnes & Noble. No reliable ND Noble branded query or relevant service query was present in the visible Search Console data. No further metadata or keyword changes are justified by this evidence alone.

## 8. Root causes

### Verified findings

1. The live sitemap, repository sitemap, route map, and generated sitemap are consistent.
2. All 13 legitimate URLs are technically indexable and internally linked.
3. Search Console has not crawled the 13 URLs and reports no referring sitemap/page for them.
4. Search Console’s sitemap page has not refreshed its last-read date since 29 November.
5. The only indexed page was crawled before the current discovery state and came from an external referring page, not the current sitemap.

### Hypothesis, not proven

- Google’s sitemap/discovery processing is delayed or stale after the site’s route expansion and 6 December resubmission.

## 9. Prioritized recommendations

1. Wait for Search Console’s sitemap last-read date to advance before taking further indexing actions.
2. Reinspect the homepage, Life Skills, English Communication, Employability, Faculty Development, and one insight URL after the sitemap is read again.
3. Do not repeat indexing requests while the Life Skills request remains pending.
4. Continue weekly comparable performance monitoring.
5. If the sitemap last-read date advances but all 13 URLs remain unknown, inspect a priority URL live in Search Console and review the resulting crawl/fetch evidence before making code changes.
6. Do not modify DNS, Cloudflare routing, redirects, canonical rules, or sitemap structure based on the current evidence.

## Conclusion

No genuine site-side discovery defect was found. The 13 URLs are not orphaned, blocked, redirected, duplicated, noindexed, or absent from the sitemap. Google has simply not yet performed or recorded discovery/crawling for them. Further action should be evidence-driven after the submitted sitemap receives a new Google read.
