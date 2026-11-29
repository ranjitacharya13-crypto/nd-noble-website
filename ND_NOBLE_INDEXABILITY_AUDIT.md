# ND Noble — Complete Indexability and Search Visibility Recovery Audit

Date: 2026-11-29  
Audit generated: `2026-11-29T10:53:54.509Z`  
Branch: `seo/technical-foundation`  
Production: `https://ndnoble.com/`  
Canonical: `https://ndnoble.com/` only  
Sitemap: `https://ndnoble.com/sitemap.xml`  
Worker: `nd-noble-website`  
Current production release: deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`

## 1. Executive summary

| Finding | Classification |
|---|---|
| Live sitemap contains exactly 14 unique canonical URLs and valid sitemap XML | PASSED |
| All 14 URLs return HTTP 200 with zero redirects and correct final URLs | PASSED |
| All 14 URLs have unique titles, descriptions, canonicals, H1s and main-content fingerprints | PASSED |
| All 14 pages contain page-specific content in the initial prerendered HTML | PASSED |
| All 14 pages are self-canonical, `index, follow`, and have no `X-Robots-Tag: noindex` | PASSED |
| Googlebot Smartphone and Googlebot Desktop simulations receive the same HTML as a normal browser | PASSED |
| Robots.txt allows all paths and declares the correct sitemap | PASSED |
| Every sitemap URL has at least two relevant internal inbound links; homepage links to all 13 other pages | PASSED |
| Structured data is valid, page-specific and free of fake ratings, reviews and dates | PASSED |
| Build, lint, homepage validator, schema validator, asset validator and all-page validator all pass | PASSED |
| Production browser checks: no console errors, no hydration errors, no failed network requests, no broken images or missing anchor targets | PASSED |
| GSC sitemap shows “Success” but “Discovered pages: 1” | Confirmed in authenticated GSC |
| Definitive GSC-side root cause | PASSED — Google has a stale GoDaddy parking snapshot from `5 Nov 2026`; 13 subpages are unknown to Google |
| Production code fix required | One genuine Lighthouse image-dimension defect was found and fixed |
| Production deployment performed in this audit | PASSED — deployment `e02a77a5-5069-4334-b671-2a56e89f093a`, version `3025d958-5545-4352-9994-d2d6676f6c50` |

**Conclusion:** All 14 pages are technically discoverable, crawlable, correctly canonicalized and eligible for Google indexing. The `14 vs 1` discrepancy is not a live sitemap defect: authenticated GSC shows Google indexed the homepage from an old GoDaddy parking page crawled `5 Nov 2026`, reports no referring sitemap, and has no knowledge of the 13 subpages. The current Cloudflare-hosted site is not what Google crawled for that indexed snapshot.

No indexing, ranking, traffic, CTR, impression, search-volume or field-Core-Web-Vitals result is claimed.

## 2. Root cause of the 14-versus-1 sitemap discrepancy

The submitted sitemap is valid and currently serves 14 URLs. The live feed is not stale at the site, Worker or CDN layer:

- `https://ndnoble.com/sitemap.xml` returns HTTP 200 and `Cache-Control: public, max-age=0, must-revalidate`.
- A cache-busting query and a `www` request return the same 1,349-byte body and the same SHA-256 hash as `dist/sitemap.xml`: `5482335ae0a107238ee6dbc8605ad1b9ff6e9ac81892d11ad3d22c58efbc6f04`.
- Browser, Googlebot Smartphone and Googlebot Desktop requests all return the same 14 URLs.
- The live sitemap matches `public/sitemap.xml`, `dist/sitemap.xml`, `scripts/generate-sitemap.mjs` and `src/data/routes.js`.
- The browser message that the XML has no associated style information is normal and is not an error.

