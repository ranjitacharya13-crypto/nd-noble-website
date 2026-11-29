# ND Noble — Google Visibility Transformation Master Report

Date: 2026-11-29
Branch: `seo/technical-foundation`
Production: `https://ndnoble.com/` · Worker `nd-noble-website` · deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`
Canonical: `https://ndnoble.com/` only. No `ndnoble.in`, no placeholder domain.

> **Status update (2026-11-29):** This master report is the pre-implementation audit and strategy record. The later authorized rollout added eight programme pages, five crawlable insight pages, route-specific metadata/schema, a 14-URL sitemap, internal links and conservative performance changes, then deployed them as deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`. Sections 11–13 describe the original approval-gated state and are superseded by `SEO_DEPLOYMENT_STATUS.md`, `ND_NOBLE_TECHNICAL_SEO_REPORT.md`, `ND_NOBLE_DEPLOYMENT_REPORT.md`, `ND_NOBLE_KEYWORD_STRATEGY.md`, `ND_NOBLE_CONTENT_STRATEGY.md`, `ND_NOBLE_PERFORMANCE_REPORT.md` and `ND_NOBLE_90_DAY_ROADMAP.md`. No DNS, SSL, HTTP→HTTPS redirect, WWW routing, HSTS, Worker binding, `edunova-x`, Google account, external profile, commit, or push was changed.

> **Indexability audit update (2026-11-29):** A fresh live audit found all 14 production URLs technically indexable: unique metadata, self-canonicals, prerendered content, no noindex/blocks, matching Googlebot user-agent responses, valid schema and internal inbound links. The live sitemap is valid with 14 unique URLs and matches all local sources. Authenticated GSC inspection then confirmed the `14 vs 1` state: Google's indexed homepage is an old GoDaddy parking snapshot crawled `5 Nov 2026`, all 13 subpages are `URL is unknown to Google`, and no referring sitemap is detected. A Lighthouse image-dimension defect was subsequently fixed and deployed as `e02a77a5-5069-4334-b671-2a56e89f093a` / `3025d958-5545-4352-9994-d2d6676f6c50`. Evidence, GSC actions and remaining owner items are in `ND_NOBLE_INDEXABILITY_AUDIT.md` and `ND_NOBLE_ZERO_BLOCKER_FINAL_REPORT.md`.

This report continues the existing production implementation. It does not restart or rebuild the project. No DNS, SSL, HTTP→HTTPS redirect, WWW routing, HSTS, Worker binding, `edunova-x`, Google account, external profile, commit, or push was changed.

## 0. Executive summary

| Finding | Classification |
|---|---|
| Technical foundation is healthy: canonical, sitemap, robots, HTTPS/WWW redirects, TLS, prerendering, no production `noindex`, Worker intact | PASSED |
| GSC Domain property verified by owner; sitemap submitted but `Couldn't fetch`, 0 discovered pages | Owner-reported; agent verification BLOCKED |
| No GSC credential/integration exists in the workspace; impressions, clicks, CTR, position, indexed URL count, URL inspection, crawl stats | BLOCKED / NOT TESTED |
| Ordinary web search did not surface any current `ndnoble.com` content page; one stale GoDaddy parked-domain snippet was returned for `site:ndnoble.com/` | PASSED as an observation; not GSC data |
| The one-page site genuinely offers 3 service pathways and 8 named programmes, plus founder/partners/insights content | PASSED |
| Major growth constraint: no crawlable URLs for individual services, articles, or provider profiles; generic title; no verified company profile or GBP | PASSED for diagnosis; fixes REQUIRE APPROVAL |
| A minimal, evidence-backed Organization schema enhancement was implemented locally | PASSED locally; deployment REQUIRES APPROVAL |

No ranking, traffic, CTR, conversion, indexing success, or field Core Web Vitals result is claimed.

---

## 1. Phase 1 — Actual Google visibility baseline

### 1.1 Verified Google data (Search Console)

| Check | State | Classification |
|---|---|---|
| GSC connector / Google OAuth / service account / `gcloud` in workspace | None found; only Cloudflare tooling exists | BLOCKED |
| Domain property `ndnoble.com` | Owner reports verified through Cloudflare | PASSED by owner report; agent cannot enumerate |
| Sitemap `https://ndnoble.com/sitemap.xml` | Owner reports submitted; status `Couldn't fetch`; 0 discovered pages | PASSED by owner report; agent verification BLOCKED |
| Homepage URL inspection | Not available to agent | BLOCKED |
| Indexed page count | Not available to agent | NOT TESTED |
| Impressions / clicks / CTR / average position | Not available to agent | NOT TESTED |
| Branded query impressions | Not available to agent | NOT TESTED |
| Crawl stats / page indexing errors | Not available to agent | NOT TESTED |

