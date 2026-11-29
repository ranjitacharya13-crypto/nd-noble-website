# ND Noble — Performance Audit

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Build: `npm run build` (Vite + prerender)  
Method: Lighthouse 13.6.0 laboratory audits, Chrome headless, mobile emulation, local and approved remote preview.

Laboratory results are not real-user Core Web Vitals. No CrUX/GSC field data is available.

> **Status update (2026-11-29):** This audit records the earlier production baseline and investigation. The later authorized rollout implemented the hero-text visibility, intro-curtain timing and video `preload="metadata"` changes described here as recommendations, added image dimensions, and deployed them. Current before/after lab samples and classifications are in `ND_NOBLE_PERFORMANCE_REPORT.md`; “not implemented” statements below are historical.

## 1. Final laboratory results

| Category / metric | Local preview build | Remote approved preview |
|---|---:|---:|
| Performance | 84 | 85 |
| Accessibility | 96 | 96 |
| Best Practices | 100 | 100 |
| SEO | 100 | 69 |
| FCP | 1.7 s | 1.9 s |
| LCP | 4.3 s | 3.9 s |
| CLS | 0 | 0 |
| TBT | 50 ms | 100 ms |
| Speed Index | 3.4 s | 3.2 s |
| TTI | 4.3 s | 3.9 s |

Remote SEO 69 is expected: Cloudflare automatically applies `X-Robots-Tag: noindex` to `workers.dev` Preview URLs. The same build served without that preview header scores 100 for technical SEO locally.

Evidence:

- `.seo-audit/lighthouse-local-final.json`
- `.seo-audit/lighthouse-preview-final-v2.json`

## 2. What was verified as intact

| Check | Result |
|---|---|
| Build | Passed; 192,760 characters prerendered |
| Lint | Passed; no errors |
| Final SEO audit | `ok: true`, `failed: []` |
| Asset check | 14 local paths, 0 missing |
| Anchor check | 9 anchors, 0 missing |
| Browser console | 0 messages |
| Hydration issues | 0 |
| Network failures | 0 |
| Broken images | 0 of 40 |
| Insecure resources | 0 |
| Animated styled elements | 174 |
| Visual regression | No significant regression; see `VISUAL_REGRESSION_REPORT.md` |

## 3. Measured bottlenecks

| Finding | Measured evidence | Decision |
|---|---|---|
| LCP element render delay | 2,737.6 ms of the 3.9 s remote LCP; LCP element is animated hero paragraph | Deferred; changing it would alter protected animation |
| Render-blocking CSS | Google Fonts CSS estimated 907 ms wasted; local CSS also render-blocking | Deferred; font delivery change could alter protected typography timing |
| Unused JavaScript | 84 KiB estimated savings in 605 kB bundle | Deferred; tree-shaking would require icon/animation library changes |
| Main-thread work | 3.6 s total; Style/Layout 953 ms, Script Evaluation 626 ms, Other 1,600 ms | No change; animation surface is protected |
| Largest first-load asset | Workshop JPEG 1,028,331 bytes | Deferred; re-encode requires visual QA and approval |
| Background video | 985,252 bytes; downloads immediately via `preload="auto"` | Deferred; changing it changes protected hero behavior |
| Total first-load weight | 2,439 KiB | Context only; not a direct score |

## 4. Implemented performance-related change

`public/_headers` was added and verified on the final preview:

| Path | Header | Verified result |
|---|---|---|
| All responses | `X-Content-Type-Options: nosniff` | Present |
| All responses | `Referrer-Policy: strict-origin-when-cross-origin` | Present |
| All responses | `X-Frame-Options: SAMEORIGIN` | Present |
| All responses | `Permissions-Policy: camera=(), geolocation=(), microphone=(), payment=()` | Present |
| `/assets/*` | `Cache-Control: public, max-age=31536000, immutable` | Present on hashed JS |
| `/images/*` | `Cache-Control: public, max-age=86400` | Present on sampled image |
| `/videos/*` | `Cache-Control: public, max-age=86400` | Present on sampled video |