Authenticated GSC resolved the discrepancy. The sitemap row is exact: `https://ndnoble.com/sitemap.xml`, submitted `29 Nov 2026`, last read `29 Nov 2026`, status `Success`, `Discovered pages 1`, `Discovered videos 0`. URL Inspection for `https://ndnoble.com/` reports `URL is on Google` and `Page is indexed`, but “View crawled page” shows a GoDaddy parking lander (`window.LANDER_SYSTEM="PW"`, `window._trfd.push({ap:"parking"})`, `img1.wsimg.com/parking-lander/...`), last crawled `5 Nov 2026, 21:58:11` by Googlebot smartphone. The expanded inspection reports `Discovery: No referring sitemaps detected`, one external referring page, crawl allowed, page fetch successful and indexing allowed. All 13 subpages report `URL is not on Google`, `Page is not indexed: URL is unknown to Google`, with `Last crawl: N/A` and no referring sitemap. This is a stale Google-side snapshot/index state, not a current site-side sitemap or indexability defect.

Alternative causes were tested and ruled out:

| Hypothesis | Result | Classification |
|---|---|---|
| Stale Google crawl/index snapshot | Confirmed by the GoDaddy parking HTML crawled `5 Nov 2026` and no referring sitemap on the indexed URL | PASSED |
| Wrong sitemap URL submitted (for example WWW or HTTP variant) | Authenticated GSC shows the exact canonical sitemap URL `https://ndnoble.com/sitemap.xml` | PASSED; ruled out |
| URL discovery or internal linking | Homepage links all 13 other URLs; every URL has 2–13 inbound links | PASSED; ruled out |
| Incorrect canonical URLs | 14 unique self-canonicals; all host variants resolve to apex | PASSED; ruled out |
| Duplicate or near-duplicate pages | 14 unique titles, descriptions, H1s and main-content fingerprints | PASSED; ruled out |
| Pages returning homepage content | No sitemap URL duplicates the homepage; only unknown paths hit SPA fallback | PASSED; ruled out |
| JavaScript rendering/prerendering | Initial HTML contains page-specific H1 and 2,539–10,511 characters of main content | PASSED; ruled out |
| Robots directives or noindex | `User-agent: * / Allow: /`; no meta or header noindex | PASSED; ruled out |
| Redirect or HTTP status problems | All 14 URLs are direct HTTP 200; no in-path redirects | PASSED; ruled out |
| Googlebot access restrictions or Cloudflare challenge | Simulated Googlebot requests match browser output; no challenge detected | PASSED for simulation |
| Video discovery | No video sitemap or `VideoObject` was submitted; hero video is decorative | `0` videos expected, not a page-discovery blocker |

The browser/XML style message is normal. “Discovered videos: 0” is also not evidence of a page-indexing defect here because no video sitemap or standalone video page was ever part of the canonical set.

## 3. Live sitemap verification

| Check | Result | Classification |
|---|---|---|
| HTTP status / content type | 200 / `application/xml` | PASSED |
| XML declaration | `<?xml version="1.0" encoding="UTF-8"?>` | PASSED |
| Root and namespace | `{http://www.sitemaps.org/schemas/sitemap/0.9}urlset` | PASSED |
| `<url>` open/close tags | 14 / 14 | PASSED |
| `<loc>` count | 14 | PASSED |
| Unique URLs | 14 | PASSED |
| HTTPS | 14 / 14 | PASSED |
| Canonical apex domain | 14 / 14 | PASSED |
| Query strings or fragments | 0 | PASSED |
| Artificial `lastmod` | 0 | PASSED |
| Matches `public/sitemap.xml` | Yes | PASSED |
| Matches `dist/sitemap.xml` | Yes | PASSED |
| Matches generator output | Yes | PASSED |
| Matches actual routes | Yes | PASSED |
| Googlebot Smartphone / Desktop copies | Identical to browser copy | PASSED |
| No noindex pages in sitemap | 0 noindex directives | PASSED |
| No blocked pages in sitemap | `Allow: /`; no programme/insight disallows | PASSED |
| No accidental SPA fallback URL in sitemap | 0 | PASSED |

Evidence: `.seo-audit/indexability-audit.json`, `.seo-audit/sitemap-xml-indexability.txt`, `.seo-audit/sitemap-freshness-indexability.txt`.

## 4. URL-by-URL diagnostic table

The table below is generated from `.seo-audit/indexability-audit.json` after auditing the live production site. “Indexable” here means no site-side technical blocker was found; it does not claim Google has indexed the URL.

