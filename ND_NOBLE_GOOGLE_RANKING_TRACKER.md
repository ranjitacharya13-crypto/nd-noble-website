# ND Noble — Google Ranking & Visibility Tracker

Phase: measured visibility recovery after technical SEO completion  
Baseline date: `2026-11-29`  
Property: `sc-domain:ndnoble.com`  
Production: `https://ndnoble.com/` · Worker `nd-noble-website`  
Status values: `PASSED`, `FAILED`, `BLOCKED`, `NOT TESTED`, `REQUIRES OWNER ACTION`

## Post-deployment verification — 2026-11-29

Deployment under test: Worker version `936bfc37-da7f-4acb-9cd5-70ebd478aa2c`, commit `494fadc`. Verification was read-only.

### Production verification

| Check | Result | Evidence |
|---|---|---|
| Homepage HTTP response | `200 text/html` | `verify-production-remote.mjs` |
| All 14 canonical routes | `14/14` indexable; `0` failures | `audit-indexability.mjs` |
| Homepage title | `ND Noble | Corporate Training & Professional Development in Coimbatore` | Live production HTML |
| Description | `ND Noble offers corporate training, soft skills, communication, employability, faculty development and outbound training in Coimbatore for individuals and organizations.` | Live production HTML |
| Canonical | `https://ndnoble.com/` | Live production HTML |
| Robots | `index, follow, max-image-preview:large` | Live production HTML |
| JSON-LD | Valid single graph: `Organization`, `WebSite`, `WebPage` | Remote verification `seoOk: true` |
| Sitemap | HTTP 200; 14 canonical URLs | Remote verification |
| Favicon | HTTP 200; `image/svg+xml`; existing square ND Noble SVG | `https://ndnoble.com/favicon.svg` |

### Fresh branded SERP capture

Capture date: `2026-11-29`; Google context: India, Coimbatore/Tamil Nadu; desktop browser; no advertisements clicked. “Not observed” means the official domain was not visible in the captured first-page results, not that a ranking of zero was measured.

| Query | Official `ndnoble.com` observed? | Actual visible observation |
|---|---|---|
| `ndnoble` | No | Google suggested `noble`; visible results included ND Noble Deal Property Solution on Facebook, Barnes/Noble-related Instagram and unrelated results |
| `ND Noble` | No | Google suggested `AND Noble`; no official ND Noble result was visible in the captured page |
| `ND Noble Coimbatore` | No | Google suggested `AND Noble Coimbatore`; local results showed Noble Hardware & Machinery Mart, i-Noble and Noble Mission Public School |
| `ndnoble.com` | No | Google suggested `nnoble.com`; first visible relevant result was the founder’s `nd_noble` Instagram profile, not the official domain |
| `ND Noble corporate training` | No | Google suggested `AND Noble corporate training`; results centered on Nehru/NOBLE outbound training, Justdial and NobleProg; official domain absent |

The five fresh captures show no official-domain result. This is consistent with the Week 0 branded baseline; no ranking improvement is claimed.

### GSC post-deployment state

The shared browser was not authenticated to Search Console. Navigating to the `sc-domain:ndnoble.com` property redirected to the public Search Console “Start now” page. Current indexing status, Google-selected canonical, last crawl date, old GoDaddy snapshot status, request history, impressions, clicks, CTR and average position could not be freshly verified.

The last authenticated evidence remains the Week 0 record: homepage indexed with the old GoDaddy parking snapshot, last crawl `5 Nov 2026, 21:58:11`, and 13 other URLs unknown. No repeated indexing request was submitted.

### Remaining blocker and safe next actions

The remaining blocker is Google-side recrawl/entity discovery, not a current production indexability defect. Owner-authenticated GSC access is required to inspect the live URL and request history. Continue only with owner-approved profile consistency and legitimate authority work: verify Google Business Profile ownership, align official LinkedIn/Instagram/YouTube details, resolve the Facebook placeholder only with an authorized URL, and obtain permission for institutional or directory mentions.

## Mission completion addendum — 2026-11-29

