# ND Noble — Initial Technical SEO Audit

Date: 2026-11-29
Branch: `seo/technical-foundation`
Scope: metadata, crawlability, structured data, domain verification. No design or application-logic changes.

## 1. Domain verification

| Check | Result |
|---|---|
| Registered domain | Yes — `ndnoble.com`, registered 2026-05-28 via GoDaddy, expires 2027-05-28 (RDAP/Verisign). |
| Nameservers | `micah.ns.cloudflare.com`, `monroe.ns.cloudflare.com` (Cloudflare). |
| A records | `104.21.41.113`, `172.67.164.115` (Cloudflare edge IPs). |
| HTTPS | `https://ndnoble.com/` returns HTTP 200. |
| Live content | Confirmed ND Noble site: live HTML matches local `dist/index.html` asset hashes (`index-DtIvpSf-.js`, `index-BxpTvB_N.css`). |
| HTTP | `http://ndnoble.com/` returns HTTP 200 — no HTTPS redirect. **Requires Cloudflare-side fix; approval needed.** |
| WWW | `www.ndnoble.com` has no DNS record (NXDOMAIN). **Requires DNS change; approval needed.** |
| Cloudflare account/project access | Not available: no Cloudflare API token, no `.wrangler` auth, no Cloudflare MCP integration. Hosting architecture beyond Cloudflare edge cannot be confirmed. |
| Google Search Console access | Not available: no credentials or connected integration. |
| ndnoble.in | Previous requested domain is NXDOMAIN. Not used in new configuration. |

## 2. Current SEO condition (verified on live site)

- Title: `ND-NOBLE — An Expert Pinnacle Consultancy`
- Meta description: present.
- Robots directive: `index, follow`.
- Canonical: `https://nd-noble.example/` — **invalid placeholder; critical issue**.
- JSON-LD: Organization schema present, but `url` also uses the placeholder domain.
- Open Graph: present, but no `og:image`, no `og:url`, no `og:locale`; `og:site_name` uses hyphenated legacy name.
- Twitter: `summary_large_image` declared, but no `twitter:image`.
- Favicon: `/favicon.svg` present and valid.
- `robots.txt`: URL returns 200 but serves the SPA HTML fallback, not a robots text file.
- `sitemap.xml`: URL returns 200 but serves the SPA HTML fallback, not XML.
- Rendering: client-side React SPA; raw HTML has an empty `<div id="root"></div>`. Google can render JS, but non-JS/social crawlers see no page content.
- Structure: single-page site with one `<h1>` in Hero and multiple `<h2>` section headings; no separate public routes.
- Images: descriptive `alt` attributes present across components; some duplicated marquee logos intentionally use empty alt.
- External links: partner links and social links present; Facebook is an explicit `#` placeholder in source (not modified).
- Cloudflare Web Analytics beacon is injected into live HTML by Cloudflare.

## 3. Issue priority

**Critical**
- Canonical URL and structured-data URL point to `https://nd-noble.example/` instead of the verified production domain.
- No real `robots.txt` or `sitemap.xml`; both paths return SPA HTML with status 200.

**High**
- HTTP version serves 200 instead of redirecting to canonical HTTPS.
- `www` hostname does not resolve, so there is no canonical www→apex consolidation.
- No Open Graph/Twitter image or `og:url`.

**Medium**
- Raw HTML contains no crawlable page content (CSR-only).
- Brand naming is inconsistent (`ND-NOBLE` vs requested `ND Noble`) in metadata.
- Cloudflare/GSC access unavailable, so deployment and indexing cannot be managed through APIs.

**Optional / not applicable**
- Multiple public pages, breadcrumbs, admin routes, and private routes: not applicable to this single-page site.

## 4. Safety notes

- Working tree was clean at start; dedicated branch created.
- Baseline desktop (1440×900) and mobile (390×844) screenshots captured from unmodified build in `.seo-audit/baseline/`.
- Baseline `npm run build` and `npm run lint` both passed.
- No source files were modified before this audit.
