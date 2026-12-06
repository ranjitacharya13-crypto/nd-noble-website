# ND Noble Weekly SEO Monitoring

This report records Google Search Console observations without claiming indexing until URL Inspection confirms it.

## Snapshot — 6 December 2026 (latest live check)

| Metric | Current observation | Phase 2 baseline | Change |
|---|---:|---:|---:|
| Sitemap status | Success | Success | No change |
| Sitemap discovered URLs | 14 | 14 | No change |
| Sitemap last read | 6 Dec 2026 | 29 Nov 2026 | Google reread confirmed |
| Confirmed indexed URLs | 1 | 1 | No change |
| Unknown-to-Google sitemap URLs | 13 | 13 | No change |
| Excluded URLs | 4 | 4 | No change |
| Clicks, comparable 3-month report | 0 | 0 | No change |
| Impressions, comparable 3-month report | 63 | 63 | No change |
| CTR, comparable 3-month report | 0% | 0% | No change |
| Average position | 43.2 | 43.2 | No change |

## Confirmed Google findings

- `https://ndnoble.com/` is indexed.
- The 13 programme and insight URLs remain reported as unknown to Google when individually inspected.
- No newly indexed sitemap URL was confirmed during this monitoring check.
- The Life Skills page has an indexing request recorded, but indexing is not confirmed.
- Google reports no referring sitemap for inspected URLs even though the submitted sitemap contains 14 URLs.
- Search Console now reports the sitemap was submitted and last read on 6 December 2026, with status `Success` and 14 discovered pages.
- The Page indexing report has not refreshed with this sitemap read; its displayed last update remains 30 November 2026.

## Technical checks

- Production routes return HTTP 200.
- Eligible pages use self-referencing canonicals and `index, follow`.
- `robots.txt` and `sitemap.xml` are live and valid.
- HTTPS is healthy.
- No new technical issue was found that justifies redeployment.

## Outstanding problems

1. Google has reread the sitemap, but no additional URL has yet been confirmed indexed in the current Page indexing report.
2. Search impressions remain dominated by unrelated Barnes & Noble/Nobel Booksellers queries.
3. Field Core Web Vitals remain unavailable because usage data is insufficient.

## Next monitoring check

Recheck after the Page indexing report refreshes or after a reasonable crawl interval. Reinspect priority URLs in this order: homepage, Life Skills, English Communication, Employability, Faculty Development, then the insight URLs. Do not submit duplicate indexing requests while the existing request remains pending.