The visible Facebook `#` placeholder was removed from the contact UI; no Facebook URL was invented. The change was deployed as Worker version `12e5fae1-522d-46dc-800c-88654f2ca2a7`, with `936bfc37-da7f-4acb-9cd5-70ebd478aa2c` as the rollback reference. Build, lint, schema, all-page, asset, indexability and remote checks passed. This does not change the Google-dependent status: current GSC crawl, canonical, indexing history, rankings and performance metrics remain unverified.

## 0. 2026-11-29 implementation update

Safe repository-level brand visibility improvements were implemented and deployed to the existing Worker.

| Area | Completed change | Evidence |
|---|---|---|
| Machine-readable brand identity | Normalized Organization and WebSite names to `ND Noble`; retained `ND—NOBLE` as the stylized legal/display form and `NDNoble` as an alternate | `src/data/content.js`, `src/lib/seo.js`, `index.html` |
| Homepage metadata | Updated title to `ND Noble | Corporate Training & Professional Development in Coimbatore` and aligned description, OG, Twitter and robots metadata | `.seo-audit/visibility-validate.json`, `.seo-audit/visibility-remote-postdeploy.txt` |
| Prerendering | Every route now receives shared robots, site-name and Twitter-card metadata during static generation | `scripts/prerender.js` |
| Structured data | Validated consistent Organization, WebSite, WebPage, BreadcrumbList, Service, FAQPage and Article graphs across all applicable routes | `.seo-audit/visibility-validate-schema.json`, `.seo-audit/visibility-validate-all-pages.json` |
| Favicon | Existing 64×64 square ND Noble SVG preserved and served successfully; no generic replacement made | `public/favicon.svg`, remote verification |
| Production deployment | Version `936bfc37-da7f-4acb-9cd5-70ebd478aa2c` deployed to `nd-noble-website` | `npx wrangler deploy` output |

Validation after deployment: build PASSED, lint PASSED, schema PASSED, assets PASSED, all-page validation PASSED, remote SEO verification `seoOk: true`, and indexability audit `14/14` with zero failures. Google indexing, rankings and GSC metrics remain external states and are not claimed as changed by this deployment.

This tracker separates **live Google observations** from **authenticated GSC metrics**. No ranking, traffic, volume, difficulty, CTR, impression, position, backlink-authority or field-Core-Web-Vitals value is invented. Where Google data is unavailable, the exact state is recorded.

---

## 1. Decision summary

| Item | Measured result | Status |
|---|---|---|
| ND Noble presence in six captured target SERPs | `0 / 6`; no `ndnoble`, `ND Noble`, `nd-noble` or `Nelson` match in captured result text | FAILED visibility; PASSED measurement |
| Priority query intent | Mapped to eight existing programme pages; no thin location page created | PASSED |
| GSC sitemap discovered pages | `14` | PASSED |
| GSC indexed URLs | `1 / 14` at Week 0 URL Inspection | PASSED measurement; no growth yet |
| GSC unknown URLs | `13 / 14` at Week 0 URL Inspection | PASSED measurement |
| Homepage crawled snapshot | Still GoDaddy parking lander; last crawl `5 Nov 2026, 21:58:11` | PASSED measurement; Google-side recrawl pending |
| GSC Performance | `Processing data, please check again in a day or so`; `Clicks`, `Impressions`, `No data` | BLOCKED |
| GSC Page indexing | `Processing data, please check again in a day or so` | BLOCKED |
| GSC field Core Web Vitals | `Not enough usage data in the last 90 days for this device type` | BLOCKED |
| Reliable backlink authority data | Not available; no DA/DR/AS or traffic estimate claimed | BLOCKED |
| New indexing requests this phase | `0` | PASSED |
| Verified content/structured-data improvements | Programme metadata, FAQs, benefits, enquiry prompts, CTAs and FAQPage schema | PASSED |
| Production deployment | New version active on existing Worker; rollback version recorded | PASSED |
| Build, lint, validators, indexability, remote, interaction and Lighthouse | PASSED | PASSED |

