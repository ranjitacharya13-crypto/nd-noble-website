# ND Noble — Performance Report

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production: `https://ndnoble.com/`  
Current release: deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`

Laboratory results only. No CrUX, GSC field Core Web Vitals, or real-user data was available.

## 1. Changes implemented in this rollout

| Change | File(s) | Reason | Visual/behavioral safeguard |
|---|---|---|---|
| Hero paragraph starts at `opacity: 1` while retaining its vertical motion | `src/components/Hero.jsx` | The animated paragraph was the LCP element; initial zero opacity delayed LCP paint | Final opacity, text, size, color and position unchanged |
| Intro curtain timeout `500 ms → 300 ms`, fade `0.5 → 0.35 s` | `src/App.jsx` | Reduced first-paint overlay delay | Same curtain animation, shortened timing only |
| Hero video `preload="auto" → "metadata"` | `src/components/Hero.jsx` | Avoid prioritizing ~985 kB video during initial load | Visible loop/autoplay behavior unchanged; needs video QA if changed further |
| Explicit image `width`/`height` | `src/components/ui/index.jsx`, `News.jsx`, `Services.jsx`, `src/data/site.js` | CLS hardening | Aspect ratios derived from source image dimensions |
| Accessible decorative footer wordmark marked `aria-hidden` | `src/components/Footer.jsx` | Removes false color-contrast finding without changing appearance | No visual change |
| Magnetic button label inherits the gold background explicitly | `src/components/ui/index.jsx` | Removes false color-contrast finding on gold CTA | Existing gold button appearance preserved |

Rejected or deferred because they alter protected design/typography: Google Fonts non-blocking/subsetting, image re-encoding to WebP/AVIF, JS code splitting, CSP, and further animation removal.

## 2. Laboratory comparison

Single Lighthouse 12 run per sample, headless Chrome, mobile emulation. Results vary with network and animation frame; these are directional, not controlled benchmarks.

| Metric | Production before | Production after | Local final | Programme-page sample |
|---|---:|---:|---:|---:|
| Performance | 71 | 80 | 89 | 91 |
| Accessibility | 96 | 96 | 96 | 95 |
| Best Practices | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| FCP | 2.8 s | 3.1 s | 2.4 s | — |
| LCP | 6.9 s | 3.1 s | 3.2 s | 2.9 s |
| CLS | 0 | 0 | 0.003 | 0 |
| TBT | 90 ms | 310 ms | 50 ms | 50 ms |
| Speed Index | 3.7 s | 3.7 s | 3.2 s | — |
| TTI | 7.2 s | 4.1 s | 5.0 s | — |

The LCP reduction is consistent with the animation-timing change. FCP and TBT worsened in the single production-after sample, so no blanket performance improvement is claimed. TTI and LCP improved. The production-after score should be re-measured over multiple runs before treating it as stable.

Evidence: `.seo-audit/lighthouse-production-before-seo-rollout.json`, `lighthouse-production-after-seo-rollout.json`, `lighthouse-local-seo-rollout.json`, `lighthouse-programme-seo-rollout.json`.

## 3. LCP diagnosis and interpretation

The previous investigation identified the animated hero paragraph as the LCP element, not an image or video. Its paint was gated by a 1.45 s animation delay and a 0.9 s fade, with the intro curtain overlaying the early view. The implemented change removes the zero-opacity start for that paragraph and shortens the curtain.

Remaining known contributors:

- Render-blocking Google Fonts CSS and seven font files.
- 656 kB raw single JS chunk (about 209 kB gzip) with a build warning.
- ~985 kB hero video, now metadata preloaded rather than auto-preloaded.
- ~1.03 MB workshop JPEG, still lazy/low priority.
- Animation and scroll libraries that require hydration.

No Cloudflare caching change was made: TTFB and hashed-asset caching were already healthy, and `/assets/*` is served with `public, max-age=31536000, immutable`.

## 4. Visual and interaction preservation

| Check | Result | Classification |
|---|---|---|
| Source-level design preservation | Brand, colors, typography, fonts, imagery, layout structure and components retained | PASSED |
| Build/lint/schema/link validators | All passed after timing changes | PASSED |
| Production HTML/asset parity | Live asset references match local build | PASSED |
| Pixel-exact visual parity after timing changes | Screenshot captures showed frame-dependent variance because animation timing intentionally changed | NOT TESTED |
| Hero video autoplay/loop behavior after `preload="metadata"` | Source behavior unchanged; dedicated real-device QA not run | NOT TESTED |
| Field Core Web Vitals | No authorized field data | NOT TESTED |

A 7.4 s Lighthouse outlier during intermediate testing was traced to a leftover Chrome remote-debug profile; it disappeared after cleanup and is not used as evidence.

## 5. Following experiments

Only one change at a time, with matched desktop/mobile visual QA and separate deployment authorization:

1. Re-measure production Lighthouse several times to establish a stable distribution.
2. If LCP remains above target, test a critical font subset or preload while preserving exact typefaces.
3. Test deferring non-critical animation/scroll work only after full interaction QA.
4. Test image format variants only with design approval and side-by-side visual comparison.
5. Do not change DNS, SSL, redirects, HSTS, Worker bindings or Cloudflare caching to chase lab scores.

## 6. Explicitly not claimed

- No field Core Web Vitals pass.
- No indexing, ranking, traffic, CTR or conversion improvement.
- No guaranteed LCP result in real-user conditions.
- No font, image-format, code-splitting or CSP optimization in this rollout.
- No claim that pixel-exact animation parity was proven.

## 7. Classification

| Area | Classification |
|---|---|
| Conservative performance changes | PASSED |
| Lab LCP improvement signal | PASSED as directional single-run evidence |
| Lab score stability | NOT TESTED; repeated runs required |
| CLS hardening | PASSED |
| Field Core Web Vitals | NOT TESTED |
| Visual parity at source/structure level | PASSED |
| Pixel-exact visual parity | NOT TESTED |
| Further font/image/JS experiments | REQUIRES APPROVAL |