A fresh workspace search found no Google credential or Search Console integration. The agent will not request a Global API Key or invent GSC values. The sitemap endpoint itself was independently validated in `GOOGLE_SEARCH_CONSOLE_RECOVERY.md` (200 `application/xml`, valid XML, all variants, all user agents) — the GSC error is a stale fetch result, not a current site defect.

### 1.2 Ordinary web search observations

These are third-party search results visible to the agent, **not** Google Search Console data. They may lag the live index and do not prove current ranking positions.

| Query | Observation | Classification |
|---|---|---|
| `site:ndnoble.com` | Returned unrelated `barnesandnoble.com` substring matches; no current ND Noble page | PASSED as observation |
| `site:ndnoble.com/ "ND"` | Returned a stale snippet: "ndnoble.com is parked free, courtesy of GoDaddy.com" — no live site pages in the results shown | PASSED as observation; stale result |
| `ndnoble.com ND Noble training Coimbatore` | No `ndnoble.com` result in the results shown; founder LinkedIn and unrelated "NOBLE" training entities appeared | PASSED as observation |
| `"ND Noble" Coimbatore` | Founder LinkedIn, a Facebook page "Nd-Noble - Corporate Coaching & Consultancy, Coimbatore", YouTube training-camp videos, a Tamil news article, Instagram `@nd_noble` | PASSED as observation |
| `"ND Noble consultancy"` | Founder LinkedIn, YouTube/Facebook event content, Tamil news article; unrelated "Noble Consultancy" firms also appear | PASSED as observation |
| `"ND Noble official website"` | Unrelated Noble entities (Noble Supply, NOBLE, Norman Noble, Noble Desktop) dominated the results shown | PASSED as observation |

**Interpretation:** Search results still associate the domain name with a parked-page snapshot, and brand demand is currently represented by founder/social profiles rather than the official website. This is consistent with a very new canonical site that has not yet been reliably crawled. It is not proof of the index state; only GSC can confirm that.

### 1.3 Baseline answers

| Question | Answer | Classification |
|---|---|---|
| Is the homepage indexed? | Cannot confirm; GSC unavailable. Web search did not surface it. | NOT TESTED |
| Are other pages indexed? | No other pages exist to index — all content is on one URL. GSC count unavailable. | NOT TESTED |
| Does Google associate the domain with ND Noble brand? | Third-party results show brand activity on LinkedIn/Facebook/YouTube/news, but the official domain appears stale/parked in web search. | PASSED as observation; NOT TESTED in GSC |
| Which branded queries produce impressions? | Unknown; no GSC data. | BLOCKED |
| Which pages are missing? | All service/programme/insight content is present only as in-page sections; there are no dedicated URLs to be discovered. | PASSED for diagnosis |
| Are competitors appearing? | Yes — see §5. | PASSED as observation |

---

## 2. Phase 2 — Website content audit (site is the source of truth)

### 2.1 What actually exists