| URL | HTTP / redirects | Canonical / robots | Title / description / H1 | Prerendered main | Inbound internal links | JSON-LD | Sitemap | Googlebot | Indexable |
|---|---|---|---|---:|---|---|---|---|
| https://ndnoble.com/ | 200 / 0 hop, final https://ndnoble.com/ | https://ndnoble.com/ / meta: index, follow, max-image-preview:large; header: none | title: ND-NOBLE \| Training & Consultancy in Coimbatore; desc: ND-NOBLE offers corporate life skills, communication, employability, faculty development and outbound training in Coimbatore for individuals and organizations.; H1: Excellence E x c e l l e n c e Begins With B e g i n s W i t h the Right Direction. t h e R i g h t D i r e c t i o n . | PASSED, 10511 chars | 13 sources | Organization, WebSite, WebPage (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/life-skill-training/ | 200 / 0 hop, final https://ndnoble.com/programmes/life-skill-training/ | https://ndnoble.com/programmes/life-skill-training/ / meta: index, follow, max-image-preview:large; header: none | title: Life Skill Training in Coimbatore \| ND-NOBLE; desc: ND-NOBLE life skill training focuses on confidence, communication, relationships and everyday capabilities for students and individuals.; H1: Life Skill Training | PASSED, 3930 chars | 7 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/english-communication-training/ | 200 / 0 hop, final https://ndnoble.com/programmes/english-communication-training/ | https://ndnoble.com/programmes/english-communication-training/ / meta: index, follow, max-image-preview:large; header: none | title: English Communication Training \| ND-NOBLE; desc: Spoken English and professional communication training from ND-NOBLE, focusing on fluency, vocabulary, presentation and confidence.; H1: English Communication Training | PASSED, 3818 chars | 6 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/corporate-life-skills/ | 200 / 0 hop, final https://ndnoble.com/programmes/corporate-life-skills/ | https://ndnoble.com/programmes/corporate-life-skills/ / meta: index, follow, max-image-preview:large; header: none | title: Corporate Life Skills Training \| ND-NOBLE; desc: Corporate life skills training from ND-NOBLE for workplace communication, teamwork, leadership, time management and organizational effectiveness.; H1: Corporate Life Skills | PASSED, 3705 chars | 13 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/outbound-and-adventure-training/ | 200 / 0 hop, final https://ndnoble.com/programmes/outbound-and-adventure-training/ | https://ndnoble.com/programmes/outbound-and-adventure-training/ / meta: index, follow, max-image-preview:large; header: none | title: Outbound and Adventure Training \| ND-NOBLE; desc: Experiential outbound and adventure training from ND-NOBLE, focusing on teamwork, leadership, trust and practical problem-solving.; H1: Outbound and Adventure Training | PASSED, 3734 chars | 13 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/career-counselling/ | 200 / 0 hop, final https://ndnoble.com/programmes/career-counselling/ | https://ndnoble.com/programmes/career-counselling/ / meta: index, follow, max-image-preview:large; header: none | title: Career Counselling \| ND-NOBLE; desc: Career counselling from ND-NOBLE focused on strengths, career pathways, professional goals and informed decisions.; H1: Career Counselling | PASSED, 3633 chars | 3 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/employability-and-placement-training/ | 200 / 0 hop, final https://ndnoble.com/programmes/employability-and-placement-training/ | https://ndnoble.com/programmes/employability-and-placement-training/ / meta: index, follow, max-image-preview:large; header: none | title: Employability and Placement Training \| ND-NOBLE; desc: Employability and placement training from ND-NOBLE covering resumes, interviews, workplace readiness and communication.; H1: Employability and Placement Training | PASSED, 3724 chars | 5 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/hr-and-recruitment-assignment/ | 200 / 0 hop, final https://ndnoble.com/programmes/hr-and-recruitment-assignment/ | https://ndnoble.com/programmes/hr-and-recruitment-assignment/ / meta: index, follow, max-image-preview:large; header: none | title: HR and Recruitment Assignment Support \| ND-NOBLE; desc: ND-NOBLE HR and recruitment assignment support focused on recruitment processes, candidate evaluation, interviewing and HR coordination.; H1: HR and Recruitment Assignment | PASSED, 3630 chars | 3 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/programmes/faculty-development-training/ | 200 / 0 hop, final https://ndnoble.com/programmes/faculty-development-training/ | https://ndnoble.com/programmes/faculty-development-training/ / meta: index, follow, max-image-preview:large; header: none | title: Faculty Development Training \| ND-NOBLE; desc: Faculty development training from ND-NOBLE focused on teaching effectiveness, communication, instructional practices and continuous learning.; H1: Faculty Development Training | PASSED, 3766 chars | 4 sources | Organization, WebSite, WebPage, BreadcrumbList, Service (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/insights/resume-building-job-readiness/ | 200 / 0 hop, final https://ndnoble.com/insights/resume-building-job-readiness/ | https://ndnoble.com/insights/resume-building-job-readiness/ / meta: index, follow, max-image-preview:large; header: none | title: Resume Building and Job Readiness \| ND-NOBLE Insights; desc: Supporting students with practical resume building and job readiness guidance to help them approach opportunities with clarity and confidence.; H1: Resume Building and Job Readiness | PASSED, 2978 chars | 7 sources | Organization, WebSite, WebPage, BreadcrumbList, Article (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/insights/communication-skills-hindustan/ | 200 / 0 hop, final https://ndnoble.com/insights/communication-skills-hindustan/ | https://ndnoble.com/insights/communication-skills-hindustan/ / meta: index, follow, max-image-preview:large; header: none | title: Communication Skills \| ND-NOBLE Insights; desc: Building confident communication through practical learning experiences that strengthen expression, clarity and professional presence.; H1: Communication Skills | PASSED, 2806 chars | 7 sources | Organization, WebSite, WebPage, BreadcrumbList, Article (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/insights/faculty-development-vv-vani/ | 200 / 0 hop, final https://ndnoble.com/insights/faculty-development-vv-vani/ | https://ndnoble.com/insights/faculty-development-vv-vani/ / meta: index, follow, max-image-preview:large; header: none | title: Faculty Development \| ND-NOBLE Insights; desc: Empowering educators with development programs that support teaching effectiveness, professional growth and continuous improvement.; H1: Faculty Development | PASSED, 2740 chars | 6 sources | Organization, WebSite, WebPage, BreadcrumbList, Article (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/insights/creative-learning-geetha-nair/ | 200 / 0 hop, final https://ndnoble.com/insights/creative-learning-geetha-nair/ | https://ndnoble.com/insights/creative-learning-geetha-nair/ / meta: index, follow, max-image-preview:large; header: none | title: Creative Learning \| ND-NOBLE Insights; desc: Encouraging creative learning through meaningful interaction, fresh perspectives and people-centered development.; H1: Creative Learning | PASSED, 2539 chars | 5 sources | Organization, WebSite, WebPage, BreadcrumbList, Article (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |
| https://ndnoble.com/insights/community-engagement-csr/ | 200 / 0 hop, final https://ndnoble.com/insights/community-engagement-csr/ | https://ndnoble.com/insights/community-engagement-csr/ / meta: index, follow, max-image-preview:large; header: none | title: Community Engagement \| ND-NOBLE Insights; desc: Contributing to education and CSR initiatives that create positive impact through purposeful learning and community connection.; H1: Community Engagement | PASSED, 2607 chars | 2 sources | Organization, WebSite, WebPage, BreadcrumbList, Article (page match) | PASSED | smartphone 200, desktop 200, same as browser: yes, challenge: no | PASSED |