The cache rules are expected to reduce repeat-visit transfer. Lighthouse measures a cold load and does not verify that expected saving, so no repeat-visit byte reduction is claimed as measured. The automatic preview `x-robots-tag: noindex` remains present and was not removed.

## 5. Performance stability

Lighthouse runs vary by animation frame and network conditions. The final remote preview was audited twice:

| Run | Performance | FCP | LCP | TBT |
|---|---:|---:|---:|---:|
| Hardening run | 83 | 2.2 s | 4.1 s | 120 ms |
| Final run | 85 | 1.9 s | 3.9 s | 100 ms |

No performance-specific source optimization was made between those runs; the difference is laboratory variance.

## 5a. Production lab audit after release

| Metric | Production |
|---|---:|
| Performance | 74 |
| Accessibility | 96 |
| Best Practices | 100 |
| SEO | 100 |
| FCP | 2.0 s |
| LCP | 6.5 s |
| CLS | 0 |
| TBT | 90 ms |
| Speed Index | 3.5 s |
| TTI | 6.7 s |

Evidence: `.seo-audit/lighthouse-production.json`.

SEO 100 confirms no production `noindex` penalty. The lower Performance and LCP values are cold external laboratory results affected by network conditions and protected animation timing; they are not real-user Core Web Vitals and no field-data pass is claimed.

## 5b. Production LCP investigation

### Actual LCP element

Lighthouse's LCP breakdown identifies the hero paragraph, not an image or video:

- Selector: `div > div.mt-12 > div.max-w-xl > p.text-base`
- Text: `Empowering individuals and organizations through professional training, coaching and transformative learning experiences.`
- Size in the audited mobile viewport: 364 × 89 px
- LCP subparts: Time to first byte **317 ms**, element render delay **2,837 ms**
- LCP request discovery: no LCP image request; this is text paint timing

Evidence: `.seo-audit/prod-perf-details.json`.

### Root-cause chain

| Cause | Measured / source evidence | Effect on LCP |
|---|---|---|
| LCP text is animation-gated | Prerendered HTML contains `style="opacity:0;transform:translateY(24px)"`; `src/components/Hero.jsx` applies `delay: 1.45` and `duration: 0.9` | The text cannot be the LCP paint until hydration and the delayed fade complete. This is the dominant cause of the 2,837 ms render delay. |
| Intro curtain overlays the hero | Prerendered HTML contains the full-screen curtain with `opacity:1`; `src/App.jsx` removes it 500 ms after hydration and fades for 500 ms | Even if hero text is styled visible, the curtain can hide it during early load. Reduced-motion users skip it, but Lighthouse does not. |
| Render-blocking font CSS | Google Fonts stylesheet completed at 585 ms; Lighthouse estimates 938 ms wasted and 630 ms potential render-blocking saving | Delays first render and font settling for the animated text. Preconnects exist, but the CSS chain remains critical. |
| 7 web fonts | Font files completed around 825–862 ms after the CSS response | Text paint can wait on font delivery even with `display=swap`; family/weight breadth increases the critical chain. |
| Hydration-dependent JavaScript | 605 kB raw / 202.8 kB transferred JS; 632 ms scripting; 670 ms script evaluation; 83 KiB unused JavaScript | Framer Motion, GSAP, Lenis, and React must execute before delayed hero animations start. |
| Hero video | `preload="auto"`, 985,185 transferred bytes, completed at 770 ms, low priority | Not the LCP resource, but competes for early bandwidth and can delay lower-priority work. |
| Workshop JPEG | 1,028,309 transferred bytes, completed at 1,076 ms, lazy/low priority | Not the LCP resource; contributes to total 2,449 KiB weight. |
| Third-party resources | Google Fonts and Cloudflare Insights beacon/RUM; 18 requests total | Small third-party overhead; no obvious third-party LCP dependency. |
| Cloudflare delivery | TTFB 317 ms in LCP breakdown; server response audit 100–101 ms; hashed assets immutable; images/video 1-day cache | Origin/caching is not the bottleneck. Do not change Cloudflare caching to fix LCP. |

