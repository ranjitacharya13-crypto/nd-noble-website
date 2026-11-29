# ND Noble — SEO Implementation Report

Date: 2026-11-29
Branch: `seo/technical-foundation`
Status: **implemented, authorized, deployed to production, and verified live**

> **Current release (2026-11-29):** The SEO rollout was deployed as deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`, serving 14 canonical URLs. This report is the earlier implementation record; current consolidated status is in `SEO_DEPLOYMENT_STATUS.md` and `ND_NOBLE_TECHNICAL_SEO_REPORT.md`.

## Domain verification

`https://ndnoble.com/` is confirmed as the live production site:

- Registered domain (GoDaddy registrar, Cloudflare nameservers).
- A records point to Cloudflare edge IPs `104.21.41.113` and `172.67.164.115`.
- `https://ndnoble.com/` returns HTTP 200 and serves the ND Noble React/Vite site.
- Live HTML asset hashes match the local baseline build, confirming it is the same application.
- `www.ndnoble.com` is now a proxied CNAME and returns a 301 to the apex under the owner-applied canonical configuration.
- `http://ndnoble.com/` now returns a 301 to HTTPS apex under the owner-applied configuration.
- `ndnoble.in` was not used in any new configuration.

## Files created

- `public/robots.txt` — allows all public content and references the sitemap.
- `public/sitemap.xml` — canonical HTTPS sitemap containing the single public page.
- `scripts/prerender.js` — build-time static prerender of the existing React app.
- `SEO_AUDIT.md` — pre-implementation audit.

## Files modified

- `index.html` — canonical, title, description, robots directive, Open Graph, Twitter Card, and JSON-LD graph updated to the verified domain and brand.
- `package.json` — build script now runs `vite build && node scripts/prerender.js`.
- `src/main.jsx` — `createRoot` changed to `hydrateRoot` to consume prerendered HTML.

No components, styles, animations, images, business logic, or visible copy were changed.

## SEO improvements

- Canonical URL: `https://ndnoble.com/`.
- Title: `ND Noble | Official Website`.
- Meta description based on verified on-site services and audiences.
- Open Graph and Twitter metadata, including a verified existing on-site image.
- JSON-LD graph: `Organization`, `WebSite`, `WebPage` with stable `@id` references.
- Raw HTML now contains the rendered page content instead of an empty React root.
- `robots.txt` and `sitemap.xml` are real static files in the build output.

## Validation

| Check | Result |
|---|---|
| `npm run build` | Passed; prerendered 192,951 characters into `dist/index.html`. |
| `npm run lint` | Passed. |
| JSON-LD syntax | Valid; 3 graph nodes. |
| Canonical URL | `https://ndnoble.com/`. |
| H1 count | 1. |
| Old-domain references in build | 0. |
| Sitemap XML | Valid at that checkpoint with one canonical URL; current release has 14 canonical URLs. |
| robots.txt | Valid; sitemap reference present. |
| Local asset links | 14 checked, 0 missing. |
| Local anchor links | 9 checked, 0 missing. |
| Local HTTP checks | `/`, `/robots.txt`, `/sitemap.xml`, favicon, OG image all 200. |
| Visual regression, desktop 1440×900 | Mean channel difference 0.08; max grid-cell difference 0.9%. |
| Visual regression, mobile 390×844 | Mean channel difference 0.30; max grid-cell difference 3.4%. |

Small region-level differences are confined to animated/video areas; layout, typography, and structure are unchanged.

## Cloudflare and Google status

- At this earlier checkpoint, Cloudflare edge was confirmed and direct zone API reads were unavailable; later Wrangler OAuth authentication became available.
- The exact Worker `nd-noble-website` and its deployment history were later inspected with Wrangler.
- No Google Search Console agent access exists; the owner reports the Domain property verified and a sitemap submission, and an indexing request has not been made by the agent.
- Production deployment was performed later under explicit authorization; see the current release note at the top of this file.

## Requires approval or access

1. Cloudflare API token with appropriate Zone/Pages/Workers read and deploy permissions, or a connected Cloudflare integration, plus the production project name.
2. Explicit approval to deploy to production.
3. Approval to add an HTTP→HTTPS redirect rule in Cloudflare.
4. Approval to add a `www` → apex DNS redirect.
5. Google Search Console access or a supplied DNS TXT verification token, plus approval before any DNS record is added.
6. Google Business Profile and social-profile access for external brand consistency work.

Google controls crawling, indexing, and ranking. These changes improve discoverability but do not guarantee a number-one search position.
