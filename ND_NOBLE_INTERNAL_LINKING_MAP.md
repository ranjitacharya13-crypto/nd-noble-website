# ND Noble internal linking map

Audit date: `2026-11-29`  
Production: `https://ndnoble.com/`

## Crawlable route set

The site has 14 sitemap routes: one homepage, eight programme pages and five insight pages. The existing validator reports zero broken internal links and zero missing anchors across the checked route set.

## Link architecture

| Source | Destination | Purpose |
|---|---|---|
| Homepage programme cards | Matching `/programmes/*/` page | Direct service discovery |
| Homepage expertise pathways | Corporate Life Skills and Outbound pages | Highlight priority service paths |
| Homepage insight cards | Matching `/insights/*/` page | Make existing insight content crawlable |
| Each programme page | Two or three related programme/insight pages | Topical context and next-step discovery |
| Each programme page | `/#contact` | Enquiry conversion path |
| Each insight page | Supporting programme page | Connect informational intent to service intent |
| Each insight page | Other insight pages | Related reading and crawl depth |
| Footer services | Programme pages | Persistent service navigation |
| BreadcrumbList | Homepage and section anchors | Hierarchical context in structured data |

## Programme-to-intent map

| Programme | Primary intent | Supporting internal destinations |
|---|---|---|
| Life Skill Training | Personal capability and life skills | English Communication, Career Counselling, Outbound |
| English Communication Training | Spoken/professional communication | Employability, Corporate Life Skills, Communication insight |
| Corporate Life Skills | Workplace behaviour and team capability | Outbound, HR/Recruitment, Community insight |
| Outbound and Adventure Training | Experiential teamwork and leadership | Corporate Life Skills, Life Skill Training, Faculty Development |
| Career Counselling | Career direction and decision support | Employability, Life Skill Training |
| Employability and Placement Training | Work readiness and employability | Career Counselling, English Communication, Resume insight |
| HR and Recruitment Assignment | HR/recruitment process support | Corporate Life Skills, Faculty Development |
| Faculty Development Training | Educator development | Corporate Life Skills, Faculty insight |

## Maintenance rules

- Keep every published programme reachable from the homepage or persistent navigation.
- Link new insights to exactly one primary supporting programme and the enquiry path.
- Use descriptive anchors that describe the destination; do not add links solely to increase link count.
- Do not create location pages without a distinct service and evidence-backed content.
- Re-run the all-page validator after any route, anchor or content change.