**Conclusion:** the current bottleneck is still Google-side discovery/recrawl after the stale homepage snapshot, not a site-side indexability defect. The six target SERPs show local providers with dedicated pages, deep topic content, internal networks, business profiles and reviews. ND Noble can safely match the **verifiable page-level patterns** now, while profile/review and external authority actions await owner approval. No ranking improvement is claimed without new GSC or live-SERP evidence.

---

## 2. Live Google observations

Captured read-only from the existing authenticated Chrome session using a no-click UI helper. Evidence: `.seo-audit/visibility-recovery/google-*.txt`.

| # | Query | ND Noble observed? | Competitors/other surfaces observed | Notable SERP features |
|---:|---|---|---|---|
| 1 | `corporate training in coimbatore` | No | Sprintzeal, Qtree Technologies, DTCI, CP HR Services, Xcellence-Zone, Hire Minds Academy, Kambaa Academy, UrbanPro, Justdial | AI Overview, places pack with ratings, sponsored results, People also search for |
| 2 | `soft skills training in coimbatore` | No | ACTION DnA, CIT, ACTE, CloudSwan, Skillfloor, Marquerz Academy, Justdial, Government of Tamil Nadu | AI Overview, places pack, People also ask, directory listings |
| 3 | `corporate life skills training` | No | HRPro Solution, ResilienceWorks, Art of Living, Indian Leadership Academy, Prompt Personnel, Indeed, ACTION DnA | AI Overview, sponsored results, business profiles, People also ask |
| 4 | `english communication training in coimbatore` | No | FITA Academy, Aksent, Col's Calibre, Anglofone, Speaking Fever, Postulate, Ivar Academy, Justdial | AI Overview, sponsored results, places pack, video results, People also search for |
| 5 | `faculty development training in coimbatore` | No | GCT FDTC, Dr.N.G.P. Arts and Science College, Kongunadu Arts and Science College, Skill Radar, MCET, NFED India, Justdial | AI Overview, places, Instagram/Facebook posts, People also search for |
| 6 | `employability skills training in coimbatore` | No | Livewire Hopes, NCVTC, SVPISTM, Apponix, CIMAT, CIT, Tamil Nadu skill-training portal, Justdial | AI Overview, sponsored places, places pack, People also search for |

A targeted `Nschool Academy corporate training Coimbatore` capture was also taken. It showed a dedicated Nschool local page, knowledge panel with `4.6391 Google reviews`, LinkedIn `2.3K+ followers`, Instagram `770+ followers`, Facebook `940+ followers` and Justdial `4.6/5, 393 votes`. These are observations about Nschool only.

Detailed competitor page evidence, including titles, headings, page depth, internal links and schema types, is in `.seo-audit/visibility-recovery/competitor-evidence.md`.

---

## 3. Weekly target-query tracking

Target phrases are editorial targets derived from verified service vocabulary and observed SERP wording. They are **not** claims of search volume or ranking.

| Week | Date/window | Query | Target URL | Search intent | W0 live observation | W0 GSC state | W1 | W2 | W3 | W4 |
|---|---|---|---|---|---|---|---|---|---|---|
| W0 | `2026-11-29` | corporate training in Coimbatore | `/programmes/corporate-life-skills/` | Commercial investigation; team/programme enquiry | Absent from captured SERP | No data | Record | Record | Record | Record |
| W0 | `2026-11-29` | soft skills training in Coimbatore | `/programmes/life-skill-training/` | Commercial investigation; individuals and groups | Absent from captured SERP | No data | Record | Record | Record | Record |
| W0 | `2026-11-29` | corporate life skills training | `/programmes/corporate-life-skills/` | Commercial investigation; workplace behaviour and teamwork | Absent from captured SERP | No data | Record | Record | Record | Record |
| W0 | `2026-11-29` | English communication training in Coimbatore | `/programmes/english-communication-training/` | Commercial; spoken English and professional expression | Absent from captured SERP | No data | Record | Record | Record | Record |
| W0 | `2026-11-29` | faculty development training in Coimbatore | `/programmes/faculty-development-training/` | Commercial/institutional; educator development | Absent from captured SERP | No data | Record | Record | Record | Record |
| W0 | `2026-11-29` | employability skills training in Coimbatore | `/programmes/employability-and-placement-training/` | Commercial; resumes, interviews and work readiness | Absent from captured SERP | No data | Record | Record | Record | Record |