| Area | Content from source | Evidence |
|---|---|---|
| Positioning | "Excellence Begins With the Right Direction."; "An Expert Pinnacle Consultancy"; empowers individuals and organizations through professional training, coaching and learning experiences | `src/components/Hero.jsx`, `About.jsx`, `index.html` |
| 3 service pathways | Corporate Life Skills (People & Performance); Trending Tech Savvy (Digital & Future); Outbound & Adventure (Experience & Growth), each with lead, description, topics, two images, enquiry CTA | `src/data/site.js` `services`, `Services.jsx` |
| 8 named programmes | Life Skill Training; English Communication Training; Corporate Life Skills; Outbound and Adventure Training; Career Counselling; Employability and Placement Training; HR and Recruitment Assignment; Faculty Development Training — each with a one-sentence description | `src/components/Programmes.jsx` |
| Approach | 5 steps: Understand, Strategize, Develop, Transform, Excel | `src/data/site.js` `approachSteps`, `Approach.jsx` |
| Why ND-NOBLE | 5 reasons: experience-led, practical learning, people-focused, innovative methodologies, continuous development | `src/data/site.js` `reasons`, `WhyNoble.jsx` |
| Certification | Certificate of Completion for participants who successfully complete programmes | `CertificateSection.jsx` |
| Founder | Nelson Dcruz — L&D Consultant, Corporate Trainer, Soft Skills Coach, Mentor, Motivational Speaker; 30+ years; Executive MBA, DECE, AI Tools Workshop | `Founder.jsx` |
| Insights | 5 in-page modal articles: Resume Building & Job Readiness (Bharathiar University), Communication Skills (Hindustan College), Faculty Development (VV Vani Vidyalaya), Creative Learning (Geetha Nair interaction), Community Engagement (Education & CSR) | `src/data/site.js` `news`, `News.jsx` |
| Partners | Deltafy, Bodhi Training Hub, Empower India HR, Grammar Box English Hub, SECFORGTEK SOLUTIONS | `src/data/site.js` `partners` |
| Published proof points | 3+ decades, 150+ programs, 50+ organizations, 98% satisfaction (site's own published figures; not independently verified) | `src/data/site.js` `stats` |
| Contact | `mail.nelsondcruz@gmail.com`, `+91 97511 33577`, Coimbatore, Tamil Nadu, India; enquiry form; LinkedIn/Instagram/YouTube links; Facebook is a `#` placeholder | `Contact.jsx` |

### 2.2 Content weaknesses and opportunities

| Weakness | Evidence | Opportunity | Classification |
|---|---|---|---|
| All services are sections on one URL; no crawlable service URLs | `App.jsx` renders one `<main>` with anchors only | Dedicated landing pages for genuine services (§6) | REQUIRES APPROVAL |
| Programme descriptions are one sentence each | `Programmes.jsx` | Expand with audience, outcomes, format, FAQs using only verified facts | REQUIRES APPROVAL |
| Generic title "ND Noble \| Official Website" | `index.html` | Add brand variant, category and location without keyword stuffing | REQUIRES APPROVAL |
| Generic meta description, no location/service terms | `index.html` | Rewrite to include services + Coimbatore, preserving truthful claims | REQUIRES APPROVAL |
| Insights are JS modals with no URLs | `News.jsx` | Publish as crawlable articles with internal links | REQUIRES APPROVAL |
| Duplicate concept: "Corporate Life Skills" appears in both 3-pathway and 8-programme lists | `site.js` vs `Programmes.jsx` | Consolidate into one canonical service URL; cross-link instead of duplicating | REQUIRES APPROVAL |
| "Trending Tech Savvy" is a marketing label, not a searchable phrase | `site.js` | Keep the brand label but pair it with an understandable descriptor (digital/technology awareness training) | REQUIRES APPROVAL |
| Services offered in title but not explained: English communication, career counselling, employability, faculty development, HR/recruitment | `Programmes.jsx` | Each deserves a substantive explanation before it can rank | REQUIRES APPROVAL |
| Facebook link is `#` placeholder | `Contact.jsx` | Remove or replace only with owner-supplied verified URL | REQUIRES APPROVAL |
| Contact email is a personal Gmail address | `Contact.jsx` | Use a branded mailbox only if it genuinely exists | REQUIRES APPROVAL |
| No `sameAs` to official company profiles; founder LinkedIn conflated with brand | original `index.html` | Local schema enhancement implemented (§11); company profile still needs verification | PASSED locally; REQUIRES APPROVAL to deploy |

No new service was invented. Every opportunity maps to content already present on the site.

---

## 3. Phase 3 — Keyword strategy

Search volumes are **NOT TESTED** — no verified keyword-volume tool or GSC data was available. Competition is a qualitative observation from the search results shown, not a measured difficulty score.

### 3.1 Branded / navigational

| Keyword | Intent | Landing page | Competition (observed) | Volume | Business relevance | Content opportunity | Priority |
|---|---|---|---|---|---|---|---|
| ND Noble | Navigational | Homepage | High ambiguity with Barnes & Noble, NOBLE, Noble Consulting | NOT TESTED | Core | Brand clarity in title, schema, profiles | P0 |
| ND-NOBLE | Navigational | Homepage | Low; official hyphenated brand | NOT TESTED | Core | Standardize brand string | P0 |
| ND Noble Coimbatore | Local navigational | Homepage + contact | Low; founder/social results dominate | NOT TESTED | Core | Location in metadata + schema (done locally) | P0 |
| ND Noble consultancy | Navigational/evaluative | Homepage | Unrelated Noble Consultancy firms appear | NOT TESTED | Core | "An Expert Pinnacle Consultancy" already on site; reinforce | P0 |
| ND Noble official website | Navigational | Homepage | Unrelated entities dominate | NOT TESTED | Core | Canonical + consistent identity | P1 |
| ND Noble corporate training | Evaluative | Corporate Life Skills page (proposed) | Founder LinkedIn only | NOT TESTED | High | Dedicated service page | P1 |
| Nelson Dcruz ND Noble | Navigational | Founder section / founder page | Founder LinkedIn ranks | NOT TESTED | High | Founder entity schema (done locally) | P1 |

### 3.2 Service keywords

| Keyword | Intent | Landing page | Competition (observed) | Volume | Relevance | Opportunity | Priority |
|---|---|---|---|---|---|---|---|
| corporate life skills training | Commercial | Corporate Life Skills page (proposed) | National providers (Mentora, Getting Roots) | NOT TESTED | Core | Existing 3-pathway service | P0 |
| corporate training in Coimbatore | Local commercial | Corporate Life Skills / hub | UrbanPro, SkillHub, N-School, ACTE | NOT TESTED | Core | Local proof + event examples | P0 |
| soft skills training Coimbatore | Local commercial | Life Skill Training page (proposed) | Action DnA, ACTE, The People Catalyst | NOT TESTED | Core | Existing programme | P0 |
| English communication training | Commercial | English Communication page (proposed) | Many national providers | NOT TESTED | High | Existing programme; Hindustan College example | P1 |
| employability skills training | Commercial | Employability & Placement page (proposed) | ACTE, Placement institutes | NOT TESTED | High | Bharathiar University example | P1 |
| faculty development training | Commercial | Faculty Development page (proposed) | IIT M LEAP, colleges, Skill Radar | NOT TESTED | High | VV Vani Vidyalaya example | P1 |
| career counselling Coimbatore | Local commercial | Career Counselling page (proposed) | Counsellors/directories | NOT TESTED | Medium | Existing programme | P2 |
| digital skills training / AI awareness training | Commercial | Trending Tech Savvy page (proposed) | Tech training firms; partner SECFORGTEK | NOT TESTED | Medium | Existing pathway + partner | P2 |
| experiential learning / outbound training Coimbatore | Commercial | Outbound & Adventure page (proposed) | Nehru "NOBLE" programme (name collision), Noble Training Academy | NOT TESTED | High | Existing pathway + partner Bodhi | P1 |
| HR and recruitment assignment support | Commercial | HR & Recruitment page (proposed) | HR consultancies | NOT TESTED | Medium | Existing programme; Empower India HR partner | P2 |

### 3.3 Geographic and informational

| Keyword cluster | Intent | Landing page | Notes | Priority |
|---|---|---|---|---|
| training company Coimbatore / Tamil Nadu / India | Local commercial | Homepage + service pages | Only use published location: Coimbatore, Tamil Nadu, India; no invented service area | P1 |
| why corporate life skills matter | Informational | Article (proposed) | Connect to Corporate Life Skills | P2 |
| improving English communication at work | Informational | Article (proposed) | Connect to English Communication | P2 |
| employability skills for students | Informational | Article (proposed) | Connect to Employability & Placement | P2 |
| benefits of outbound training for teams | Informational | Article (proposed) | Connect to Outbound & Adventure | P2 |
| how to choose a corporate training provider | Informational | Article (proposed) | Use the published 5-step approach as the framework | P3 |

Keyword cannibalization rule: one primary URL per intent cluster. "Corporate Life Skills" gets one canonical page; other pages link to it rather than repeat it. No keyword stuffing; every phrase must correspond to visible, truthful content.

---

## 4. Phase 4 — Technical SEO audit

| Area | Current state | Classification |
|---|---|---|
| Unique title tags | One title, `ND Noble \| Official Website`; generic but unique | PASSED technically; improvement REQUIRES APPROVAL |
| Meta descriptions | One, unique, non-empty; no location/service modifiers | PASSED technically; improvement REQUIRES APPROVAL |
| Canonical URLs | One `https://ndnoble.com/` in HTML, OG, sitemap, robots | PASSED |
| H1 / hierarchy | 1 `h1`; `RevealText` defaults to `h2`; cards use `h3`; one `h2` in enquiry panel and article modal | PASSED |
| Open Graph | type, site_name, locale, url, title, description, absolute image + dimensions + alt | PASSED |
| Twitter metadata | `summary_large_image`, title, description, image, alt | PASSED |
| JSON-LD | `Organization`, `WebSite`, `WebPage`; enhanced locally with contact, address, sameAs, founder (§11) | PASSED locally; deployment REQUIRES APPROVAL |
| BreadcrumbList | Not applicable — one page with in-page anchors, no breadcrumb UI | NOT APPLICABLE |
| Service schema | Not added; services are sections, not pages with own URLs. Add only with dedicated pages. | REQUIRES APPROVAL |
| Internal links | 44 links; 9 in-page anchors checked, 0 missing; all service CTAs go to `#contact` | PASSED; deeper linking REQUIRES APPROVAL |
| Image alt text | All `<img>` have alt; duplicate marquee logos intentionally empty with `aria-hidden` | PASSED |
| Image dimensions | No `width`/`height` attributes; measured CLS is 0, so no observed layout shift | PASSED with note; hardening REQUIRES APPROVAL |
| Mobile usability | Viewport meta present; responsive Tailwind breakpoints; prior visual regression passed | PASSED |
| Crawlability / indexability | `Allow: /`, no `noindex`, no `X-Robots-Tag` on production, valid sitemap | PASSED (see `GOOGLE_SEARCH_CONSOLE_RECOVERY.md`) |
| Page speed | Lab Performance 74, LCP 6.5 s, CLS 0, TBT 90 ms; field data unavailable | PASSED as lab evidence; field NOT TESTED |
| XML sitemap | Valid, 1 canonical URL, matches local/build/live hashes | PASSED |
| robots.txt | Correct directives and sitemap line | PASSED |
| Broken links | 0 missing local paths, 0 broken images in live browser check | PASSED |
| Duplicate content | No duplicate URLs; one conceptual overlap between service paths and programme list | PASSED technically; consolidation REQUIRES APPROVAL |
| Cache/security headers | `_headers` present; HSTS unchanged/out of scope | PASSED |

### Structured data audit detail

| Property | Before | After local change | Evidence |
|---|---|---|---|
| `Organization.name`, `alternateName`, `url`, `description`, `slogan`, `logo` | Present | Unchanged | `index.html` |
| `email`, `telephone` | Absent | Added from visible contact details | `Contact.jsx` |
| `address` (Coimbatore, Tamil Nadu, IN) | Absent | Added from visible location | `Contact.jsx` |
| `sameAs` (Instagram, YouTube) | Absent | Added from visible official links; Facebook placeholder excluded | `Contact.jsx` |
| `founder` Person (Nelson Dcruz + LinkedIn) | Absent | Added from visible founder profile | `Founder.jsx`, `Contact.jsx` |
| `aggregateRating`, `review`, fake ratings | Absent | Absent | `validate-schema.mjs` |
| Placeholder domains | Absent | Absent | `validate-schema.mjs` |

BreadcrumbList and Service schema are deliberately not added yet: they require real page URLs and visible page content. No unsupported property was invented.

---

## 5. Phase 5 — Brand identity for Google

| Element | Current state | Action | Classification |
|---|---|---|---|
| Brand string | "ND Noble" in metadata, "ND—NOBLE" in design; "ND-NOBLE" in schema `alternateName` | Standardize without changing visual design; metadata change | REQUIRES APPROVAL |
| What ND Noble is | "An Expert Pinnacle Consultancy" + "expert pinnacle consultancy focused on empowering individuals and organizations" | Already visible; reinforce in metadata/articles | PASSED |
| Services | 3 pathways + 8 programmes visible | Add crawlable pages (§6) | REQUIRES APPROVAL |
| Who it serves | Individuals, students, educators, organizations; corporate professionals | Already visible in copy | PASSED |
| Where it operates | Coimbatore, Tamil Nadu, India | Added to local schema; keep only published geography | PASSED locally |
| Distinctiveness | Experience-led, practical, people-focused, innovative, continuous development; founder's 30+ years; named partners | Already visible; use in articles/pages with permission | PASSED |
| Contact | Gmail + phone + form | Branded mailbox only if real | REQUIRES APPROVAL |
| Official social links | LinkedIn (founder), Instagram `@nd_noble`, YouTube `@nd-noble5`; Facebook `#` | Add company page only if verified; replace/remove Facebook placeholder | REQUIRES APPROVAL |
| Google Business Profile | No verified listing found in searches performed; agent cannot access Google | Owner must check existing profile before creating anything; no duplicate | BLOCKED / REQUIRES APPROVAL |

Do not create a duplicate GBP, a fake company LinkedIn page, or invent NAP details.

---

## 6. Phase 6 — Service landing page strategy

The site is a single-page experience by design. New pages must be **additive crawlable content**, not a redesign, and must not alter existing sections, animations, or navigation.

| Proposed URL | Genuine service? | Evidence on site | Priority | Approval |
|---|---|---|---|---|
| `/services/corporate-life-skills/` | Yes | 3-pathway service + 8-programme entry | P0 | REQUIRES APPROVAL |
| `/services/english-communication/` | Yes | Programme + Hindustan College insight | P0 | REQUIRES APPROVAL |
| `/services/employability-and-placement/` | Yes | Programme + Bharathiar University insight | P0 | REQUIRES APPROVAL |
| `/services/faculty-development/` | Yes | Programme + VV Vani Vidyalaya insight | P1 | REQUIRES APPROVAL |
| `/services/outbound-and-adventure/` | Yes | Pathway + programme + partner | P1 | REQUIRES APPROVAL |
| `/services/trending-tech-savvy/` | Yes (rename for search: digital & technology awareness) | Pathway + partner | P2 | REQUIRES APPROVAL |
| `/services/career-counselling/` | Yes | Programme | P2 | REQUIRES APPROVAL |
| `/services/hr-and-recruitment/` | Yes | Programme + partner | P2 | REQUIRES APPROVAL |
| `/about/`, `/contact/` | Not initially | Existing anchors are sufficient; add only if needed | P3 | REQUIRES APPROVAL |

Every page must include: unique search-focused title, clear H1, original useful explanation, intended audience, learning outcomes, delivery approach, real named examples where already published, relevant FAQs using only verified facts, internal links to related services and enquiry, a clear CTA, and a canonical self-URL. No thin or AI-spam pages. No new pages were created in this phase.

---

## 7. Phase 7 — Brand authority opportunities

| Opportunity | Evidence / current state | Ethical action | Classification |
|---|---|---|---|
| Founder LinkedIn | Ranks for brand queries; profile states ND-NOBLE role | Keep as founder entity, not the organization's `sameAs` | PASSED for research; REQUIRES APPROVAL to edit |
| Official company LinkedIn | Not found in searches performed | Verify before creating; no duplicate | REQUIRES APPROVAL |
| Instagram `@nd_noble`, YouTube `@nd-noble5` | Linked from the site | Keep NAP/handle consistency; added to local schema | PASSED locally |
| Facebook | `#` placeholder on site; an external "Nd-Noble" page exists | Owner must supply the verified official URL | REQUIRES APPROVAL |
| Partner cross-links | 5 named partners on site | Link only with permission; already linked where URLs exist | PASSED for research |
| Published events | Tamil news article, YouTube training camps, college sessions | Seek citations/links from event hosts; no fabricated coverage | REQUIRES APPROVAL |
| Case studies/testimonials | No verified client quotes in source | Obtain written permission before publishing | REQUIRES APPROVAL |
| Directories | No verified listing found | Only reputable, relevant, factual listings; no mass submission | REQUIRES APPROVAL |
| Backlinks | None verified | No purchase, no spam, no fake listings | REQUIRES APPROVAL |

---

## 8. Phase 8 — Content and topical authority plan

Nothing in this section was published. All items require approval.

| Article | Real intent | Connect to | Resource requirement |
|---|---|---|---|
| Why corporate life skills matter in modern workplaces | Informational | Corporate Life Skills | Use published approach reasons; no invented statistics |
| Improving English communication at work | Informational | English Communication | Use published programme description + Hindustan College example |
| Employability skills students need before placement | Informational | Employability & Placement | Use Bharathiar University example |
| Leadership and teamwork through experiential learning | Informational | Outbound & Adventure | Use published pathway + partner info with permission |
| What faculty development programmes should cover | Informational | Faculty Development | Use VV Vani Vidyalaya example |
| Digital and AI awareness for non-technical teams | Informational | Trending Tech Savvy | Use published pathway + partner link |
| How to choose a corporate training provider | Evaluative | 5-step Approach section | Use published Understand→Excel framework |

Proposed 30-day calendar (approval-gated): week 1 two service pages; week 2 two service pages + title/meta update; week 3 three articles + internal links; week 4 remaining service pages + review GSC data. Dates are not commitments and no publishing occurred.

---

## 9. Phase 9 — Performance findings

Prior lab results (not field CWV): Performance 74, Accessibility 96, Best Practices 100, SEO 100; FCP 2.0 s, LCP 6.5 s, CLS 0, TBT 90 ms, Speed Index 3.5 s, TTI 6.7 s.

| Bottleneck | Evidence | Decision |
|---|---|---|
| LCP element is animated hero paragraph | TTFB 317 ms; element render delay 2,837 ms; opacity 0 + `delay: 1.45`, `duration: 0.9` in `Hero.jsx` | Fix REQUIRES APPROVAL — protected animation |
| Intro curtain overlays hero | `App.jsx` removes it 500 ms after hydration and fades 500 ms | Fix REQUIRES APPROVAL |
| Render-blocking Google Fonts + 7 font files | Lighthouse estimates ~630 ms potential saving | Fix REQUIRES APPROVAL — protected typography |
| 605 kB JS / 670 ms evaluation / 84 KiB unused | Framer Motion, GSAP, Lenis, React | Fix REQUIRES APPROVAL — full interaction QA |
| Hero video `preload="auto"` ~985 kB | Competes for early bandwidth; not the LCP resource | Fix REQUIRES APPROVAL |
| Workshop JPEG ~1.03 MB | Lazy/low priority; not the LCP resource | Fix REQUIRES APPROVAL |
| Cloudflare TTFB/caching | TTFB 317 ms; hashed assets immutable; healthy | PASSED; do not change Cloudflare |

No performance code was changed in this phase. Desktop/mobile visual regression from prior phases remains the applicable baseline; no new visual regression run was needed because no visual code changed.

---

## 10. Phase 10 — Google Search Console monitoring plan

Owner actions only; the agent has no authorized Google integration.

| Check | How | Cadence | Status |
|---|---|---|---|
| Sitemap status / Last read / Discovered URLs | GSC → Sitemaps | After one resubmission, then 24–72 h | BLOCKED; see `GOOGLE_SEARCH_CONSOLE_RECOVERY.md` §8 |
| Indexed URLs | GSC → Page Indexing | Weekly | BLOCKED |
| Page indexing errors | GSC → Page Indexing | Weekly | BLOCKED |
| Crawl stats (Googlebot codes) | GSC → Crawl Stats | When data exists | NOT TESTED |
| Branded / service queries | GSC → Performance → Queries | Weekly | BLOCKED |
| Impressions / clicks / CTR / average position | GSC → Performance | Weekly | BLOCKED |
| Core Web Vitals field data | GSC / CrUX | When enough traffic exists | NOT TESTED |
| Request indexing | Only for eligible important pages, once each | Only after clean live test | REQUIRES OWNER ACTION |

No indexing success is claimed. Do not repeatedly request indexing.

---

## 11. Phase 11 — Changes implemented and change plans

### 11.1 Implemented locally (not deployed)

| Field | Value |
|---|---|
| Root cause addressed | Search engines cannot reliably connect the website entity to its published contact details and official profiles |
| Affected file | `index.html` (Organization JSON-LD only) |
| Exact modification | Added `email`, `telephone`, `address` (Coimbatore / Tamil Nadu / IN), `sameAs` (Instagram + YouTube), and `founder` Person (Nelson Dcruz + LinkedIn) to the existing Organization node |
| Expected benefit | Stronger entity clarity and consistent NAP/profile association; no visual or behavioral change |
| Risk | Low; metadata only. Google may ignore it. Facebook placeholder deliberately excluded |
| Validation | `npm run build` PASSED; `npm run lint` PASSED; `validate.mjs` PASSED; `validate-schema.mjs` PASSED (all source cross-checks) |
| Rollback | Remove the added keys from the Organization node and rebuild |
| Status | Local file modified; production still serves prior schema; deployment REQUIRES APPROVAL |

Evidence: `.seo-audit/build-visibility.txt`, `.seo-audit/lint-visibility.txt`, `.seo-audit/validate-visibility.json`, `.seo-audit/validate-schema.json`.

### 11.2 Awaiting approval (exact change plan)

| Change | Files | Benefit | Risk / test | Classification |
|---|---|---|---|---|
| Rewrite title to include brand variant + category + location | `index.html` | Better intent match for brand/service/local queries | SERP copy change only; preview + production verify | REQUIRES APPROVAL |
| Rewrite meta description and OG/Twitter descriptions | `index.html` | Better snippet relevance | SERP copy change only | REQUIRES APPROVAL |
| Add dedicated service landing pages | New `src` routes + sitemap entries | Crawlable URLs for real services | Requires content review, design-consistent templates, build/lint, visual regression, sitemap update, deployment | REQUIRES APPROVAL |
| Publish insight articles as URLs | New content + sitemap entries | Informational intent capture | Requires original content approval and internal links | REQUIRES APPROVAL |
| BreadcrumbList / Service schema | `index.html` or page templates | Richer entity understanding | Only after real pages exist | REQUIRES APPROVAL |
| Add `width`/`height` to images | `src/components/ui/index.jsx`, `Partners.jsx` | CLS hardening | Visual QA required | REQUIRES APPROVAL |
| Replace/remove Facebook `#` placeholder | `src/components/Contact.jsx` | Trust consistency | Requires verified URL from owner | REQUIRES APPROVAL |
| Branded mailbox | Contact section + schema | Trust consistency | Only if mailbox really exists | REQUIRES APPROVAL |
| Company LinkedIn / GBP verification | External | Entity authority | Owner must confirm ownership; no duplicates | REQUIRES APPROVAL |
| LCP/animation/font/video/image experiments | `Hero.jsx`, `App.jsx`, `index.html`, media | Lab LCP reduction | Protected design; matched desktop/mobile visual regression | REQUIRES APPROVAL |
| Deploy local schema change | `index.html` | Makes enhancement live | Preview check, then authorized deploy | REQUIRES APPROVAL |

No commit, push, production deploy, Cloudflare change, external profile change, or publication was performed.

---

## 12. Next 30-day SEO action plan

| Week | Owner-gated action | Success criterion | Classification |
|---|---|---|---|
| 1 | Check GSC sitemap Last read; resubmit once if stale. Approve title/meta change and schema deployment. | Last read advances; approved copy deployed | REQUIRES APPROVAL |
| 1 | Verify whether a company LinkedIn page and GBP already exist. | Written confirmation of ownership/existence | REQUIRES APPROVAL |
| 2 | Approve and build first four service pages (Corporate Life Skills, English Communication, Employability, Faculty Development) with unique metadata, content, FAQs, internal links. | Build/lint passes; preview verified; sitemap updated before deploy | REQUIRES APPROVAL |
| 2 | Replace/remove Facebook placeholder; decide branded mailbox. | Verified URL/email only | REQUIRES APPROVAL |
| 3 | Publish 2–3 approved articles from §8; add internal links from related services. | Crawlable URLs and canonical self-references | REQUIRES APPROVAL |
| 3 | Run GSC URL Inspection on homepage and new service pages; request indexing once where eligible. | GSC-confirmed statuses; no repeated requests | REQUIRES APPROVAL |
| 4 | Add remaining service pages and BreadcrumbList/Service schema; update sitemap. | Valid XML; unique URLs; no duplicate intent | REQUIRES APPROVAL |
| 4 | Review GSC performance, indexing, crawl stats; decide one LCP experiment with visual QA. | Data-driven decision; no ranking guarantee | REQUIRES APPROVAL |

Ongoing: no DNS/SSL/redirect/HSTS/Worker binding changes; no `edunova-x`; no commit/push without authorization.

---

## 13. Final classification

| Task | Classification |
|---|---|
| Live site, redirect, TLS, sitemap, robots, Workers Assets audit | PASSED |
| Content audit against site source of truth | PASSED |
| GSC property verification | PASSED by owner report; agent verification BLOCKED |
| GSC sitemap status, URL inspection, indexing, impressions, clicks, CTR, position, crawl stats | BLOCKED |
| Actual indexed page count | NOT TESTED via GSC; 0 current `ndnoble.com` pages surfaced in web searches performed |
| Branded search findings from ordinary web search | PASSED as observations, not GSC data |
| Keyword/intent map and competitor research | PASSED; search volumes NOT TESTED |
| Technical SEO audit | PASSED where observable; improvements REQUIRES APPROVAL |
| Structured data audit and local Organization enhancement | PASSED locally; deployment REQUIRES APPROVAL |
| Brand authority research | PASSED for research; profile/GBP changes REQUIRES APPROVAL |
| Service landing page strategy | PASSED for evaluation; creation REQUIRES APPROVAL |
| Content/topical plan and calendar | PASSED for preparation; publishing REQUIRES APPROVAL |
| Performance investigation and lab evidence | PASSED; field CWV NOT TESTED; optimizations REQUIRES APPROVAL |
| Production deploy of any change | REQUIRES APPROVAL; not performed |
| Indexing, ranking, traffic, CTR, conversion | NOT TESTED; no verified data |
| DNS/SSL/redirect/WWW/HSTS/Worker binding/edunova-x | Untouched; explicitly out of scope |
| Commit / push / destructive Git action | Not performed |

## 14. Evidence index

- `GOOGLE_SEARCH_CONSOLE_RECOVERY.md`, `CLOUDFLARE_DEPLOYMENT_REPORT.md`, `SEO_DEPLOYMENT_STATUS.md`, `SEO_STRATEGY.md`, `GOOGLE_SEARCH_VISIBILITY_PLAN.md`, `PERFORMANCE_AUDIT.md`
- `index.html`, `src/App.jsx`, `src/data/site.js`, `src/components/*.jsx`, `public/sitemap.xml`, `public/robots.txt`, `public/_headers`, `wrangler.jsonc`
- `.seo-audit/sitemap-diagnostics.json`, `.seo-audit/browser-gsc-recovery.json`, `.seo-audit/prod-perf-details.json`, `.seo-audit/prod-contrast-details.json`
- `.seo-audit/build-visibility.txt`, `.seo-audit/lint-visibility.txt`, `.seo-audit/validate-visibility.json`, `.seo-audit/validate-schema.mjs`, `.seo-audit/validate-schema.json`

## 15. Explicitly not claimed

- No indexing, ranking, traffic, impression, click, CTR, conversion, or field Core Web Vitals result.
- No verified search volume or keyword difficulty score.
- No first-page or instant-indexing guarantee.
- No fake reviews, ratings, testimonials, partnerships, press coverage, business listings, or service claims.
- No Google account, GBP, social profile, DNS, SSL, redirect, HSTS, Worker, or production change by the agent.