### Priority recommendations — not implemented

All items below change protected behaviour, typography, media, or animation and therefore require exact approval plus visual regression testing. Expected benefits are targets to verify, not measured savings.

| Priority | Recommendation | Measurable expected benefit | Approval / test requirement |
|---|---|---|---|
| P0 | Make the LCP hero paragraph visible in the initial HTML: remove `initial={{ opacity: 0, y: 24 }}` for that paragraph, or keep the visual motion on a non-LCP wrapper while the text itself is painted immediately. Do not change wording, size, color, or final position. | Remove the fixed 1.45 s animation delay plus most of the 0.9 s fade from LCP; target lab LCP reduction of roughly 1.5–2.3 s. | REQUIRES APPROVAL; 15-second matched desktop/mobile visual regression and reduced-motion check. |
| P0 | Remove or shorten the initial intro curtain on first load, or render it only after the hero is painted. Keep the existing animation for later navigation only if approved. | Remove up to ~1 s of overlay delay; target improvement in both FCP visibility and LCP. | REQUIRES APPROVAL; animation and no-JS presentation must be reviewed. |
| P1 | Self-host only the font subsets actually used above the fold, or reduce the requested family/weight matrix while preserving the exact rendered typeface. Keep `font-display: swap` and preconnect/preload only the critical file(s). | Lighthouse estimates 630 ms render-blocking saving; font completion could move from ~860 ms to well under the current critical chain. | REQUIRES APPROVAL; typography and font-swap visual regression required. |
| P1 | Code-split or defer non-critical animation/scroll libraries so the hero text does not wait on the full 605 kB bundle. | Reduce 670 ms script evaluation and 83 KiB unused JS; likely improves TBT and hydration timing. | REQUIRES APPROVAL; full interaction QA required. |
| P2 | Test `preload="metadata"` or deferred video attach after first paint, with a poster if needed. Do not change the video file or visible loop behaviour unless approved. | Frees ~985 kB of early transfer; expected modest LCP/FCP improvement on cold connections, neutral on cache hits. | REQUIRES APPROVAL; hero animation/video QA required. |
| P2 | Re-encode the 1.03 MB workshop JPEG to WebP/AVIF at identical displayed dimensions, then visually compare. | Potential 50–70% byte reduction (~500–700 kB); unlikely to move LCP because it is lazy/low priority. | REQUIRES APPROVAL; image quality visual QA required. |
| P3 | Keep Cloudflare caching as-is and Cloudflare Insights as-is. | Avoids risk; TTFB and cache behaviour are already healthy. | PASSED; no change proposed. |

## 6. Explicitly not claimed

- No real-user Core Web Vitals pass is claimed.
- No indexing, ranking, traffic, or conversion improvement is claimed.
- No LCP fix is claimed; LCP remains above the 2.5 s lab target.
- No first-load byte reduction is claimed from `_headers`.
- No animation, font, image, or video change was made to improve scores.

## 7. Classification

| Task | Classification |
|---|---|
| Build, lint, validators, browser/hydration checks, lab audits, header verification | PASSED |
| Production LCP element and root-cause investigation | PASSED |
| Cloudflare TTFB/cache assessment | PASSED; no caching change recommended |
| Field Core Web Vitals / CrUX | NOT TESTED; no authorized field data source |
| LCP text animation change | REQUIRES APPROVAL; protected animation |
| Intro curtain change | REQUIRES APPROVAL; protected animation |
| Font delivery / subsetting | REQUIRES APPROVAL; protected typography |
| JS code splitting/deferral | REQUIRES APPROVAL; interaction QA required |
| Video preload change | REQUIRES APPROVAL; protected hero behavior |
| Image re-encoding | REQUIRES APPROVAL; visual QA required |
