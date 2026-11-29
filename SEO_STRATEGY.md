# ND Noble — SEO Strategy

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production canonical: `https://ndnoble.com/`  
Status: technical foundation built, preview-verified, and deployed to production under explicit authorization; external publishing and Google/platform changes remain blocked or unauthorized. The later 14-URL implementation and its keyword/content/performance details are recorded in `ND_NOBLE_KEYWORD_STRATEGY.md`, `ND_NOBLE_CONTENT_STRATEGY.md`, `ND_NOBLE_TECHNICAL_SEO_REPORT.md`, `ND_NOBLE_PERFORMANCE_REPORT.md` and `SEO_DEPLOYMENT_STATUS.md`.

## 1. Scope and principles

This strategy covers the only approved canonical origin, `https://ndnoble.com/`. It does not introduce `ndnoble.in`, a staging domain, or any placeholder domain.

The strategy is constrained by the design/function lock:

- Preserve layout, typography, colors, fonts, imagery, animation, navigation, forms, and business logic.
- Do not redesign or rewrite components to improve scores.
- Do not claim indexing, ranking, traffic, or real-user Core Web Vitals without verified data.
- Do not modify Google Business Profile, social accounts, DNS, SSL, redirects, or Cloudflare production settings without approval.

## 2. Verified technical foundation

The following are implemented in `dist/` and verified on the approved preview:

| Item | State |
|---|---|
| Title | One `ND Noble | Official Website` |
| Meta description | One unique, non-empty description |
| Canonical | One `https://ndnoble.com/` |
| Robots meta | `index, follow, max-image-preview:large` |
| Open Graph / Twitter Card | Present, canonical URLs, absolute OG image |
| JSON-LD | Valid graph with `Organization`, `WebSite`, `WebPage` |
| `robots.txt` | Allows crawling and references canonical sitemap |
| `sitemap.xml` | One canonical HTTPS URL |
| Prerender | Full app HTML in `dist/index.html`; React 19 hydration in `src/main.jsx` |
| Internal anchors | 9 checked, 0 missing |
| Local assets | 14 local checks, 0 missing |
| Old-domain references | 0 |

Remote preview SEO Lighthouse is 69 only because Cloudflare adds `X-Robots-Tag: noindex` to `workers.dev` Preview URLs. The same build served locally scores 100 for SEO. After the authorized release, production serves the new title and canonical `https://ndnoble.com/`; its Lighthouse SEO score is 100.

## 3. Brand and search-landscape findings

Public research found that the hyphenated name **ND-NOBLE** is the consistent official brand, while unhyphenated “ND Noble” is ambiguous and competes with Barnes & Noble, Noble Corporation, Noble Consulting, and other “Noble” entities. The founder's LinkedIn profile is the most consistently relevant third-party result. The official site links LinkedIn, Instagram, and YouTube; the Facebook link is still a placeholder `#`. No verified company LinkedIn page, Google Business listing, or directory presence was found in the searches performed.

These are observations from public sources, not ranking, traffic, or impression data. Google Search Console access is unavailable, so current index status and search performance remain unknown.

## 4. Keyword and intent map

### Branded / navigational
- `ND-NOBLE`, `ND Noble`, `ND Noble consultancy`
- `ND Noble official website`, `ND Noble training`
- `ND Noble Coimbatore`, `Nelson Dcruz ND Noble`

Objective: make the canonical site the unambiguous primary result for the exact brand. Consistency of the brand string and a correct canonical are the highest-priority technical actions.

### Service / evaluative
Map to the eight programmes already published on the site:

- life skills training for professionals
- English communication training for professionals
- corporate life skills training
- outbound and adventure training for teams
- career counselling for students and graduates
- employability and placement training
- HR and recruitment assignment support
- faculty development training for educators

Current gap: these programmes exist as names in a single React page, without dedicated crawlable URLs, descriptions, formats, outcomes, or FAQs.

