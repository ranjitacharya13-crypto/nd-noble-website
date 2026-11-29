# ND Noble — Controlled Engineering Change Log

Date: 2026-11-29
Branch: `seo/technical-foundation`

Every change in this session follows: investigate → identify → prioritize → implement → test → measure → compare → document.

## Change 1 — Add Workers Assets security and cache headers

| Field | Detail |
|---|---|
| Problem | Static asset responses had only Cloudflare defaults: `Cache-Control: public, max-age=0, must-revalidate`; no explicit security headers were observed on the preview. Lighthouse estimated 962 KiB of repeat-download waste, mostly the background video. |
| Root cause | The repository had no `public/_headers` file, so Workers Assets default headers were used. |
| File affected | `public/_headers` (new) |
| Proposed change | Add `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, a restrictive `Permissions-Policy`, long immutable caching for hashed `/assets/*`, and one-day caching for `/images/*` and `/videos/*`. |
| Expected improvement | Hardened static responses and reduced repeat-visit network transfer. No visual or functional change expected. |
| Visual risk | None; headers do not alter rendering. |
| Functional risk | Low. No camera, microphone, geolocation, or payment feature exists in source. No CSP was added because it could break fonts, video, or analytics. |
| Rollback | Delete `public/_headers`, rebuild, and redeploy the previous preview. No production change occurs without approval. |
| Test status | Verified on final preview: response headers confirmed on `/`, hashed JS, video, and image paths; `x-robots-tag: noindex` preserved on preview. |

## Change 2 — Fix header logo accessible name

| Field | Detail |
|---|---|
| Problem | Lighthouse `label-content-name-mismatch`: visible text `ND—NOBLE Pinnacle Consultancy` was not contained in the link's accessible name. |
| Root cause | `aria-label="ND-NOBLE — back to top"` overrode the visible text. |
| File affected | `src/components/Header.jsx` |
| Proposed change | Include the exact visible brand text in the accessible name: `ND—NOBLE Pinnacle Consultancy — back to top`. |
| Expected improvement | Accessibility audit should pass; screen-reader users hear the visible brand plus the action. |
| Visual risk | None; `aria-label` is not rendered. |
| Functional risk | None; link target and click handler unchanged. |
| Rollback | Restore the previous `aria-label` string. |
| Test status | Verified on final preview; `label-content-name-mismatch` audit has 0 items. |

## Change 3 — Fix footer logo accessible name

| Field | Detail |
|---|---|
| Problem | Lighthouse `label-content-name-mismatch`: visible text `ND—NOBLE An Expert Pinnacle Consultancy` was not contained in the link's accessible name. |
| Root cause | `aria-label="ND-NOBLE — back to top"` overrode the visible text. |
| File affected | `src/components/Footer.jsx` |
| Proposed change | Include the exact visible brand text in the accessible name: `ND—NOBLE An Expert Pinnacle Consultancy — back to top`. |
| Expected improvement | Accessibility audit should pass; visible and accessible names align. |
| Visual risk | None. |
| Functional risk | None. |
| Rollback | Restore the previous `aria-label` string. |
| Test status | Verified on final preview; `label-content-name-mismatch` audit has 0 items. |

## Change 4 — Fix article card accessible names

| Field | Detail |
|---|---|
| Problem | Lighthouse `label-content-name-mismatch` on five article buttons: custom `aria-label="Read article: …"` omitted most visible card text. |
| Root cause | Overriding `aria-label` replaced the text content that forms the natural accessible name. |
| File affected | `src/components/News.jsx` |
| Proposed change | Remove the overriding `aria-label`; the button's visible text and image alt form a descriptive accessible name. |
| Expected improvement | Accessibility audit should pass; names include visible text. |
| Visual risk | None. |
| Functional risk | Low; click handler and dialog behavior unchanged. The custom cursor uses `[data-cursor]`/text content and remains functional. |
| Rollback | Restore the `aria-label` prop on the article buttons. |
| Test status | Verified in hardening preview: label-content-name-mismatch audit no longer reported; accessible names now include visible card text. |

## Change 5 — Restore keyboard focus indicator on approach steps

| Field | Detail |
|---|---|
| Problem | `<article tabIndex={0}>` in the Approach section had Tailwind `outline-none`, which removed the global gold `:focus-visible` outline for keyboard users. |
| Root cause | A utility class overrode the site-wide focus style. |
| File affected | `src/components/Approach.jsx` |
| Proposed change | Remove `outline-none` so the existing global focus-visible outline applies. |
| Expected improvement | Keyboard focus is visible on all focusable steps. |
| Visual risk | None at rest; focus ring appears only during keyboard interaction and uses the existing brand color. |
| Functional risk | None; hover/focus activation logic is unchanged. |
| Rollback | Re-add `outline-none` to the article class list. |
| Test status | Verified on final preview: keyboard focus on a step matches `:focus-visible` with `2px solid rgb(199,164,106)`. |

## Change 6 — Remove conflicting form status live-region semantics

| Field | Detail |
|---|---|
| Problem | The enquiry status node used `role="alert"` (implicit assertive) together with explicit `aria-live="polite"`, which overrode the intended urgency for errors. |
| Root cause | Redundant explicit live-region attribute on a node with implicit semantics. |
| File affected | `src/components/Contact.jsx` |
| Proposed change | Remove `aria-live="polite"`; `role="alert"` and `role="status"` retain their native live behavior. |
| Expected improvement | Errors are announced assertively; success messages remain polite. |
| Visual risk | None. |
| Functional risk | None; status text and animation unchanged. |
| Rollback | Restore `aria-live="polite"` to the motion.div. |
| Test status | Verified on final preview: invalid submit produced `role="alert"`, `aria-live` absent, and no FormSubmit network request. |

## Change 7 — Add autocomplete hints to enquiry form fields

| Field | Detail |
|---|---|
| Problem | Name, email, and organization fields had no `autocomplete` hints, so browsers and password managers could not reliably fill them. |
| Root cause | Missing HTML attributes. |
| File affected | `src/components/Contact.jsx` |
| Proposed change | Add `autoComplete="name"`, `"email"`, and `"organization"` to the respective inputs. |
| Expected improvement | Standard browser autofill works without changing layout or validation. |
| Visual risk | None. |
| Functional risk | None; field names, validation, and submission payload unchanged. |
| Rollback | Remove the three `autoComplete` attributes. |
| Test status | Verified on final preview: `name=name`, `email=email`, `organization=organization`; no validation or layout change. |

## Change 8 — Add text separator for header/footer brand accessible names

| Field | Detail |
|---|---|
| Problem | Lighthouse still reported one `label-content-name-mismatch` on the header logo. Axe's visible-text algorithm joined the two brand spans without a space, so the visible string was effectively `ND—NOBLEPinnacle Consultancy`, while the accessible name contained a space. |
| Root cause | Separator existed only as CSS line layout, not as a DOM text node. |
| Files affected | `src/components/Header.jsx`, `src/components/Footer.jsx` |
| Proposed change | Add an explicit whitespace text node (`{' '}`) between the brand and descriptor spans while keeping the existing `aria-label`. |
| Expected improvement | Accessible name contains the exact visible text; no mismatch audit. |
| Visual risk | None; whitespace-only text nodes in a flex column are not rendered as flex items. |
| Functional risk | None; link target and click handler unchanged. |
| Rollback | Remove the `{' '}` text nodes. |
| Test status | Verified on final preview: build/lint passed, Lighthouse label audit has 0 items, visual regression unchanged. |

## Change 9 — Ignore local audit evidence directory

| Field | Detail |
|---|---|
| Problem | `.seo-audit/` is untracked and contains helper scripts with local credential file paths, deployment metadata, and large base64 screenshots. It could be committed accidentally. |
| Root cause | `.gitignore` did not exclude the audit directory. |
| File affected | `.gitignore` |
| Proposed change | Add `.seo-audit/` to `.gitignore`. Required root-level reports remain tracked deliverables. |
| Expected improvement | Prevents accidental commit of local credential paths and bulky evidence while keeping evidence locally available. |
| Visual risk | None. |
| Functional risk | None; build output is unaffected. |
| Rollback | Remove the `.seo-audit/` line from `.gitignore`. |
| Test status | Verified: no literal credentials remain in tracked/untracked source; only local path references existed and are now ignored. |

## Change 10 — Authorized production deployment to `nd-noble-website`

| Field | Detail |
|---|---|
| Problem | The verified SEO/accessibility/header release was not live; production still served the old title and placeholder canonical. |
| Root cause | Production deployment intentionally awaited explicit authorization. |
| File affected | None; deployment of the existing `dist/` via `wrangler.jsonc`. |
| Proposed change | Deploy the reviewed build to the existing `nd-noble-website` Worker with explicit production authorization, without DNS/SSL/redirect/binding changes. |
| Expected improvement | Production serves the canonical metadata, prerendered HTML, security/cache headers, and accessibility fixes already verified on preview. |
| Visual risk | None expected; preview bytes were hash-identical to the rebuilt `dist/`. |
| Functional risk | Low; same reviewed bundle, no new source changes. |
| Rollback | Redeploy prior production deployment `5cf6f727-7d5e-4644-befd-69849b8a6aef` / version `128f2e30-a318-44c8-b531-5826226a49a1`; no destructive rollback performed. |
| Test status | PASSED. Deployed 2026-11-29 14:17:31–14:17:43 IST. Deployment ID `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`; version ID `741afa0b-c367-4418-ba28-a45fbda2a4b4`. Live SEO, headers, browser, hydration, interactions, SPA fallback, and matched-timing visual regression all passed. |

## Change 11 — SEO crawl architecture, metadata, schema, internal links and conservative performance work

| Field | Detail |
|---|---|
| Problem | Production exposed only one crawlable URL, JS-only insight modals, generic metadata, no dedicated programme URLs, incomplete dimensions and animation-gated LCP. |
| Root cause | Single-route app, static one-URL sitemap, metadata confined to `index.html`, and insight content rendered only after interaction. |
| Files created | `src/data/content.js`, `src/data/routes.js`, `src/lib/seo.js`, `src/pages/ProgrammePage.jsx`, `src/pages/InsightPage.jsx`, `src/components/PageShell.jsx`, `src/components/PageBreadcrumb.jsx`, `src/components/ScrollProgress.jsx`, `scripts/generate-sitemap.mjs`, `.seo-audit/validate-all-pages.mjs`, current SEO/performance/deployment reports. |
| Files modified | `index.html`, `src/App.jsx`, `src/main.jsx`, `src/components/Header.jsx`, `Footer.jsx`, `News.jsx`, `Programmes.jsx`, `Services.jsx`, `Contact.jsx`, `Hero.jsx`, `ui/index.jsx`, `src/data/site.js`, `scripts/prerender.js`, `package.json`, `package-lock.json`. |
| Proposed change | Add 14-route map, prerender each route with unique metadata and JSON-LD, generate a 14-URL sitemap, convert five insights to crawlable articles, add programme links, centralize business facts, add image dimensions, and make three conservative LCP changes. |
| Expected improvement | Crawlable service/informational URLs, clearer entity metadata, stronger internal linking, and a lower lab LCP without changing final design. No ranking/traffic guarantee. |
| Visual risk | Medium during implementation because new page templates and animation timing were involved. Final appearance preserved by reusing existing components and visual system; pixel-exact parity NOT TESTED because animation frame timing changed. |
| Functional risk | Low-to-medium; route resolution, modal links, header/footer anchor targets and enquiry CTAs were validated. Full browser interaction suite was run on the prior release, not re-run after this rollout. |
| Performance changes | Hero paragraph starts visible; intro curtain timeout 500→300 ms and fade 0.5→0.35 s; hero video `preload="auto"→"metadata"`; image width/height added. Font, image-format, code-splitting and CSP changes were rejected/deferred. |
| Rollback | Restore affected source files/diffs, remove new route/page/content files, rebuild, re-run validators, and redeploy prior version `741afa0b-c367-4418-ba28-a45fbda2a4b4` / deployment `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`. Do not touch DNS/SSL/redirect/WWW/HSTS/bindings/`edunova-x`. |
| Test status | PASSED: build, lint, homepage validator, schema validator, asset/anchor validator, all-page validator (14 pages, 0 failures), valid 14-URL sitemap, Wrangler dry run, authorized deploy, live verification of all 14 URLs, live/local asset and sitemap hash match, headers and noindex absence. Lab Lighthouse production-after 80/96/100/100 with LCP 3.1 s; not field data. |
| Deployment | Deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`, created `2026-11-29T10:39:13.072955Z`. No DNS/SSL/redirect/HSTS/binding change. |
| Classification | PASSED for implementation and deployment; BLOCKED/NOT TESTED for GSC metrics, field CWV and pixel-exact visual parity. |

## Change 12 — Full live indexability audit for the 14-versus-1 GSC sitemap discrepancy

| Field | Detail |
|---|---|
| Problem | Owner reported GSC sitemap `Processed successfully`, Last read 29 Nov 2026, Discovered pages 1, while the live sitemap contains 14 URLs. |
| Root cause | No site-side defect found. Live sitemap is valid, uncached, identical across browser/Googlebot UAs and matches all sources. Most probable cause is stale/cached GSC sitemap processing; definitive Google-side confirmation is `BLOCKED` without authenticated GSC access. |
| Files created | `.seo-audit/audit-indexability.mjs`, `.seo-audit/indexability-audit.json`, `.seo-audit/indexability-table.md`, `.seo-audit/indexability-report-table.md`, `ND_NOBLE_INDEXABILITY_AUDIT.md`, plus browser/visual/validator evidence under `.seo-audit/`. |
| Files modified | `.seo-audit/audit-indexability.mjs` and `.seo-audit/interaction-check.mjs` only; no production source or config was changed. |
| Proposed change | Audit every live URL, compare sitemap sources, simulate Googlebot access, verify prerendering/canonicals/robots/schema/internal links, then fix only genuine defects. |
| Result | `indexableCount: 14`, `failedCount: 0`, `failedPaths: []`. All validators and browser QA passed. First-run failures were audit-script false positives: HTML entity decoding, homepage self-fingerprint comparison and an outdated modal selector; all three were corrected in the diagnostic scripts and the audit rerun passed. |
| Deployment | None. Current production version `b9288318-7601-468c-a4ac-f3ea4d62fdcd` / deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a` verified read-only and unchanged. |
| Classification | PASSED for site-side technical indexability, sitemap, robots, prerendering and validation; BLOCKED for authenticated GSC findings; NOT TESTED for field CWV; REQUIRES OWNER ACTION for GSC resubmission/URL Inspection and verified profile facts. |

## Change 13 — Add programme benefit and enquiry guidance content

| Field | Detail |
|---|---|
| Problem | Programme pages covered focus, audiences, outcomes and FAQs but did not clearly state practical benefit areas or what a prospective customer should share when enquiring. |
| Root cause | The programme data model had no `benefits` or `enquiryPrompt` fields; the page template had no enquiry-guidance block or shared enquire FAQ. |
| Files affected | `src/data/content.js`, `src/pages/ProgrammePage.jsx`, `ND_NOBLE_30_DAY_GROWTH_TRACKER.md` |
| Proposed change | Add verified, non-promissory benefit lists and enquiry prompts to all eight programmes; render them using existing typography and section styles; add one shared FAQ and an in-section contact link. |
| Expected improvement | Better commercial clarity and more useful enquiries without changing design, branding, images, animations or navigation. |
| Visual risk | Low; added content uses existing section styles. Screenshots captured at desktop and mobile. |
| Functional risk | None; links point to the existing contact anchor and no business logic changed. |
| Rollback | Restore the previous `src/data/content.js` and `src/pages/ProgrammePage.jsx` from the prior commit and redeploy the previous Worker version. |
| Test status | `npm run build`, `npm run lint`, all six validators, indexability audit, production remote check, browser interaction check and post-deploy Lighthouse passed. Deployment `d757213a-5cce-4792-8b68-d6ffe01f7843` / version `e34ad09f-c406-4da2-b761-2fd6b5c28c4b`. |
| Classification | PASSED |

## Change 14 — Align verified programme search intent and FAQ schema with observed SERPs

| Field | Detail |
|---|---|
| Problem | Live Google captures showed ND Noble absent for six priority service searches, while local competitors used location-qualified titles, deeper explanations, internal topic links, FAQ markup and business-profile surfaces. |
| Root cause | Existing programme metadata and introductions did not consistently express the verified service-plus-location intent; visible FAQs were not represented in structured data; CTAs were generic. |
| Files affected | `src/data/content.js`, `src/pages/ProgrammePage.jsx`, `src/lib/seo.js`, `ND_NOBLE_GOOGLE_RANKING_TRACKER.md` |
| Proposed change | Add explicit `targetKeyword`, `searchIntent` and programme-specific `enquiryCta` fields; use verified location-qualified copy in short descriptions, meta titles and meta descriptions; add one evidence-aligned FAQ per programme; render the CTA; add FAQPage schema from existing visible FAQs only. |
| Expected improvement | Clearer commercial intent and machine-readable FAQ context. No ranking, traffic or rich-result guarantee is made. |
| Visual risk | Low; only existing typography and section styles were reused. No design, image, animation or navigation change. |
| Functional risk | None; CTAs continue to use the existing contact anchor and no business logic changed. |
| Rollback | Restore the previous source files from commit `ddf276e` and roll back Worker version `e34ad09f-c406-4da2-b761-2fd6b5c28c4b` if authorized. |
| Test status | `npm run build`, `npm run lint`, six local validators, post-deploy indexability audit, production remote check, browser interaction check and mobile/desktop Lighthouse PASSED. Current version `67290dbc-6bb5-47b4-ab6c-ef255255a787`. |
| Classification | PASSED |

## Explicitly rejected / deferred changes

| Item | Decision | Reason |
|---|---|---|
| Darken low-contrast section labels | Deferred; needs design approval | Would change brand colors, which are locked. |
| Resize/re-encode large workshop JPEG | Deferred | Would modify source imagery; visual risk requires separate approval. |
| Code splitting / lazy loading route chunks | Deferred | Single-page site; benefit is uncertain and hydration/animation risk is high. |
| Non-blocking Google Fonts CSS | Deferred | Can cause visible font swap; violates design-preservation rule. |
| Content Security Policy | Deferred | Could break Google Fonts, video, or Cloudflare analytics; needs staged testing. |
| HSTS | Deferred | Requires confirmed HTTPS redirect configuration and explicit production approval. |
| Production deployment | Completed under explicit authorization | Deployed reviewed build to `nd-noble-website`; verified live. |
| DNS / SSL / redirects / WWW | Not performed | Not included in the production authorization. |
| Mobile navigation / article modal focus trap and restore | Deferred | Changes interaction behavior; needs focused QA and explicit approval. |
| Reduced-motion and no-JS intro-curtain hydration path | Deferred | Fixing it changes reduced-motion/no-JS presentation; requires design/behavior approval. |
| Per-field validation messages (`aria-invalid` / `aria-describedby`) | Deferred | Would add visible or screen-reader-only content and alter form behavior. |
| Custom cursor RAF throttling | Deferred | Performance-only change with animation-timing risk; not required to pass audits. |
| Duplicate GSAP registration / unused assets and props cleanup | Deferred | Low benefit; unnecessary churn under the preservation constraint. |
| Image re-encode / modern formats / font delivery changes | Deferred | Require visual QA and approval; LCP lab delay is animation-bound. |