Weekly recording rule:

- **Live column:** record only what is seen in a fresh, no-click Google capture; include date, query, location context, visible ND Noble URL or `Absent`, and SERP features.
- **GSC column:** record only real values from authenticated GSC: clicks, impressions, CTR, average position and top queries. If GSC is processing/no-data, write the exact state.
- Do not convert a lab score, page depth, internal-link count or competitor review count into a ranking prediction.

### Weekly aggregate scoreboard

| Week | Date | Indexed URLs | Sitemap discovered pages | Impressions | Clicks | CTR | Average position | Target queries with impressions | Live SERPs with ND Noble |
|---|---|---:|---:|---|---|---|---|---:|---:|
| W0 | `2026-11-29` | 1 / 14 | 14 | `No data` | `No data` | `No data` | `No data` | `No data` | 0 / 6 |
| W1 | Not yet due | — | — | — | — | — | — | — | — |
| W2 | Not yet due | — | — | — | — | — | — | — | — |
| W3 | Not yet due | — | — | — | — | — | — | — | — |
| W4 | Not yet due | — | — | — | — | — | — | — | — |

---

## 4. Authenticated GSC metrics — exact states

Sources: `.seo-audit/growth-week0/inspection-summary.tsv`, `inspection-summary.json`, 14 `inspect-*.txt` files, `growth-baseline-sitemaps.txt`, and fresh captures `.seo-audit/visibility-recovery/gsc-performance-current.txt` and `gsc-page-indexing-current.txt`.

| GSC area | Exact state observed | Metrics available? | Status |
|---|---|---|---|
| Performance | `Processing data, please check again in a day or so`; `Last update: 3 hours ago`; `Top queries`, `Clicks`, `Impressions`, `No data` | No | BLOCKED |
| Page indexing | `Processing data, please check again in a day or so`; `Why pages aren't indexed` table also processing | No | BLOCKED |
| Insights | `No clicks for this time period` | Click totals only as `No clicks`; no query data | BLOCKED for growth metrics |
| Links | Processing/no data from Week 0 capture | No backlink data | BLOCKED |
| Crawl stats | `No data available yet`; probed crawl-stats URL `404` | No | BLOCKED |
| Core Web Vitals | `Not enough usage data in the last 90 days for this device type` for both device types | No field LCP/INP/CLS | BLOCKED |
| Sitemap | Row shows `Success`, discovered pages `14` | Discovery count only | PASSED |
| URL Inspection | 14 URLs inspected read-only; no new requests submitted | Indexing status available | PASSED |

### 14-URL indexing register

| # | URL | Indexing status | Last crawl | Google-selected canonical | User-declared canonical | Page indexing reason |
|---:|---|---|---|---|---|---|
| 1 | `/` | `URL is on Google` | `5 Nov 2026, 21:58:11` | `Inspected URL` | `None` | `Page is indexed`; crawled snapshot is GoDaddy parking lander |
| 2 | `/programmes/life-skill-training/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 3 | `/programmes/english-communication-training/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 4 | `/programmes/corporate-life-skills/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 5 | `/programmes/outbound-and-adventure-training/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 6 | `/programmes/career-counselling/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 7 | `/programmes/employability-and-placement-training/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 8 | `/programmes/hr-and-recruitment-assignment/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 9 | `/programmes/faculty-development-training/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 10 | `/insights/resume-building-job-readiness/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 11 | `/insights/communication-skills-hindustan/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 12 | `/insights/faculty-development-vv-vani/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 13 | `/insights/creative-learning-geetha-nair/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |
| 14 | `/insights/community-engagement-csr/` | `URL is not on Google` | Not available | Not available | Not available | `URL is unknown to Google` |

**Interpretation:** technical indexability passed 14/14 locally and live, but Google-side indexing has not progressed. Do not repeat prior one-time sitemap/indexing requests unless a URL genuinely changes.

