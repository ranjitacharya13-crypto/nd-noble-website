# ND Noble — Accessibility Audit

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Method: Lighthouse 13.6.0 / axe-core 4.14.0, plus Chrome DevTools Protocol interaction checks on the approved remote preview.

> **Status update (2026-11-29):** This audit covers the earlier release. The later 14-URL rollout added two contrast safeguards (decorative footer wordmark `aria-hidden`, explicit gold CTA label background), but Lighthouse still reported contrast findings on new pages (Accessibility 95–96). The full interaction suite was not re-run after the SEO rollout. Current status is in `SEO_DEPLOYMENT_STATUS.md` §6.

## 1. Final result

| Check | Result |
|---|---:|
| Lighthouse Accessibility score | 96 |
| `label-content-name-mismatch` | Passed; 0 items |
| `color-contrast` | Failed; 35 nodes |
| Browser console messages | 0 |
| Hydration issues | 0 |
| Network failures | 0 |
| Form submit validation test | Passed without external submission |
| Article dialog open / Escape close | Passed |
| Keyboard focus indicator on approach steps | Passed |

Evidence:

- `.seo-audit/lighthouse-preview-final-v2.json`
- `.seo-audit/interaction-final.json`
- `.seo-audit/preview-remote-browser-final-v2.json`

## 2. Fixed in this session

| Fix | File | Verification |
|---|---|---|
| Header logo accessible name includes visible brand text | `src/components/Header.jsx` | Lighthouse label audit 0 items; accessible name `ND—NOBLE Pinnacle Consultancy — back to top` |
| Footer logo accessible name includes visible brand text | `src/components/Footer.jsx` | Accessible name `ND—NOBLE An Expert Pinnacle Consultancy — back to top` |
| Explicit whitespace text node between brand and descriptor | `src/components/Header.jsx`, `src/components/Footer.jsx` | Resolved axe's visible-text concatenation mismatch; no visual change |
| Article card buttons no longer override accessible name | `src/components/News.jsx` | All five cards pass; dialog opens and closes correctly |
| Approach steps keep the global focus-visible outline | `src/components/Approach.jsx` | Keyboard focus computed as `2px solid rgb(199,164,106)` and `:focus-visible=true` |
| Enquiry status no longer conflicts with implicit live semantics | `src/components/Contact.jsx` | Invalid submit produced `role="alert"` with no explicit `aria-live`; 0 FormSubmit requests |
| Autocomplete hints added | `src/components/Contact.jsx` | `name=name`, `email=email`, `organization=organization` |

All fixes are non-visual at rest. The only new visible state is the existing gold focus ring when a keyboard user focuses a step.

## 3. Remaining automated failure: color contrast

Lighthouse reports 35 insufficient-contrast nodes. Representative findings:

| Area | Example foreground / background | Ratio | Required |
|---|---|---:|---:|
| Section labels (`text-ink/55`) | `#7a7f82` on `#f6f2e9` | 3.62:1 | 4.5:1 |
| Section labels on alternate ivory | `#777c7f` on `#f1ece1` | 3.58:1 | 4.5:1 |
| Small news metadata | `#9b7a42` on `#f6f2e9` | 3.57:1 | 4.5:1 |
| News intro paragraph | `#6c7276` on `#f1ece1` | 4.13:1 | 4.5:1 |

These findings are caused by existing brand color tokens and opacity utilities. Changing them would alter the locked palette and typography, so they were **not** changed. Explicit design approval is required before darkening these text colors.

## 4. Verified interactions

| Interaction | Result |
|---|---|
| Article card click | Dialog present with `role="dialog"` and `aria-modal="true"` |
| Dialog initial focus | Close button focused (`aria-label="Close article preview"`) |
| Escape key | Dialog closes and body overflow restored |
| Empty form submit | Validation message appears, `role="alert"`, no external request |
| Keyboard focus on step | `:focus-visible` true with brand-gold `2px` outline |
| Skip link / main landmark | Present in prerendered DOM |
| Headings | 1 `h1`, 14 `h2`, 27 `h3` in prerendered HTML |
| Images | 40 rendered, 0 broken; alt attributes present |

## 4a. Production verification after release

Live production was retested after the authorized deployment:

| Check | Result |
|---|---|
| Lighthouse Accessibility / Best Practices | PASSED; 96 / 100 |
| Lighthouse SEO | PASSED; 100 |
| Console / hydration / network failures | PASSED; 0 / 0 / 0 |
| Broken images / missing anchors / insecure resources | PASSED; 0 / 0 / 0 |
| Header/footer accessible names | PASSED |
| Autocomplete hints | PASSED; `name`, `email`, `organization` |
| Approach focus outline | PASSED; `2px solid rgb(199,164,106)` |
| Invalid form submit | PASSED; `role="alert"`, no FormSubmit request |
| Article dialog open / Escape close | PASSED |

Evidence: `.seo-audit/production-browser-report.json`, `.seo-audit/production-interaction-report.json`, `.seo-audit/lighthouse-production.json`.

The 35 color-contrast findings remain unchanged because the locked palette was not modified.

## 4b. All 35 contrast findings and proposed alternatives

Post-production audit date: 2026-11-29. Evidence: `.seo-audit/prod-contrast-details.json`, `.seo-audit/contrast-groups.txt`, `.seo-audit/contrast-opacity.mjs`, `.seo-audit/contrast-candidates.mjs`. No color or visual change was implemented.