### Commercial / procurement
- corporate training company in Coimbatore
- soft skills training institute Coimbatore
- corporate trainer Coimbatore
- faculty development programme Coimbatore
- placement training institute Coimbatore
- hire outbound training facilitator Coimbatore

Location language is limited to Coimbatore, Tamil Nadu, India because that is published on the site and founder profile. No neighbourhood, pin code, or unverified service-area claim should be added.

### Informational
- how to choose a corporate training provider
- soft skills vs life skills for professionals
- benefits of outbound training for teams
- career counselling vs career coaching
- how to measure corporate training effectiveness

Current gap: the Insights section is an in-page carousel, not crawlable articles with their own URLs.

## 5. Recommended roadmap

### Phase 0 — required before any SEO effect can be measured
1. Authorized production deployment was completed on 2026-11-29; no further deploy is required.
2. Verified: `https://ndnoble.com/` serves the new title and canonical `https://ndnoble.com/`.
3. Confirm HTTP-to-HTTPS and WWW behavior with the Cloudflare account owner. These are blocked by missing permission.
4. Verify the domain in Google Search Console and submit `https://ndnoble.com/sitemap.xml`. Submission is not indexing.

### Phase 1 — crawl architecture, after approval
1. Add static, crawlable pages for the eight existing programmes, using existing names and approved copy only.
2. Add audience hubs for individuals, students/educators, and organizations, cross-linked to the relevant programmes and the enquiry form.
3. Use descriptive anchor text; avoid “click here.”
4. Keep the existing single-page design intact and treat new URLs as an additive content architecture, not a redesign.

### Phase 2 — trust and consistency
1. Standardize the brand as `ND-NOBLE` in title, headings, schema, and profiles.
2. Replace or remove the Facebook placeholder only after the owner supplies the verified URL.
3. Create or verify a LinkedIn Company page only if the owner confirms ownership.
4. Publish a branded contact mailbox only if it actually exists; do not invent NAP details.
5. Use partner cross-links only with permission.

### Phase 3 — content that earns queries
1. Publish a small number of substantive articles tied to real expertise, with no invented statistics or client claims.
2. Add per-programme FAQs covering duration, format, group size, and the meaning of the existing Certificate of Completion, using only verified facts.
3. Add testimonials or client names only with written permission.

## 6. Measurement plan — not current data

Once Search Console access and a production deployment exist:

| Metric | Source | Purpose |
|---|---|---|
| Indexed pages | GSC Page Indexing | Confirm canonical homepage and new URLs are discovered/indexed |
| Branded vs non-branded impressions | GSC Performance | Separate brand demand from service-category demand |
| Queries / clicks / CTR / average position | GSC Performance | Track changes over time; no first-position guarantee |
| Sitemap coverage/errors | GSC Sitemaps | Detect crawl problems |
| Core Web Vitals field data | GSC / CrUX | Compare lab results with real-user experience |
| Crawl stats | GSC | Verify Googlebot can fetch prerendered HTML and assets |

No current values are claimed. No monitoring automation was created because no authorized data source is available.

## 7. Known technical constraints

- Lighthouse lab LCP remains above 2.5 s because of animated hero-text render delay. The animation is protected by the design lock and was not changed.
- The 605 kB JavaScript chunk and 84 KiB unused JavaScript warnings are pre-existing. Code splitting was deferred because this is a single-page animated site.
- Google Fonts CSS is render-blocking; changing delivery timing may alter font-swap behavior and was deferred.
- 35 color-contrast findings remain because fixing them would change locked colors.
- Preview `noindex` header must remain; it is the protection that keeps the preview out of search results.

## 8. Classification

| Task | Classification |
|---|---|
| Technical SEO implementation, preview verification, production deployment | PASSED |
| Public-brand/competitor research, keyword/intent map, measurement plan | PASSED |
| Search Console verification, sitemap submission, indexing status, search performance data, external profile changes | BLOCKED |
| DNS/HTTPS/WWW changes, new crawlable pages, content publishing | REQUIRES APPROVAL |
| Indexing, ranking, traffic, CTR, field Core Web Vitals | NOT TESTED |
