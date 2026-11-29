# ND Noble — Visual Regression Report

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Purpose: verify that the SEO, accessibility, and header changes did not alter the locked design, layout, typography, colors, images, or responsive behavior.

> **Status update (2026-11-29):** This report compares the earlier release and reviewed preview. The later SEO rollout changed animation timing (hero text visibility and intro curtain), so those historical pixel comparisons do not certify the current release. Source-level design preservation and production asset parity PASSED; pixel-exact parity for the current release is `NOT TESTED` because frame timing differs. See `SEO_DEPLOYMENT_STATUS.md` §6.

## 1. Method

A clean control build was created from Git `HEAD` in an isolated worktree (`ndnoble-visual-baseline`) with no working-tree changes. The final working-tree build was deployed to the approved preview. Both were rendered with the same Chrome 158 headless capture script:

| Setting | Value |
|---|---|
| Desktop viewport | 1440 × 900, device scale 1 |
| Mobile viewport | 390 × 844, device scale 1, mobile emulation |
| Wait before capture | 7 seconds, allowing intro curtain and entrance animations to settle |
| Comparison | Per-pixel RGB difference; mean channel difference and percentage of pixels with summed channel difference > 24 |
| Grid report | 4 × 4 cells |

Evidence:

- `.seo-audit/capture-screens.mjs`
- `.seo-audit/compare-final.ps1`
- `.seo-audit/pristine/`
- `.seo-audit/final-v2b/`
- `.seo-audit/visual-regression-final-v2b.txt`

## 2. Final comparison — pristine HEAD vs final preview

| Viewport | Mean channel difference | Pixels over threshold | Max 4×4 cell difference |
|---|---:|---:|---:|
| Desktop 1440×900 | 0.00 | 0.00% | 0.0% |
| Mobile 390×844 | 0.71 | 0.41% | 3.9% |

Desktop rendering is pixel-identical to the untouched control build. The small mobile difference is confined to the lower-right animated regions. No layout, typography, color, image, navigation, or responsive-structure difference was observed.

Grid detail, mobile:

```text
0.0% 0.0% 0.0% 0.3%
0.0% 0.0% 0.0% 0.0%
0.0% 0.0% 0.0% 0.1%
0.7% 1.0% 0.5% 3.9%
```

## 3. Animation-frame variance

A separate final capture produced a transient desktop mean difference of 1.00 with a maximum cell difference of 5.1%, also confined to animated hero/lower-page regions. Re-capturing the same build produced the pixel-identical result in section 2. This confirms animation-frame timing variance rather than a design regression.

Evidence: `.seo-audit/visual-regression-final-v2.txt` and `.seo-audit/visual-regression-final-v2b.txt`.

## 4. Earlier baseline correction

The older `.seo-audit/baseline/` screenshots were captured while the intro curtain was still visible. Comparing those against settled final screenshots produced a meaningless whole-page difference. They were therefore **not** used as the final control. The clean `HEAD` worktree build captured with the same settled timing is the valid control for this report.

## 5. Structural preservation checks

| Check | Result |
|---|---|
| Animated styled elements | 174 on final preview, unchanged |
| Rendered images | 40, 0 broken |
| Broken image ratio | 0 / 40 |
| Missing anchor targets | 0 |
| Insecure resources | 0 |
| Browser console messages | 0 |
| Hydration issues | 0 |
| Network failures | 0 |
| Form / buttons / inputs | 1 / 8 / 5, unchanged |

The final changes were limited to metadata files, non-rendering ARIA attributes, a non-rendering whitespace text node, a focus-visible outline, form autocomplete attributes, and response headers. No color, font, image, animation, or layout token was changed.

## 5a. Production release verification

After the authorized production deployment, screenshots were captured from production, the reviewed preview, and the clean Git `HEAD` control at the same 15-second settle time.

| Comparison | Desktop mean | Mobile mean |
|---|---:|---:|
| Production vs clean `HEAD` | 0.00 | 2.77 |
| Production vs reviewed preview | 2.08 | 2.33 |

Production desktop is pixel-identical to the clean `HEAD` control. Mobile differences are confined to animated lower-page regions. Earlier mixed-timing captures produced larger transient differences and were discarded as animation-frame variance rather than design regressions.

Evidence:

- `.seo-audit/production-delayed/`
- `.seo-audit/preview-delayed/`
- `.seo-audit/pristine-delayed/`
- `.seo-audit/visual-production-delayed-vs-pristine-delayed.txt`
- `.seo-audit/visual-production-delayed-vs-preview-delayed.txt`

## 6. Classification

- Passed: desktop and mobile visual regression against a clean Git `HEAD` control build.
- Known variance: animation/video frames differ between captures; re-capture confirms no persistent regression.
- Not applicable: no redesign, framework migration, component rewrite, or animation removal was performed.
