# ND Noble master SEO audit

Audit state: `2026-11-29 19:26 IST`
Branch: `seo/technical-foundation`
Production: `https://ndnoble.com/`
Worker: `nd-noble-website`

## Evidence-based baseline comparison

| Baseline | Evidence | What it proves | Status |
|---|---|---|---|
| Original technical baseline | Earlier repository audits | SPA/prerender, metadata, route and asset risks were identified | Historical |
| Week 0 GSC baseline | `.seo-audit/growth-week0/` | Homepage was indexed with the old GoDaddy parking snapshot; last crawl `5 Nov 2026, 21:58:11`; 13/14 URLs unknown | Historical, not current |
| Brand recovery baseline | `.seo-audit/visibility-recovery/` | Six non-branded/local target SERPs had no ND Noble result; competitor patterns were recorded | Historical observation |
| Deployment `494fadc` | Worker `936bfc37-da7f-4acb-9cd5-70ebd478aa2c` | Brand metadata, prerendering and entity consistency were deployed | Completed |
| Current post-fix deployment | Worker `12e5fae1-522d-46dc-800c-88654f2ca2a7` | Dead Facebook placeholder removed; live homepage still passes all SEO checks | Completed |
| Current Google state | Shared browser and fresh SERP captures | GSC authentication unavailable; official domain absent from captured branded queries | Google-dependent / unresolved |

## Current technical state

- All 14 intended production routes pass the indexability audit: `14/14`, zero failures.
- Sitemap contains exactly 14 canonical URLs; `robots.txt` allows the root, programmes and insights and advertises the sitemap.
- Homepage serves the title `ND Noble | Corporate Training & Professional Development in Coimbatore`, the approved description, self-canonical, `index, follow, max-image-preview:large`, prerendered content and one valid JSON-LD graph.
- Homepage JSON-LD contains `Organization`, `WebSite` and `WebPage`; programme pages contain `BreadcrumbList`, `Service` and `FAQPage`; insight pages contain `BreadcrumbList` and `Article`.
- Favicon returns HTTP 200 as `image/svg+xml`; production asset checks found no missing local assets.
- The visible Facebook placeholder link was removed in this phase. No unverified Facebook URL was added.
- No DNS, SSL, HSTS, Cloudflare security, Worker binding or unrelated project was changed.

## Google-dependent state

Current authenticated Search Console access was not available. The property URL redirected to the public Search Console “Start now” page. Therefore current URL Inspection, selected canonical, latest crawl, sitemap processing, performance metrics and request history are not asserted. The old GoDaddy snapshot remains the last authenticated evidence, not a current claim.

## Owner-dependent actions

Authenticate the existing browser session to `sc-domain:ndnoble.com`, inspect the homepage and all 14 URLs, check indexing-request history before any request, verify the eligible Google Business Profile and official social accounts, and approve any external publication or outreach. No external profile, review, backlink or outreach action was performed.
