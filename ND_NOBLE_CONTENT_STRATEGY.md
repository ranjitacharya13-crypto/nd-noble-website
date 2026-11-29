# ND Noble — Content Strategy

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production: `https://ndnoble.com/`  
Current release: deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`

## 1. Source of truth

All published content was derived from the existing website. The new pages do not invent services, qualifications, awards, customers, testimonials, prices, durations, locations, or outcomes.

Primary sources:

- `src/data/site.js` — published programmes, expertise pathways, news items, partners and image sizes.
- `src/data/content.js` — organization facts, expanded programme copy, FAQs, audiences, focus areas, insight copy and related-page maps.
- `src/components/*.jsx` — original design, interaction and business logic.
- `index.html` and `src/lib/seo.js` — metadata and structured data.

## 2. Information architecture

| Content type | Count | URLs | Purpose |
|---|---:|---|---|
| Homepage | 1 | `/` | Brand, services, expertise, insights, contact |
| Programme pages | 8 | `/programmes/*/` | One crawlable URL per published programme |
| Insight articles | 5 | `/insights/*/` | Crawlable versions of existing experience highlights |
| Sitemap entries | 14 | `/sitemap.xml` | Home + 8 programmes + 5 insights |

`Trending Tech Savvy` remains a homepage-only theme because it has no distinct one-to-one programme body. No doorway, duplicate, thin, or unapproved service page was created.

## 3. Programme-page template

Every programme page contains:

1. Unique title and meta description.
2. One H1 matching the published programme title.
3. Two original introductory paragraphs expanding the published one-sentence focus.
4. “Who this is for”, using only published audience types.
5. “What it focuses on”, derived from the exact programme focus statement.
6. “What participants can work towards”, phrased as practice areas rather than guaranteed outcomes.
7. Published use cases, stated as examples rather than client results.
8. The existing five-step ND—NOBLE approach: Understand → Strategize → Develop → Transform → Excel.
9. Three FAQs grounded in the published focus statement.
10. Two to three related internal links and the existing enquiry CTA.
11. BreadcrumbList and minimal Service JSON-LD.
12. Existing typography, palette, spacing, motion components, image treatment and responsive behavior.

## 4. Insight-page template

Each insight is now available as a real URL in addition to the existing modal card. The card has a real `href`; the modal preview was preserved.

| URL | Source item | Content basis |
|---|---|---|
| `/insights/resume-building-job-readiness/` | Resume Building and Job Readiness | Existing Bharathiar University item, expanded without new claims |
| `/insights/communication-skills-hindustan/` | Communication Skills | Existing Hindustan College item |
| `/insights/faculty-development-vv-vani/` | Faculty Development | Existing VV Vani Vidyalaya item |
| `/insights/creative-learning-geetha-nair/` | Creative Learning | Existing Geetha Nair interaction |
| `/insights/community-engagement-csr/` | Community Engagement | Existing education/CSR initiatives item |

Rules applied:

- No `datePublished` or `dateModified` was invented.
- The old `date` fields are institution/context labels, not dates; they are no longer marked up with `<time>` as dates.
- Article JSON-LD contains headline, description, image, author/publisher references and section, but no fabricated dates.
- No author identity was invented; the organization is the publisher/author reference.
- No institution is presented as a client, partner, endorser, or placement result.

## 5. Internal-link map

| From | To |
|---|---|
| Homepage programme card | Matching programme page |
| Homepage Corporate Life Skills pathway | `/programmes/corporate-life-skills/` |
| Homepage Outbound & Adventure pathway | `/programmes/outbound-and-adventure-training/` |
| Life Skill Training | English Communication, Career Counselling, Outbound |
| English Communication | Employability, Corporate Life Skills, communication insight |
| Corporate Life Skills | Outbound, HR/Recruitment, community insight |
| Outbound | Corporate Life Skills, Life Skill Training, faculty-development link |
| Career Counselling | Employability, Life Skill Training |
| Employability | Career Counselling, English Communication, resume insight |
| HR/Recruitment | Corporate Life Skills, Faculty Development |
| Faculty Development | Corporate Life Skills, faculty insight |
| All programme and insight pages | Existing `/#contact` enquiry form |

No new page links to the placeholder Facebook `#`.

## 6. Editorial rules

- Do not publish unverified numbers such as `150+`, `50+`, `98%`, `3+ decades`, or “over 30 years” in new pages, schema or metadata.
- Do not transcribe `Kuvvempu University` or `AI Tools Workshop — Be10x` as formal qualifications until the owner verifies them.
- Do not add reviews, ratings, testimonials, awards, accreditations, prices, durations or guarantees.
- Do not claim endorsement from named institutions or partner logos.
- Do not create pages solely for keywords that lack a real service or unique body of work.
- Keep the visible brand form `ND—NOBLE` while using `ND-NOBLE` as the primary metadata/schema name with alternates.

## 7. Owner-gated content gaps

| Gap | Required owner action | Classification |
|---|---|---|
| Verified publication dates and named authors for insights | Supply real dates/authors if Article dates are wanted | REQUIRES OWNER ACTION |
| Permission to name institutions in case-study style | Confirm naming/endorsement permission | REQUIRES OWNER ACTION |
| Evidence for published statistics and qualifications | Provide substantiation or approve removal from the homepage copy in a separate change | REQUIRES OWNER ACTION |
| Branded email / Facebook / company LinkedIn / GBP | Supply verified details or decide removal | REQUIRES OWNER ACTION |
| GSC query data | Provide authorized access or export | BLOCKED |

## 8. Maintenance cadence

After real GSC data exists, review query-to-page alignment monthly. Update one page at a time, preserve the template, re-run build/lint/schema/link validators, and redeploy only with separate authorization. Do not publish content on a fixed schedule merely to increase page count.

## 9. Classification

| Area | Classification |
|---|---|
| Content architecture | PASSED |
| Programme-page content | PASSED for source consistency |
| Insight-page content | PASSED for source consistency |
| Internal-link implementation | PASSED |
| Structured data/content alignment | PASSED |
| Unsupported-claim exclusion from new pages | PASSED |
| Owner-dependent facts and permissions | REQUIRES OWNER ACTION |
| Editorial performance from GSC data | NOT TESTED; no authorized data |

## Current release note — 2026-11-29

The content routes and programme-page implementation were preserved. The latest release only removed the unverified Facebook placeholder from the contact UI and redeployed the existing content set as Worker version `12e5fae1-522d-46dc-800c-88654f2ca2a7`. No new article was published and no external content was approved.