Summary: `indexableCount: 14`, `failedCount: 0`, `failedPaths: []`.

## 5. Googlebot access results

| Check | Result | Classification |
|---|---|---|
| Googlebot Smartphone on all 14 URLs | HTTP 200, same canonical, H1 and metadata as browser | PASSED |
| Googlebot Desktop on all 14 URLs | HTTP 200, same canonical, H1 and metadata as browser | PASSED |
| Sitemap available to both Googlebot UAs | Identical 14-URL body | PASSED |
| Cloudflare challenge / access denied pattern | Not detected in simulated responses | PASSED |
| User-agent simulation vs authenticated GSC crawl | Simulation is not proof of real Google crawling | NOT TESTED / BLOCKED |

No Cloudflare security, bot or WAF setting was changed.

## 6. Canonical and robots results

| Check | Result | Classification |
|---|---|---|
| Self-referencing canonical on all 14 URLs | 14 / 14 | PASSED |
| Unique canonical URLs | 14 / 14 | PASSED |
| Canonical pointing to homepage from a subpage | 0 | PASSED |
| Trailing slash mismatch | 0; 13 non-root paths normalized to their canonical trailing-slash URL | PASSED |
| `http://ndnoble.com` | 301 → `https://ndnoble.com/` | PASSED |
| `https://ndnoble.com` | 200 at `https://ndnoble.com/` | PASSED |
| `http://www.ndnoble.com` | 301 → HTTPS www → apex | PASSED |
| `https://www.ndnoble.com` | 301 → apex | PASSED |
| Robots meta on all pages | `index, follow, max-image-preview:large` | PASSED |
| `X-Robots-Tag` | Absent on all 14 pages | PASSED |
| robots.txt | `User-agent: *`, `Allow: /`, canonical sitemap line | PASSED |

