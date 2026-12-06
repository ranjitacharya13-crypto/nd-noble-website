# ND Noble Weekly SEO Monitoring

This report records Google Search Console observations without claiming indexing until URL Inspection confirms it.

## Snapshot — 6 December 2026

| Metric | Current observation | Phase 2 baseline | Change |
|---|---:|---:|---:|
| Sitemap status | Success | Success | No change |
| Sitemap discovered URLs | 14 | 14 | No change |
| Sitemap last read | 29 Nov 2026 | 29 Nov 2026 | Pending Google refresh |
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
- The sitemap was resubmitted on 6 December 2026 and is awaiting a new Google read.

## Technical checks

- Production routes return HTTP 200.
- Eligible pages use self-referencing canonicals and `index, follow`.
- `robots.txt` and `sitemap.xml` are live and valid.
- HTTPS is healthy.
- No new technical issue was found that justifies redeployment.

## Outstanding problems

1. Google has not refreshed the sitemap since 29 November.
2. Google has not discovered the 13 new sitemap URLs through the submitted sitemap.
3. Search impressions remain dominated by unrelated Barnes & Noble/Nobel Booksellers queries.
4. Field Core Web Vitals remain unavailable because usage data is insufficient.

## Next monitoring check

Recheck after Google reports a new sitemap last-read date or after a reasonable crawl interval. Reinspect priority URLs in this order: homepage, Life Skills, English Communication, Employability, Faculty Development, then the insight URLs. Do not submit duplicate indexing requests while the existing request and sitemap processing remain pending.