| Finding indices | Affected visible elements | Current foreground / background | Proposed alternative | Expected result |
|---|---|---|---|---|
| 1, 2, 8, 9, 10, 12, 13, 16, 17, 20, 21, 24, 25, 28, 29 | Section numbers `01`, `06`, `07`; `ABOUT ND-NOBLE`, `LATEST NEWS & INSIGHTS`; news institutions `BHARATHIAR UNIVERSITY`, `HINDUSTAN COLLEGE`, `VV VANI VIDYALAYA`, `GEETHA NAIR INTERACTION`, `EDUCATION & CSR INITIATIVES`; five `PROFESSIONAL EXPERIENCE` labels | `#7a7f82` on `#f6f2e9`, 3.62:1 | Minimum `text-ink/65` instead of `/45`, `/55`, or `/60` | Calculated `#63696f` on `#f6f2e9`, 4.97:1; passes 4.5:1 |
| 3, 4, 6, 7 | `02`, `03`, `OUR SERVICES`, `OUR EXPERTISE` | `#777c7f` on `#f1ece1`, 3.58:1 | Minimum `text-ink/65` | Calculated `#61676d` on `#f1ece1`, 4.86:1; passes 4.5:1 |
| 5 | `Three complementary pathways — designed to develop capability where it matters —` | `#6c7276` on `#f1ece1`, 4.13:1 | Minimum `text-ink/65` | 4.86:1; passes 4.5:1 |
| 11, 15, 19, 23, 27 | News categories `CAREER READINESS`, `COMMUNICATION SKILLS`, `FACULTY DEVELOPMENT`, `CREATIVE LEARNING`, `COMMUNITY ENGAGEMENT` | `#9b7a42` on `#f6f2e9`, 3.57:1 | Introduce a text-only champagne token `#7A5D2E`; keep `#9B7A42` for non-text decoration | 5.48:1 on `#f6f2e9`; passes 4.5:1 without changing brand fills |
| 14, 18, 22, 26, 30 | Five `READ MORE` links | `#6e7479` on `#f6f2e9`, 4.23:1 | Minimum `text-ink/65` | 4.97:1; passes 4.5:1 |
| 31 | `HIGHLIGHTS FROM ND—NOBLE PROFESSIONAL EXPERIENCES AND ENGAGEMENTS.` | `#909495` on `#f6f2e9`, 2.74:1 | Minimum `text-ink/65` | 4.97:1; passes 4.5:1 |
| 32, 33 | `08`, `OUR PARTNERS` | `#777b7e` on `#efeae0`, 3.56:1 | Minimum `text-ink/65` | Calculated `#61676c` on `#efeae0`, 4.78:1; passes 4.5:1 |
| 34 | `COLLABORATIONS BUILT ON TRUST, SHARED VALUES AND A COMMITMENT TO EXCELLENCE.` | `#8c8f90` on `#efeae0`, 2.71:1 | Minimum `text-ink/65` | 4.78:1; passes 4.5:1 |
| 35 | Large footer wordmark `ND—NOBLE` | `#0a121c` on `#040c16`, 1.04:1, large-text target 3:1 | Preferred: mark purely decorative wordmark `aria-hidden="true"` so it is not exposed as text. If it must remain a text node, use `#67707C` | 3.91:1 if kept as text; passes large-text 3:1 |

### Proposed minimal implementation strategy

1. Raise all low-opacity ink text on cream backgrounds to at least `text-ink/65`. This keeps the existing `ink` hue and requires no new palette color.
2. Add a separate text-only champagne value `#7A5D2E` for small labels. Do not replace the decorative `#9B7A42` token used for borders, icons, or backgrounds.
3. Treat the giant footer wordmark as decoration unless the owner confirms it must be readable text. If decorative, `aria-hidden="true"` avoids a visual change while resolving the accessibility-tree finding. If textual, lift it to `#67707C`.
4. Re-run Lighthouse and matched 15-second desktop/mobile visual regression after any approval. Do not apply these changes directly to production without preview verification.

All 35 findings are therefore `REQUIRES APPROVAL`, not implemented.

## 5. Additional source findings deferred

These were identified in a read-only source audit and are classified as deferred because they would change interaction behavior, add content, or require design/behavior approval:

1. Mobile navigation dialog lacks focus trap, initial focus, and focus restore.
2. Article modal lacks focus trap and focus restore to the triggering card.
3. Enquiry fields do not set `aria-invalid` / `aria-describedby` per field; errors appear only in the status region.
4. `<time>` elements contain institution names rather than dates and have no `dateTime` attribute.
5. Several photos use generic alt text.
6. Background video continues playing under `prefers-reduced-motion`.
7. Custom cursor hides the native cursor on fine pointers even if reduced motion is requested; JS bails out but CSS remains.
8. Reduced-motion server/client initial state can differ in the intro curtain; no-JS visitors see the curtain. Fixing this changes presentation and needs approval.
9. Facebook link remains `href="#"` with placeholder wording exposed to assistive tech.

None of these were introduced by this session's changes.

## 6. Classification

| Task | Classification |
|---|---|
| Accessible-name, focus-indicator, form status, autocomplete, and interaction fixes | PASSED |
| Post-production contrast investigation and element inventory | PASSED |
| Applying contrast alternatives | REQUIRES APPROVAL; locked brand/design palette |
| Dialog focus traps/restores, per-field validation, reduced-motion/no-JS curtain, cursor behavior, placeholder social link | REQUIRES APPROVAL; interaction or presentation changes |
| Manual assistive-technology testing and WCAG conformance certification | NOT TESTED |
| Claim of WCAG 2.1 AA conformance | NOT TESTED; not claimed |
