# ND Noble — SEO Implementation Plan (Review and Approval Gated)

Date: 2026-11-29
Branch: `seo/technical-foundation`
Production: `https://ndnoble.com/` · Worker `nd-noble-website`
Canonical: `https://ndnoble.com/` only

> **Status update (2026-11-29):** This document is the historical review/approval plan. The user subsequently authorized full implementation, and the resulting 14-route SEO rollout was built, validated, and deployed to `nd-noble-website` as deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`. Current status is in `SEO_DEPLOYMENT_STATUS.md`, `ND_NOBLE_TECHNICAL_SEO_REPORT.md`, `ND_NOBLE_DEPLOYMENT_REPORT.md`, and `ENGINEERING_CHANGELOG.md`. The sections below remain useful as the source-of-truth review and rollback rationale, but “REQUIRES APPROVAL” statements are superseded where implementation is recorded as complete.

This document originally reviewed `ND_NOBLE_GOOGLE_VISIBILITY_MASTER_REPORT.md` and the then-local SEO changes, then presented a prioritized implementation plan. It was written before implementation authorization. No DNS, SSL, redirect, WWW, HSTS, Worker binding, `edunova-x`, GSC, external profile, commit, or push action was performed at any point.

Only read-only verification commands and local evidence files were created for this review. The plan's proposed new pages, schema, links and performance experiments were later implemented under the separate authorization.

---

## 0. Review outcome

| Review item | Result | Classification |
|---|---|---|
| Every proposed change checked against actual site source | All mapped to visible content or explicitly blocked pending owner facts | PASSED |
| Organization JSON-LD accuracy and consistency | Locally valid and source-consistent; one brand-variant improvement identified | PASSED with approval-gated refinement |
| Founder identity | Source-verified and publicly consistent with LinkedIn/web results; ownership certification still owner-only | PASSED for research; owner confirmation required |
| Contact email/phone/location | Source-verified in `Contact.jsx`; real-world/business validity not independently proven | PASSED for source consistency; owner confirmation required |
| Social links | Instagram/YouTube/Founder LinkedIn source-verified and publicly observable; official ownership not independently proven | PASSED for source consistency; owner confirmation required |
| Unsupported claims | Identified site-published but unsubstantiated metrics/credentials and a non-date used in `<time>` | PASSED for detection; do not amplify until verified |
| Current metadata accuracy | Truthful but generic; brand variant and category/location can be improved | PASSED technically; improvement REQUIRES APPROVAL |
| Build, lint, SEO validator, schema validator, asset/anchor checks | All passed on current local state | PASSED |
| GSC indexing/impressions/clicks/CTR/position/crawl stats | No authorized data source | BLOCKED / NOT TESTED |
| Field Core Web Vitals | No field data available | NOT TESTED |

---

## 1. Verification evidence

### 1.1 Files reviewed

- `ND_NOBLE_GOOGLE_VISIBILITY_MASTER_REPORT.md`
- `index.html`
- `src/data/site.js`
- `src/App.jsx`
- `src/components/About.jsx`, `Services.jsx`, `Programmes.jsx`, `Founder.jsx`, `News.jsx`, `Contact.jsx`, `Footer.jsx`
- `src/components/ui/index.jsx`
- `public/sitemap.xml`, `public/robots.txt`, `public/favicon.svg`, `public/images/*`, `public/videos/*`
- `SEO_STRATEGY.md`, `SEO_IMPLEMENTATION.md`, `PERFORMANCE_AUDIT.md`, `SEO_DEPLOYMENT_STATUS.md`, `GOOGLE_SEARCH_CONSOLE_RECOVERY.md`
- `.seo-audit/validate.mjs`, `.seo-audit/validate-schema.mjs`, `.seo-audit/check-assets.mjs`

### 1.2 Local validation results

| Check | Result | Classification |
|---|---|---|
| `npm run build` | Passed; 2,594 modules; `dist/index.html` 5.34 kB; JS 605.38 kB with a chunk-size warning; 192,760 characters prerendered | PASSED with non-blocking warning |
| `npm run lint` | Passed with no reported errors | PASSED |
| `.seo-audit/validate.mjs` | JSON-LD valid; canonical `https://ndnoble.com/`; one `h1`; hero/contact prerendered; OG/Twitter images present; 0 old-domain references | PASSED |
| `.seo-audit/validate-schema.mjs` | 15/15 source cross-checks passed; 0 failures | PASSED |
| `.seo-audit/check-assets.mjs` | 14 local paths checked, 0 missing; 9 anchors checked, 0 missing | PASSED |
| Image/OG dimension check | OG image `WhatsApp Image 2026-11-25 at 1.15.43 PM.jpeg` is 1600×1200, matching `og:image:width`/`height` | PASSED |
| External public observation | Instagram handle `nd_noble`, YouTube channel titled `ND-NOBLE 5`, founder LinkedIn result all consistent with site links | PASSED as observation; ownership NOT TESTED |

Evidence files: `.seo-audit/build-plan-review.txt`, `.seo-audit/lint-plan-review.txt`, `.seo-audit/validate-plan-review.json`, `.seo-audit/validate-schema-plan-review.json`, `.seo-audit/check-assets-plan-review.json`.

---

## 2. Source-of-truth verification matrix

| Item | Actual site evidence | Public observation | Verification decision |
|---|---|---|---|
| Primary brand strings | Metadata uses `ND Noble`; design uses `ND—NOBLE`; schema uses `name: ND Noble`, `alternateName: ND-NOBLE`; About/Hero use “An Expert Pinnacle Consultancy” | Public searches associate `ND-NOBLE` and founder LinkedIn most consistently; unhyphenated “Noble” is ambiguous | Truthful but inconsistent. Recommend one primary metadata string: `ND-NOBLE`, with `ND Noble` and `ND—NOBLE` as alternates. REQUIRES APPROVAL |
| What ND Noble is | “expert pinnacle consultancy”; professional training, coaching, learning experiences | Founder LinkedIn says ND-NOBLE L&D/soft skills/corporate training | Accurate. Do not invent legal entity type, founding date, accreditation, or awards |
| Founder | `Founder.jsx`: Nelson Dcruz, founder, L&D Consultant, Corporate Trainer, Soft Skills Coach, Mentor, Motivational Speaker; 30+ years claimed | LinkedIn search result states learning & development/soft skill/corporate training at ND-NOBLE since April 2024 | Source-consistent and publicly plausible. Real-world identity confirmation remains owner-only |
| Contact email | `mail.nelsondcruz@gmail.com` visible and linked in `Contact.jsx`; schema matches exactly | Not independently verified | Source-verified; owner must confirm this is the intended public business contact |
| Phone | `+91 97511 33577` visible and `tel:+919751133577`; schema matches | Not independently verified | Source-verified; owner must confirm |
| Location | `Coimbatore, Tamil Nadu, India` visible; schema has locality/region/country | Not independently verified | Source-verified; do not add street, postcode, service area, hours, or map data |
| LinkedIn | Founder profile URL in `Contact.jsx`; schema founder `sameAs` | Search result confirms Nelson Dcruz profile and ND-NOBLE role; direct fetch blocked by LinkedIn HTTP 999 | Acceptable as founder profile. Do not present it as the company LinkedIn page |
| Instagram | `https://www.instagram.com/nd_noble` in `Contact.jsx`; schema `sameAs` normalized without tracking parameter | Search result shows `nd_noble` posting faculty-development content in Nov 2026 | Source-consistent/publicly observable. Owner should confirm official control |
| YouTube | `https://youtube.com/@nd-noble5` in `Contact.jsx`; schema `sameAs` normalized | Channel page title returned `ND-NOBLE 5`; earlier searches surfaced training-camp videos | Source-consistent/publicly observable. Owner should confirm official control |
| Facebook | `SOCIAL_URL_PLACEHOLDER = '#'` in `Contact.jsx`; visible link is marked as placeholder | External “Nd-Noble” page appeared in searches, but not proven official | Correctly excluded from schema. Replace/remove only with owner-supplied verified URL. REQUIRES APPROVAL |
| Eight programmes | `Programmes.jsx` lists all eight titles and one-sentence focus statements | Not independently needed | Verified. These are the only programme pages to build in phase 1 |
| Three expertise pathways | `site.js` lists Corporate Life Skills, Trending Tech Savvy, Outbound & Adventure | Not independently needed | Verified as homepage thematic groupings. Do not create extra duplicate service pages |
| Insights | `news` array has five items with title/excerpt/one-paragraph body; modals only | Earlier searches found related public event/video activity | Verified, but current bodies are too thin for indexable articles. REQUIRES APPROVAL and expanded copy |
| Numbers | `3+`, `150+`, `50+`, `98%` in `stats` | Not independently verified | Site-published only. Do not add to schema/new pages or call them verified until substantiated |
| Founder qualifications | `Executive MBA — Kuvvempu University`, `DECE`, `AI Tools Workshop — Be10x` | Not independently verified | Site-published. “Kuvvempu” may need spelling confirmation; do not transcribe into schema/new pages until owner confirms |
| Partners | Five named partners with logos; some external links | External ownership/endorsement not independently verified | Keep as-is; do not add partner schema or claim endorsement without permission |
| OG image | 1600×1200 training photo, absolute canonical URL, alt text | File exists locally and dimensions match | PASSED |

---

## 3. Review findings

### 3.1 Organization JSON-LD review

Current local change: added `email`, `telephone`, `address`, `sameAs`, and `founder` to the existing `Organization` node in `index.html`.

| Check | Finding | Classification |
|---|---|---|
| JSON syntax and graph IDs | Parses; stable `@id`s; `Organization`, `WebSite`, `WebPage` graph | PASSED |
| Canonical consistency | All URLs use `https://ndnoble.com/` | PASSED |
| Email/telephone/address | Exact match to visible `Contact.jsx` source | PASSED for consistency |
| Instagram/YouTube | Exact handles match source; tracking query parameters removed | PASSED |
| Facebook placeholder | Excluded from `sameAs` | PASSED |
| Founder | Name matches visible source; LinkedIn `sameAs` matches visible source and public search | PASSED for source/public consistency |
| Ratings/reviews/awards | None added | PASSED |
| Placeholder domains | None present | PASSED |
| Brand variant | `alternateName` contains `ND-NOBLE` but not the design form `ND—NOBLE` | Needs approval to refine |
| `WebPage.name` | Still `ND Noble | Official Website`; should track any approved title change | Needs approval to refine |
| Business mailbox | Personal Gmail is source-accurate but not a branded business identity | Owner decision required |
| `areaServed`, `foundingDate`, legal name, hours | Absent; correctly not invented | PASSED |

**Conclusion:** The local JSON-LD enhancement is accurate relative to the website and validation-safe. It is not yet live. A small brand-variant/title-sync refinement is recommended before deployment.

### 3.2 Unsupported or incorrect information to avoid amplifying

| Item | Issue | Required handling |
|---|---|---|
| `150+ programs`, `50+ organizations`, `98% satisfaction`, `3+ decades` | Published on site but no supporting evidence in source | Leave homepage untouched; do not repeat in schema, new page copy, metadata, or external profiles unless owner substantiates |
| “over 30 years” founder experience | Published on site; not independently verified | Do not add to JSON-LD or new pages without owner confirmation |
| `Kuvvempu University` | Possible spelling issue; source says this exact string | Owner must confirm exact institution name before reuse |
| `AI Tools Workshop — Be10x` | A workshop, not a degree/accreditation | Do not present as a formal qualification in schema/new pages |
| Insight `date` values | `Bharathiar University`, `Hindustan College`, etc. are institutions/context labels, not publication dates | Do not create `datePublished`, `Article` schema, or `<time datetime>` from them |
| “Latest News & Insights” | Implies dated news, but no dates exist | Optional owner-approved rename to “Insights from Our Work” or “Professional Experience Highlights”; do not change unilaterally |
| Partner relationships | Names/logos visible; permission/endorsement status unknown | Do not add Partner/Organization relationship schema or claim endorsement |
| Official company profiles/GBP | Not found/verified | Do not create or claim; owner must check existing ownership first |

### 3.3 Current metadata review

| Element | Current | Assessment |
|---|---|---|
| `<title>` | `ND Noble | Official Website` | Accurate and unambiguous about official domain, but generic; misses the distinctive `ND-NOBLE` brand variant and category/location |
| Meta description | Generic but truthful; derived from visible services/audiences | Accurate; can be sharpened with concrete programme categories and Coimbatore base |
| `robots` | `index, follow, max-image-preview:large` | Correct |
| Canonical | `https://ndnoble.com/` | Correct |
| OG/Twitter | Absolute image, dimensions, alt present; descriptions mirror meta | Technically complete; should mirror any approved copy update |
| `og:locale` | `en_US` | Not false, but `en_IN` may better reflect published location; optional owner decision |
| `WebPage.name`/description | Match current title/description | Must be synchronized if metadata changes |

Recommended approval-gated drafts:

- Title (49 chars): `ND-NOBLE | Training & Consultancy in Coimbatore`
- Meta description (159 chars): `ND-NOBLE offers corporate life skills, communication, employability, faculty development and outbound training in Coimbatore for individuals and organizations.`

These use only published brand, category and location facts. No “best”, “top”, “certified”, ranking, or client-result claim is included.

---

## 4. Prioritized implementation plan

Priority definitions:

- **P0** — low-risk, evidence-complete; implement first after approval.
- **P1** — highest SEO growth potential; requires content/page approval.
- **P2** — adds crawlable insights and internal links; requires approved copy.
- **P3** — structured data that depends on real page URLs.
- **P4** — performance/image experiments with design risk; run one at a time.
- **P5** — owner-dependent trust/profile work.

### 4.1 Master priority table

| # | Priority | Change | Expected benefit | Risk | Rollback | Classification |
|---|---|---|---|---|---|---|
| 1 | P0 | Rewrite homepage `title`, meta description, OG/Twitter title/description, `WebPage.name`/description using the drafts in §3.3 | Better brand/category/location intent match; more informative SERP snippet | SERP copy changes only; no visual/layout risk | Restore prior strings in `index.html` from backup/diff and rebuild | REQUIRES APPROVAL |
| 2 | P0 | Align brand strings: primary `ND-NOBLE`; `alternateName`: `ND Noble`, `ND—NOBLE`; keep visible design unchanged | Reduces brand ambiguity while preserving design | Metadata/entity change only | Restore prior schema block and rebuild | REQUIRES APPROVAL |
| 3 | P0 | Deploy the already-local Organization contact/address/social/founder schema enhancement | Stronger entity consistency; no visual change | Google may ignore; personal Gmail remains a trust weakness | Remove added JSON-LD keys and rebuild; deployment rollback only if previously deployed | Local change PASSED; deployment REQUIRES APPROVAL |
| 4 | P0 | Create a single business-data source (e.g., `src/data/business.js`) used by `Contact.jsx`, footer and JSON-LD generator where practical | Prevents future NAP/social drift | Small refactor; must not alter rendered UI | Restore prior imports/values and rebuild; visual regression | REQUIRES APPROVAL |
| 5 | P1 | Build eight crawlable programme landing pages (URLs in §5) | Gives Google real URLs for existing services; enables internal links, titles, schema and future GSC measurement | Biggest content/design risk; thin content risk; duplicate-intent risk | Remove new route/page/content/sitemap files and revert links from backups; rebuild | REQUIRES APPROVAL |
| 6 | P1 | Update `public/sitemap.xml` with homepage + eight programme URLs only after pages exist | Makes new URLs discoverable | Wrong/stale URLs could be submitted | Restore prior one-URL sitemap from backup | REQUIRES APPROVAL |
| 7 | P2 | Add crawlable insight/article URLs for the five existing `news` items; keep modal design if desired but provide a real `href` | Converts JS-only previews into indexable content | Current bodies are one paragraph each; publishing as-is would be thin | Remove new content/routes and restore `News.jsx` from backup | REQUIRES APPROVAL; needs expanded copy |
| 8 | P2 | Add internal links from programme cards, homepage pathway sections, insights and CTAs to the correct canonical pages | Helps discovery and topical clustering; reduces orphan pages | Link changes can affect layout/animation | Revert only the added link components/attributes and rebuild | REQUIRES APPROVAL |
| 9 | P3 | Add `BreadcrumbList` and minimal `Service` schema to each programme page | Better entity/context signals; no visual change | Invalid schema if fields are unsupported; no rich-result guarantee | Remove those nodes from page templates and rebuild | REQUIRES APPROVAL after pages exist |
| 10 | P4 | Add explicit `width`/`height` to `<img>` in `ImageReveal` and partner logos | CLS hardening; measured CLS is already 0 | Incorrect dimensions could distort layout | Restore original attributes and rebuild; visual QA | REQUIRES APPROVAL |
| 11 | P4 | Experiment with hero LCP: make LCP text visible earlier without changing final appearance; then test curtain timing separately | Largest lab LCP improvement; no claim of field gain | Protected animation/intro design | Restore original `Hero.jsx`/`App.jsx` values from backup; matched desktop/mobile visual regression | REQUIRES APPROVAL |
| 12 | P4 | Test font delivery optimization using the same typefaces (critical subset/self-host/preload) | Could reduce render-blocking CSS and font chain | Typography timing must remain visually equivalent | Restore original `<link>` tags/CSS; font visual regression | REQUIRES APPROVAL |
| 13 | P4 | Test `preload="metadata"` or deferred video attach for hero video | Frees ~984 kB from early load on cold connections | Autoplay smoothness/visual behavior may change | Restore `preload="auto"`/original attach logic; video QA | REQUIRES APPROVAL |
| 14 | P4 | Create visually equivalent optimized WebP/AVIF copies of large JPEGs after comparison | Potential large byte reduction; not expected to fix LCP | Images/fonts/brand are protected; quality must be approved | Keep originals; revert `src` values to original filenames | REQUIRES APPROVAL |
| 15 | P5 | Replace/remove Facebook `#`; decide branded mailbox; verify company LinkedIn/GBP | Trust/NAP consistency | External/profile changes are out of agent scope | Restore prior values only if changed locally | REQUIRES OWNER INPUT + APPROVAL |

### 4.2 Explicitly not proposed

- No new services beyond the eight published programme names.
- No standalone “Trending Tech Savvy” page in phase 1: it has no one-to-one programme body, so a page would likely be thin or duplicate the homepage pathway.
- No awards, testimonials, ratings, review schema, prices, durations, accreditation, founding date, legal entity claims, or invented service areas.
- No Cloudflare, DNS, SSL, redirect, WWW, HSTS, Worker binding, `edunova-x`, GSC, Google Business Profile, or social profile mutation.
- No repeated indexing requests, mass directory submissions, paid links, or fake listings.

---

## 5. Eight programme landing pages

### 5.1 Canonical URL map

| # | Source title (`Programmes.jsx`) | Proposed URL | Primary purpose |
|---|---|---|---|
| 1 | Life Skill Training | `/programmes/life-skill-training/` | Personal development, confidence, communication, interpersonal capability |
| 2 | English Communication Training | `/programmes/english-communication-training/` | Spoken English, professional communication, fluency, presentation |
| 3 | Corporate Life Skills | `/programmes/corporate-life-skills/` | Workplace behaviour, teamwork, leadership, time management |
| 4 | Outbound and Adventure Training | `/programmes/outbound-and-adventure-training/` | Experiential outdoor learning, collaboration, leadership, trust |
| 5 | Career Counselling | `/programmes/career-counselling/` | Career awareness, strengths, pathways, goals |
| 6 | Employability and Placement Training | `/programmes/employability-and-placement-training/` | Interview preparation, resume development, workplace readiness |
| 7 | HR and Recruitment Assignment | `/programmes/hr-and-recruitment-assignment/` | Recruitment process, candidate evaluation, interviewing, HR coordination |
| 8 | Faculty Development Training | `/programmes/faculty-development-training/` | Teaching effectiveness, instructional practice, continuous learning |

### 5.2 Duplicate prevention

The homepage has three thematic “Expertise” pathways. Do **not** create separate indexable pages for them in phase 1:

- `Corporate Life Skills` pathway → canonical page `/programmes/corporate-life-skills/`.
- `Outbound & Adventure` pathway → canonical page `/programmes/outbound-and-adventure-training/`.
- `Trending Tech Savvy` pathway → keep as a homepage-only theme until unique, approved content exists.

Each programme page gets one self-canonical URL. No `/services/*` and `/programmes/*` versions of the same offering.

### 5.3 Required content template

Each page must include, using only approved facts:

1. Unique title and meta description based on the published programme title/focus.
2. One H1 matching the published programme title.
3. A 2–3 paragraph original introduction expanding the existing one-sentence focus without new claims.
4. “Who this is for” drawn only from published audiences: individuals, students, educators, organizations, corporate professionals.
5. “What it focuses on” drawn from the exact `Programmes.jsx` focus statement.
6. “How ND—NOBLE approaches it” using the published Understand → Strategize → Develop → Transform → Excel steps.
7. A real, related example where already published:
   - Employability → Bharathiar University resume/job-readiness item.
   - English Communication → Hindustan College communication item.
   - Faculty Development → VV Vani Vidyalaya faculty-development item.
   - Other programmes → no invented case study.
8. Internal links to 2–3 related programmes and the existing enquiry CTA.
9. Self-referencing canonical, `BreadcrumbList`, and minimal `Service` schema after approval.
10. Same typography, palette, spacing system, motion components, images and responsive behavior as the existing site.

No new page should be published with only the existing one-sentence card text. That would be thin content.

---

## 6. Crawlable insights plan

Current `news` items are professional-experience highlights with one-paragraph bodies and no publication dates. They are displayed through JavaScript modals, so the content is not available as a normal URL.

| Proposed URL | Source item | Approval needed before publishing |
|---|---|---|
| `/insights/resume-building-job-readiness/` | Resume Building and Job Readiness | Expanded original copy; permission to reference Bharathiar University context |
| `/insights/communication-skills-hindustan/` | Communication Skills | Expanded copy; permission to reference Hindustan College context |
| `/insights/faculty-development-vv-vani/` | Faculty Development | Expanded copy; permission to reference VV Vani Vidyalaya context |
| `/insights/creative-learning-geetha-nair/` | Creative Learning | Owner confirmation of the interaction and naming |
| `/insights/community-engagement-csr/` | Community Engagement | Owner confirmation of specific initiatives before adding detail |

Implementation approach after approval:

- Keep the existing visual card and modal interaction if desired, but add a visible crawlable link to the full article URL.
- Publish the full article content at the URL, not only inside the modal.
- Do not add `Article` schema until real publication/modification dates and an author are supplied. The current `date` field is an institution label, not a date.
- Add internal links from each article to the related programme page and from that programme page back to the article.
- Add these URLs to `sitemap.xml` only after they are live and validated.

---

## 7. Internal linking map

| From | To | Rule |
|---|---|---|
| Homepage programme card | Matching `/programmes/*` page | Add “Learn more” without changing card design or removing existing CTA |
| Homepage pathway: Corporate Life Skills | `/programmes/corporate-life-skills/` | One canonical target |
| Homepage pathway: Outbound & Adventure | `/programmes/outbound-and-adventure-training/` | One canonical target |
| Homepage pathway: Trending Tech Savvy | No new page in phase 1 | Do not link to a thin duplicate |
| Life Skill Training page | English Communication, Career Counselling | Related capability themes |
| English Communication page | Corporate Life Skills, Employability | Workplace communication themes |
| Corporate Life Skills page | Life Skill Training, Outbound, HR/Recruitment | People/performance themes |
| Outbound page | Corporate Life Skills, Life Skill Training | Teamwork/leadership themes |
| Career Counselling page | Employability, Life Skill Training | Career-path themes |
| Employability page | Career Counselling, English Communication, resume article | Placement-readiness cluster |
| HR/Recruitment page | Corporate Life Skills, Faculty Development | Organization/people-development themes |
| Faculty Development page | Corporate Life Skills, faculty article | Educator-development cluster |
| Insights | Matching programme page | Only where genuinely related |
| All new pages | Existing `#contact` section | Preserve existing enquiry form and scroll behavior |

No link should use an unapproved social URL, external profile, or placeholder `#`.

---

## 8. Structured data plan for future pages

### 8.1 Homepage

Keep `Organization`, `WebSite`, `WebPage`. Recommended approval-gated refinements:

- `name`: `ND-NOBLE`
- `alternateName`: `["ND Noble", "ND—NOBLE"]`
- Keep verified contact/address/social/founder values.
- Keep founder LinkedIn under `founder.sameAs`, not organization `sameAs`.
- Sync `WebPage.name` with the approved `<title>`.
- Add no ratings, reviews, awards, founding date, legal name, or service area.

### 8.2 Programme pages

Add one `Service` node and one `BreadcrumbList` per page. Minimal safe fields:

- `name`: published programme title.
- `description`: visible approved page description only.
- `serviceType`: published programme title.
- `provider`: reference `https://ndnoble.com/#organization`.
- `url`: self-canonical URL.
- `@id`: page-specific stable ID.

Breadcrumb: `Home → Programme title`. Do not invent a `/programmes/` index page solely to create a third breadcrumb level.

Do not add:

- `offers`, `price`, `priceRange`
- `duration`, `courseMode`, `courseCode`
- `areaServed`, `availableChannel`, hours
- `aggregateRating`, `review`
- partner/endorsement relationships
- unsupported alumni/client claims

`Course` schema was considered but is not recommended until a real curriculum, duration and delivery structure are approved. `Service` is the safer fit for the current published information.

### 8.3 Insight pages

Defer `Article` schema until real `datePublished`, `dateModified`, and author are provided. Until then, use normal crawlable HTML with correct headings and internal links only.

---

## 9. Image and Core Web Vitals plan

Current lab evidence only: Performance 74, Accessibility 96, Best Practices 100, SEO 100; FCP 2.0 s, LCP 6.5 s, CLS 0, TBT 90 ms, Speed Index 3.5 s, TTI 6.7 s. Field CWV are NOT TESTED.

| Experiment | Evidence | Expected benefit | Risk / validation | Rollback | Status |
|---|---|---|---|---|---|
| Add intrinsic `width`/`height` to images | `ImageReveal` renders `<img>` with CSS-controlled dimensions and no attributes | CLS hardening; CLS currently 0 | Low visual risk; verify desktop/mobile crops and watermark visibility | Restore original attributes and rebuild | REQUIRES APPROVAL |
| Make hero paragraph visible in initial paint | Prerendered paragraph is `opacity:0`; `Hero.jsx` uses `delay: 1.45`, `duration: 0.9` | Potentially ~1.5–2.3 s lab LCP reduction | Protected animation; final state must be pixel-equivalent; reduced-motion check | Restore original motion props | REQUIRES APPROVAL |
| Shorten/defer intro curtain | `App.jsx` removes curtain after 500 ms and fades 500 ms | Could improve visual start/LCP | Protected intro animation; no-JS presentation check | Restore original curtain logic | REQUIRES APPROVAL |
| Optimize font delivery without changing typeface | Google Fonts CSS is render-blocking; 7 font families/weights requested | Potential ~630 ms render-blocking saving | Typography must remain identical; swap timing check | Restore original font tags | REQUIRES APPROVAL |
| Test video `preload="metadata"` | `preload="auto"` downloads ~984 kB immediately | Better cold-connection bandwidth; not the LCP resource | Autoplay behavior/QA required | Restore `preload="auto"` | REQUIRES APPROVAL |
| Visually equivalent image re-encoding | Workshop JPEG is 3120×4160, 1,027,541 bytes | Large byte reduction | Images are protected; preserve aspect ratio, watermark and framing | Keep originals; restore original `src` filenames | REQUIRES APPROVAL |
| Keep Cloudflare caching as-is | TTFB 317 ms; hashed assets immutable; images/video cached | Avoids unnecessary risk | No change | Not applicable | PASSED; no change proposed |

Run one performance experiment at a time, with matched desktop/mobile visual regression and Lighthouse lab comparison. No field-CWV improvement is claimed in advance.

---

## 10. Consistent business contact and social information

| Field | Current source | Decision needed |
|---|---|---|
| Name | `ND Noble` / `ND—NOBLE` / `ND-NOBLE` | Approve one primary metadata/schema form |
| Email | `mail.nelsondcruz@gmail.com` | Owner confirms this is the intended public business mailbox; branded mailbox only if it truly exists |
| Phone | `+91 97511 33577` | Owner confirms |
| Location | `Coimbatore, Tamil Nadu, India` | Owner confirms; no street/postcode unless supplied |
| Instagram | `nd_noble` | Owner confirms official control; schema can use normalized URL |
| YouTube | `@nd-noble5` | Owner confirms official control; schema can use normalized URL |
| LinkedIn | Founder profile only | Do not label as company LinkedIn; verify whether a company page exists |
| Facebook | `#` placeholder | Owner supplies verified URL or approves removal |
| GBP | Not verified/found | Owner checks existing listing; no duplicate creation |

Implementation after approval: centralize these values so visible contact links, footer and structured data cannot drift. Do not add unsupported social profiles or business categories.

---

## 11. Ready vs approval-gated vs blocked

### 11.1 Ready to implement after explicit approval

These are evidence-complete; none has been implemented in this phase:

1. Homepage title/meta/OG/Twitter/`WebPage.name` rewrite from §3.3.
2. Brand-string/schema consistency refinement from §8.1.
3. Deployment of the already-local Organization schema enhancement.
4. One business-data source refactor using only current visible values.
5. Eight programme page templates/content briefs from §5, subject to final copy approval before publishing.
6. Internal-link map from §7.
7. Validator/sitemap updates tied to approved URLs.
8. Image dimension attribute plan and LCP experiment specifications from §9.

### 11.2 Requires owner information before implementation

1. Branded mailbox or confirmation of the current Gmail address.
2. Verified Facebook URL or removal approval.
3. Confirmation of official Instagram/YouTube ownership.
4. Company LinkedIn existence/ownership; no creation by agent.
5. Google Business Profile existence/ownership; no creation by agent.
6. Real dates/authors for insight articles.
7. Permission to name institutions/partners in expanded copy.
8. Substantiation for `150+`, `50+`, `98%`, `3+ decades`, and “over 30 years”.
9. Exact spelling of `Kuvvempu University` and whether workshop entries should be listed as qualifications.
10. Approval to change “Latest News & Insights” heading or any visible design copy.

### 11.3 Blocked

1. GSC indexed URL count, URL inspection, impressions, clicks, CTR, average position, crawl stats.
2. Field Core Web Vitals.
3. Direct Cloudflare rule/settings reads requiring authorized API access.
4. External profile verification requiring owner login.

### 11.4 Not recommended

1. Publishing thin programme or article pages.
2. Creating a standalone Trending Tech Savvy page without unique approved content.
3. Adding Service/Breadcrumb/Article schema before the corresponding real pages/copy exist.
4. Adding fake or unverified ratings, reviews, awards, endorsements, testimonials, dates or NAP details.
5. Repeated GSC indexing requests or mass directory/backlink activity.

---

## 12. Validation and rollback procedure for any future implementation

Before any deployment:

1. Run `npm run build` and `npm run lint`.
2. Run `.seo-audit/validate.mjs`, `.seo-audit/validate-schema.mjs`, `.seo-audit/check-assets.mjs`.
3. For new pages: validate XML sitemap, unique canonicals, unique titles/descriptions, one H1 per page, no orphan pages, no placeholder domains, 0 broken internal links, 0 missing images.
4. For schema: parse JSON-LD, verify every property against visible page content, and confirm no ratings/reviews/prices/durations were invented.
5. For design/performance changes: capture matched desktop and mobile screenshots before/after, check reduced-motion behavior, forms, navigation, anchors, images and responsiveness.
6. Preview-review must be approved before any deploy request.

Rollback rules:

- Restore prior values/files from a plan-specific backup or approved diff; do not use destructive Git commands.
- Remove newly created page/content/route files and revert sitemap/internal-link entries.
- Remove newly added schema nodes.
- Restore original image attributes, media filenames, `preload` values, font tags and motion props.
- If a rollback were needed after an authorized deployment, use the previously approved deployment reference; no rollback is needed now because nothing was deployed.
- Never rollback Cloudflare/DNS/SSL/WWW/HSTS/Worker binding because this plan does not touch them.

---

## 13. Final classification

| Task | Classification |
|---|---|
| Review of master report and current local changes | PASSED |
| Verification against actual website source | PASSED |
| Organization JSON-LD source consistency | PASSED |
| JSON-LD schema deployment | REQUIRES APPROVAL; local only |
| Founder/contact/social/location source verification | PASSED; real-world confirmation owner-only |
| Unsupported-claim detection | PASSED |
| Current metadata technical accuracy | PASSED |
| Metadata improvement | REQUIRES APPROVAL |
| Programme landing page strategy | PASSED for planning; creation REQUIRES APPROVAL |
| Insight crawlability strategy | PASSED for planning; publishing REQUIRES APPROVAL and expanded copy |
| Internal linking map | PASSED for planning; implementation REQUIRES APPROVAL |
| BreadcrumbList/Service schema plan | PASSED for planning; implementation REQUIRES APPROVAL after pages exist |
| Image/CWV experiment plan | PASSED for investigation; all changes REQUIRES APPROVAL |
| GSC data and field CWV | BLOCKED / NOT TESTED |
| Cloudflare, DNS, SSL, redirects, WWW, HSTS, Worker bindings, `edunova-x` | Untouched; out of scope |
| External profile/GBP actions | REQUIRES OWNER ACTION + APPROVAL |
| Production deploy, commit, push | REQUIRES APPROVAL; not performed |

No indexing, ranking, traffic, CTR, conversion, or field-Core-Web-Vitals benefit is claimed. No fake business claims or unsupported content were added.