---

## 5. Programme intent and target positioning

The page title, description, short introduction, FAQ set, benefits, enquiry prompt and CTA were aligned to each verified programme. No invented service, qualification, statistic, testimonial, client or outcome was added.

| Programme page | Explicit search intent | Target keyword | Visible positioning evidence | Enquiry CTA |
|---|---|---|---|---|
| Life Skill Training | Students, early-career individuals or groups seeking confidence, communication and everyday capability | `life skill training in Coimbatore` | Location-qualified short description and meta; FAQ on suitability for students/professionals | Discuss life skill training |
| English Communication Training | Students/professionals needing spoken English and clearer expression in meetings, interviews or presentations | `English communication training in Coimbatore` | Location-qualified title/meta/short; FAQ on workplace spoken English | Discuss English communication training |
| Corporate Life Skills | Organizations and teams seeking communication, collaboration, leadership and time-management development | `corporate life skills training in Coimbatore` | Location-qualified title/meta/short; FAQ on how corporate training is tailored | Discuss corporate training in Coimbatore |
| Outbound and Adventure Training | Teams/student groups wanting experiential teamwork, leadership and trust development | `outbound training in Coimbatore` | Experiential framing; FAQ on arranging teams in Coimbatore | Discuss outbound training |
| Career Counselling | Students and early-career people needing strengths awareness and pathway comparison | `career counselling in Coimbatore` | Strengths/pathways/goals framing; no outcome promise | Discuss career counselling |
| Employability and Placement Training | Students, graduates and early-career candidates preparing resumes, interviews and workplace readiness | `employability skills training in Coimbatore` | Verified resume/interview/workplace-readiness focus; FAQ on resume and interview preparation | Discuss employability training |
| HR and Recruitment Assignment Support | HR teams, coordinators and hiring panels needing clearer process, evaluation and follow-through | `HR recruitment training in Coimbatore` | Process/evaluation/coordination framing; no placement-agency claim | Discuss HR recruitment support |
| Faculty Development Training | School/college faculty or faculty groups seeking reflective practice and instructional approaches | `faculty development training in Coimbatore` | Verified educator-development focus; FAQ on school/college faculty groups | Discuss faculty development |

Supporting insight pages remain topic support only: resume building → employability; Hindustan College communication → English communication/life skills; VV Vani Vidyalaya faculty development → faculty development; creative learning → life skills/outbound; community engagement → corporate life skills. No new article was published.

---

## 6. Competitor changes and ND Noble response

| Competitor/observable pattern | Evidence from SERP/page fetch | ND Noble response | Status |
|---|---|---|---|
| Dedicated service-plus-location landing pages | Nschool, DTCI, CP HR, ACTION DnA, CIT, Skill Radar, FITA titles/H1s include service and location | Existing eight programme pages now use verified location-qualified titles/descriptions/intros; no new city pages | PASSED |
| Deeper service explanations | ACTE 7,299 words; Apponix 7,513; FITA 7,843 (HTML-observed) | Added verified benefits, one relevant FAQ per programme and clearer enquiry prompts; no fabricated curriculum or claims | PASSED, bounded |
| Internal topical networks | Skill Radar 41, DTCI 82, ACTE 96 unique same-host internal targets | Existing related-programme and insight links preserved; expansion deferred until owner-approved articles exist | PASSED with note |
| FAQPage/local schema | DTCI, Skill Radar and FITA show FAQPage plus local/organization schema | Added FAQPage schema built only from visible programme FAQs; no rating/review schema | PASSED |
| Maps/business profiles and reviews | Local SERPs repeatedly show Google business profiles and ratings for other providers | Owner-facing verification and outreach list prepared in §7; no profile created/edited | REQUIRES OWNER ACTION |
| Directory visibility | Justdial/UrbanPro surfaces with listing counts for competitors | Verified NAP/directory opportunities prepared; no duplicate or unapproved listing created | REQUIRES OWNER ACTION |
| Backlink authority | No reliable DA/DR/traffic dataset available | No authority score claimed; no purchased/spam links | BLOCKED / no action |