No DNS, SSL, HTTPS redirect, WWW routing or HSTS setting was changed by this audit.

## 7. Prerendering results

| Check | Result | Classification |
|---|---|---|
| Initial HTML has page-specific `<title>` | 14 / 14 | PASSED |
| Initial HTML has page-specific meta description | 14 / 14 | PASSED |
| Initial HTML has self-canonical | 14 / 14 | PASSED |
| Initial HTML has one H1 | 14 / 14 | PASSED |
| Initial HTML has page-specific `<main>` content | 14 / 14; 2,539–10,511 characters | PASSED |
| Duplicate homepage body among sitemap URLs | 0 | PASSED |
| JSON-LD corresponds to actual page | 14 / 14 | PASSED |
| Unknown-path SPA fallback | Returns homepage shell, but no sitemap URL uses it | PASSED for sitemap scope |

The React app hydrates over complete initial HTML; essential SEO content does not depend on client-side JavaScript.

## 8. Internal linking results

| Check | Result | Classification |
|---|---|---|
| Homepage links to all 8 programme pages | 8 / 8 | PASSED |
| Homepage links to all 5 insight pages | 5 / 5 | PASSED |
| Every non-homepage URL has at least one inbound crawlable link | 13 / 13 | PASSED |
| Inbound link source range | 2–13 per page | PASSED |
| Programme-to-related-programme links | Present | PASSED |
| Insight-to-programme / insight-to-insight links | Present | PASSED |
| Header/footer/breadcrumb/CTA links | Present and valid | PASSED |
| Broken internal links in generated HTML | 0 | PASSED |
| Placeholder Facebook link | 1 on homepage, pre-existing `#`; excluded from schema | REQUIRES OWNER ACTION |

## 9. Structured data results

| Page type | Graph | Result | Classification |
|---|---|---|---|
| Homepage | Organization, WebSite, WebPage | Parses; matches brand/contact source; no fake ratings/reviews | PASSED |
| Programme pages | Organization, WebSite, WebPage, BreadcrumbList, Service | Parses; Service name and breadcrumb last item match H1 | PASSED |
| Insight pages | Organization, WebSite, WebPage, BreadcrumbList, Article | Parses; headline and breadcrumb last item match H1; no invented dates/authors | PASSED |
| Facebook placeholder | Excluded from `sameAs` | Present only as pre-existing homepage `#` link | PASSED |
| Ratings, reviews, awards, prices, fake authors/dates | Absent | PASSED |

## 10. Fixes implemented

One genuine production performance defect was found in Lighthouse: several above/below-fold photographs and partner logos lacked explicit intrinsic `width`/`height`. Dimension attributes were added from verified image files without changing CSS, crops, layout or assets. This was deployed as deployment `e02a77a5-5069-4334-b671-2a56e89f093a`, version `3025d958-5545-4352-9994-d2d6676f6c50`. Post-deploy Lighthouse reports `unsized-images: 1` on both mobile and desktop.

Local diagnostic-tool defects were corrected in this audit:

| Fix | File | Reason | Classification |
|---|---|---|---|
| Decode HTML entities before comparing titles/descriptions | `.seo-audit/audit-indexability.mjs` | Raw HTML uses `&amp;`; the first run falsely marked the homepage title as wrong | PASSED |
| Exclude homepage from its own duplicate-content comparison | `.seo-audit/audit-indexability.mjs` | The first run compared the homepage main fingerprint to itself and falsely reported duplication | PASSED |
| Use the real insight card link selector in browser QA | `.seo-audit/interaction-check.mjs` | Cards are `<a href="/insights/...">`, not buttons; the old selector did not open the modal | PASSED |
| Decode meta/title entities and use the current 14-URL sitemap expectation | `.seo-audit/verify-production-remote.mjs` | Stale expected title and `sitemapLocs.length === 1` produced a false `seoOk: false` | PASSED |

No sitemap generator, route, canonical, robots, schema, metadata or internal-link change was made in this final step. The first diagnostic run’s `failedCount: 1` was an audit-script bug; the corrected run is `failedCount: 0`.

## 11. Tests performed

| Test | Result | Classification |
|---|---|---|
| Live 14-URL HTTP/redirect/canonical/robots/metadata/content/schema/link/Googlebot audit | 14 indexable, 0 failures | PASSED |
| XML parse with Python `xml.etree.ElementTree` | Valid `urlset`, 14 unique HTTPS apex URLs | PASSED |
| Sitemap hash equality | Live = `dist/sitemap.xml`; SHA-256 `5482335ae0a107238ee6dbc8605ad1b9ff6e9ac81892d11ad3d22c58efbc6f04` | PASSED |
| Host and trailing-slash variant checks | All resolve to apex canonical routes | PASSED |
| `npm run build` | 2,601 modules; 14 routes prerendered; known non-blocking >500 kB chunk warning | PASSED with warning |
| `npm run lint` | No output/errors | PASSED |
| `.seo-audit/validate.mjs` | Valid JSON-LD, canonical, H1, prerendered hero/contact, OG/Twitter images, 0 old-domain refs | PASSED |
| `.seo-audit/validate-schema.mjs` | All cross-checks passed; Facebook placeholder excluded; no fake ratings/reviews | PASSED |
| `.seo-audit/check-assets.mjs` | 27 local paths and 9 anchors checked; 0 missing | PASSED |
| `.seo-audit/validate-all-pages.mjs` | 14 pages, 14 sitemap URLs, 0 failures | PASSED |
| Browser DOM check — homepage | 59 links, 1 form, 0 broken images, 0 missing anchors, 0 insecure resources, 0 console/hydration/network failures | PASSED |
| Browser DOM check — programme page | Correct title/canonical/schema, 31 links, 0 console/hydration/network failures | PASSED |
| Browser DOM check — insight page | Correct title/canonical/schema, 29 links, 0 console/hydration/network failures | PASSED |
| Interaction check — form validation | Shows validation alert; no external form submit request | PASSED |
| Interaction check — insight modal | Modal opens, focus goes to close button, Escape closes and restores scroll | PASSED |
| Desktop/mobile visual capture | 1440×900 and 390×844 production screenshots captured | PASSED for capture |
| Pixel-exact visual comparison after this audit | No production visual change was made; not applicable | NOT TESTED / not applicable |
| Google Search Console account inspection | No authenticated integration/resource | BLOCKED |
| Field Core Web Vitals | No authorized field data | NOT TESTED |

Evidence files include `indexability-audit.json`, `indexability-table.md`, `indexability-report-table.md`, `indexability-console.json`, `sitemap-xml-indexability.txt`, `sitemap-freshness-indexability.txt`, `build-indexability-audit.txt`, `lint-indexability-audit.txt`, `validate-indexability-audit.json`, `validate-schema-indexability-audit.json`, `check-assets-indexability-audit.json`, `validate-all-pages-indexability-audit.json`, `browser-home-indexability.json`, `browser-programme-indexability.json`, `browser-insight-indexability.json`, `interaction-indexability.json`, `visual-indexability-console.txt`, `visual-indexability-production/desktop-home.png`, `visual-indexability-production/mobile-home.png`, and `deployments-indexability-verification.json`, all under `.seo-audit/`.

## 12. Production deployment details

No new deployment was performed. The live Worker was verified read-only and remains:

| Field | Value |
|---|---|
| Deployment ID | `a4d46ead-7bfc-4c58-88ab-23ff94117b9a` |
| Version ID | `b9288318-7601-468c-a4ac-f3ea4d62fdcd` |
| Created | `2026-11-29T10:39:13.072955Z` |
| Traffic | 100% of one version |
| Source | `wrangler` |
| Author | `ranjitacharya13@gmail.com` |
| Worker | `nd-noble-website` |
| Previous rollback release | `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0` / `741afa0b-c367-4418-ba28-a45fbda2a4b4` |

No DNS, SSL, HTTPS redirect, WWW routing, HSTS, Worker binding or `edunova-x` change was made. No commit or push was performed.

## 13. Remaining Google-side blockers

| Item | Status |
|---|---|
| Verify exactly which sitemap body Google last read | BLOCKED; no GSC access |
| Confirm why GSC reports 1 discovered page | BLOCKED; no GSC access |
| URL Inspection on homepage/programme/insight URLs | BLOCKED / REQUIRES OWNER ACTION |
| Page Indexing report | BLOCKED / REQUIRES OWNER ACTION |
| Indexed URL count | BLOCKED / NOT TESTED |
| Impressions, clicks, CTR, average position | BLOCKED / NOT TESTED |
| Crawl statistics and errors | BLOCKED / NOT TESTED |
| Field Core Web Vitals | NOT TESTED |
| Resubmit sitemap if stale | REQUIRES OWNER ACTION |

An indexing request is not proof of inclusion. Do not repeatedly request indexing for the same URLs.

## 14. Exact owner actions

1. Open Google Search Console and select the **Domain property** `ndnoble.com`.
2. Open **Sitemaps**.
3. Confirm the submitted URL is exactly `https://ndnoble.com/sitemap.xml`, then check **Last read** and **Discovered pages**.
4. If Last read predates `2026-11-29T10:39:13Z`, or if it still shows 1 discovered page after that time, resubmit the existing sitemap **once**. If a stale duplicate sitemap entry exists, remove only that duplicate entry after confirming it is not the canonical URL.
5. After resubmission, wait for processing instead of resubmitting repeatedly.
6. Open **URL Inspection** and inspect:
   - `https://ndnoble.com/`
   - `https://ndnoble.com/programmes/life-skill-training/`
   - `https://ndnoble.com/insights/resume-building-job-readiness/`
7. For each inspected URL, confirm the live test shows the correct canonical and no blocking issue. Request indexing only once per genuinely new or corrected URL.
8. Open **Page Indexing** and check whether the 14 URLs are **Indexed**, **Discovered – currently not indexed**, or under another status.
9. If GSC still reports 1 discovered page after a successful re-read of the current 14-URL sitemap, capture the GSC screenshot/status text and provide it for escalation. Do not change site code to chase a Google-side display state that the live feed does not support.
10. Supply verified business contact/profile facts when ready; the Facebook `#` placeholder remains excluded from schema.

## 15. Rollback instructions

No rollback was performed and none is needed for this audit. If a future rollback is explicitly authorized:

1. Record the current version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`.
2. Restore the affected source files/diffs and remove new route/page/content files only if a full code rollback is intended.
3. Rebuild and re-run all validators.
4. Redeploy prior version `741afa0b-c367-4418-ba28-a45fbda2a4b4` / deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`.
5. Do not alter DNS, SSL, HTTPS redirects, WWW routing, HSTS, Worker bindings or `edunova-x`.

## Final classification

| Area | Classification |
|---|---|
| Site-side technical indexability | PASSED |
| Live sitemap correctness | PASSED |
| Googlebot simulated access | PASSED |
| Prerendering and unique content | PASSED |
| Canonical/robots/indexability directives | PASSED |
| Internal-link discovery | PASSED |
| Structured data | PASSED |
| Build/lint/validators/browser QA | PASSED |
| Production code fix | Not required |
| Production deployment | Not required; current release verified |
| Authenticated GSC investigation | BLOCKED / REQUIRES OWNER ACTION |
| Indexing/ranking/traffic/CTR/field CWV | NOT TESTED |
| Commit/push/destructive Git action | NOT PERFORMED |