---

## 7. Authority and outreach opportunities — prepared only, none executed

All items below require owner approval or owner action. No external publishing, profile edit, link purchase, duplicate listing or testimonial request has been made.

| Opportunity | Why it is relevant from evidence | Required owner action | Status |
|---|---|---|---|
| Google Business Profile | Competitor local SERPs repeatedly show maps/business profiles and review counts; no verified ND Noble profile was found | Confirm whether an eligible profile already exists; claim/verify it rather than creating a duplicate; align exact name `ND-NOBLE`, phone `+91 97511 33577`, website and service area/address; add only owner-approved photos/services; invite genuine reviews from real clients without incentives | REQUIRES OWNER ACTION |
| Founder LinkedIn profile | Verified founder URL exists; Nschool SERP shows LinkedIn followership and profile surface | Confirm headline, website link and current ND—NOBLE description; keep founder profile as primary until a company page is verified | REQUIRES OWNER ACTION |
| Instagram | Verified handle `https://www.instagram.com/nd_noble` exists in site data | Confirm ownership, bio, website link, contact details and consistent branding | REQUIRES OWNER ACTION |
| YouTube | Verified handle `https://youtube.com/@nd-noble5` exists in site data | Confirm ownership, About text, links and branding | REQUIRES OWNER ACTION |
| Facebook | `SOCIAL_URL_PLACEHOLDER = '#'` remains; excluded from schema | Supply the verified official URL or approve removal of the placeholder; do not create a new page without authorization | REQUIRES OWNER ACTION |
| Bharathiar University | Existing published insight describes resume building and job readiness contribution | Ask permission to reference/link the published insight or verify the wording before any external mention | REQUIRES OWNER ACTION |
| Hindustan College | Existing published insight describes communication-skills facilitation | Ask permission to reference/link the insight before outreach or profile use | REQUIRES OWNER ACTION |
| VV Vani Vidyalaya | Existing published insight describes faculty-development initiatives | Ask permission to reference/link the insight before outreach or profile use | REQUIRES OWNER ACTION |
| Geetha Nair / creative-learning context | Existing published insight records an interaction focused on creative learning | Confirm how the interaction may be described publicly before any external reuse | REQUIRES OWNER ACTION |
| Education/CSR partners | Existing published insight describes participation without counts or impact claims | Identify eligible partners and obtain written approval before any joint post, link or mention | REQUIRES OWNER ACTION |
| Relevant local directories | Competitor SERPs show Justdial/UrbanPro-style listings | Use only verified name, phone, email, Coimbatore locality and website; no duplicate listing, paid placement or scraped entry | REQUIRES OWNER ACTION |

---

## 8. Deployment and verification record

| Field | Value |
|---|---|
| Worker | `nd-noble-website` |
| Deployment created | `2026-11-29T13:08:50.416Z` |
| Current version ID | `67290dbc-6bb5-47b4-ab6c-ef255255a787` |
| Previous active version / rollback target | `e34ad09f-c406-4da2-b761-2fd6b5c28c4b` (created `2026-11-29T12:32:49.345Z`) |
| Rollback command | `npx wrangler rollback e34ad09f-c406-4da2-b761-2fd6b5c28c4b --name nd-noble-website` (only if rollback is authorized) |
| Cloudflare deployment ID | Not exposed by `wrangler deploy`, `wrangler deployments list` or the authenticated dashboard without token extraction. The version ID and created timestamp above are the complete non-token record. |
| Previous deployment/version reference | `d757213a-5cce-4792-8b68-d6ffe01f7843` / `e34ad09f-c406-4da2-b761-2fd6b5c28c4b` |

Post-deploy verification:

| Check | Result | Evidence |
|---|---|---|
| `npm run build` | PASSED; 14 URLs, 14 prerendered pages; pre-existing chunk-size warning only | `.seo-audit/visibility-build.txt` |
| `npm run lint` | PASSED | `.seo-audit/visibility-lint.txt` |
| `validate.mjs` | PASSED; homepage JSON-LD valid, canonical/title/H1/OG present, 0 old-domain refs | `.seo-audit/visibility-validate.json` |
| `validate-schema.mjs` | PASSED; `failed: []`, no fake ratings/reviews | `.seo-audit/visibility-validate-schema.json` |
| `check-assets.mjs` | PASSED; 0 missing files, 0 missing anchors | `.seo-audit/visibility-check-assets.json` |
| `validate-all-pages.mjs` | PASSED; 14 pages, 14 sitemap URLs, `failures: []`, 0 images without dimensions | `.seo-audit/visibility-validate-all-pages.json` |
| `canonical-consistency.mjs` | PASSED for HTTPS canonical, HTTP→HTTPS 301, sitemap and robots | `.seo-audit/visibility-canonical.json` |
| `audit-indexability.mjs` post-deploy | PASSED; `routeCount: 14`, `indexableCount: 14`, `failedCount: 0` | `.seo-audit/visibility-indexability-postdeploy.json` |
| Production remote check | PASSED; `seoOk: true`, 14 sitemap URLs, 0 missing assets | `.seo-audit/visibility-remote-postdeploy.txt` |
| Production browser interaction | PASSED; 0 console messages, 0 network failures, working validation and modal states | `.seo-audit/visibility-interaction-production.json` |
| Live programme page spot-check | PASSED; location-qualified titles, CTA copy and FAQPage schema visible on production | Direct production fetch |
| Lighthouse mobile | Performance `0.93`, Accessibility `0.96`, Best practices `1.00`, SEO `1.00`; LCP `2.1 s`, CLS `0`; `unsized-images` score `1`, 0 items | `.seo-audit/lighthouse-visibility-mobile.json` |
| Lighthouse desktop | Performance `0.99`, Accessibility `0.96`, Best practices `1.00`, SEO `1.00`; LCP `0.7 s`, CLS `0.016`; `unsized-images` score `1`, 0 items | `.seo-audit/lighthouse-visibility-desktop.json` |

No DNS, SSL, HTTPS redirect, WWW routing, HSTS, Worker binding, Cloudflare security setting, EduNova or EduNova X change was made. Design, animations, images, typography, navigation and business logic were not changed.

---

## 9. Missing data register

| Item | Exact missing state | Status |
|---|---|---|
| GSC query data | Performance reports `No data`; top queries unavailable | BLOCKED |
| GSC clicks/impressions/CTR/average position | Not available; exact state recorded, not estimated | BLOCKED |
| GSC Page indexing report | `Processing data, please check again in a day or so` | BLOCKED |
| GSC Links/Crawl stats | Processing/no data; crawl-stats URL `404` | BLOCKED |
| GSC field Core Web Vitals | `Not enough usage data in the last 90 days for this device type` | BLOCKED |
| GSC API/OAuth | No authorized connector, token or MCP resource used | BLOCKED |
| CrUX API | `403 PERMISSION_DENIED` | BLOCKED |
| PageSpeed Insights API | `429`; PSI web URL `404` | BLOCKED |
| Backlink authority | No reliable third-party authority dataset available | BLOCKED |
| ND Noble business profile | No verified profile URL/ownership found | REQUIRES OWNER ACTION |
| Facebook URL | Placeholder `#` | REQUIRES OWNER ACTION |
| New article publication | No owner factual approval | REQUIRES OWNER ACTION |

---

## 10. Weekly procedure

1. Capture fresh no-click Google SERPs for the six priority queries; record only visible URLs/features.
2. Re-read authenticated GSC Performance and Page indexing; backfill only real values and preserve exact no-data states.
3. Re-inspect the 14 URLs read-only if a genuine change needs checking; submit no repeat indexing requests.
4. Update §3 weekly aggregate and §4 indexing register.
5. Compare any competitor SERP changes against §2; do not infer causation from a single capture.
6. Run content changes only when evidence supports them; validate, deploy and record version/rollback IDs.
7. Report ranking improvement only when live SERP presence or authenticated GSC metrics actually change.

No guaranteed ranking, traffic or timeline is promised.
