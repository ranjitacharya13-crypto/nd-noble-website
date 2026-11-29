# ND Noble — Keyword Strategy

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Production: `https://ndnoble.com/`  
Canonical domain: `https://ndnoble.com/` only  
Current release: deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`

## 1. Evidence basis and limits

This map uses only:

- Published website facts in `src/data/site.js`, `src/data/content.js`, `Programmes.jsx`, `Services.jsx` and `News.jsx`.
- Ordinary public web-search observations made on 2026-11-29.
- The implemented route and metadata map in `src/data/routes.js` and `src/lib/seo.js`.

No Google Search Console query data, keyword volume, keyword difficulty, CPC, click, impression, CTR, or position data was available to the agent. **Search volumes and difficulty are `NOT TESTED`; none are estimated or invented.**

## 2. Keyword-to-URL map

| Intent cluster | Representative query themes | Canonical target | Evidence used |
|---|---|---|---|
| Brand / navigational | `ND-NOBLE`, `ND Noble Coimbatore`, `Nelson Dcruz ND-NOBLE`, `ND Noble training` | `/` | Published brand, founder, contact details and public search observations |
| Home category | `training and consultancy Coimbatore`, `soft skill consultancy Coimbatore`, `professional training Coimbatore` | `/` | Published description, services and location |
| Life skills | `life skill training Coimbatore`, `life skills programme for students`, `confidence and communication training` | `/programmes/life-skill-training/` | Published programme title and focus statement |
| English communication | `English communication training Coimbatore`, `spoken English training for professionals`, `presentation and fluency training` | `/programmes/english-communication-training/` | Published programme title and focus statement |
| Corporate training | `corporate life skills training Coimbatore`, `workplace communication training`, `teamwork and leadership training` | `/programmes/corporate-life-skills/` | Published programme title, expertise pathway and focus statement |
| Experiential learning | `outbound training Coimbatore`, `adventure training for teams`, `team building and leadership activities` | `/programmes/outbound-and-adventure-training/` | Published programme title, expertise pathway and focus statement |
| Career guidance | `career counselling Coimbatore`, `career pathway guidance for students`, `professional goal setting support` | `/programmes/career-counselling/` | Published programme title and focus statement |
| Employability | `employability training Coimbatore`, `placement training Coimbatore`, `resume building and interview readiness` | `/programmes/employability-and-placement-training/` | Published programme title, focus and Bharathiar University insight |
| HR / recruitment | `HR recruitment assignment support`, `candidate evaluation training`, `interviewing skills for recruiters` | `/programmes/hr-and-recruitment-assignment/` | Published programme title and focus statement |
| Faculty development | `faculty development training Coimbatore`, `teacher training programme`, `instructional skills for educators` | `/programmes/faculty-development-training/` | Published programme title, focus and VV Vani Vidyalaya insight |
| Insight / informational | `resume building job readiness`, `communication skills college programme`, `faculty development VV Vani`, `creative learning Geetha Nair`, `community engagement CSR education` | Five `/insights/*/` URLs | Existing published experience highlights, expanded into crawlable articles |
| Enquiry / conversion | `contact ND Noble Coimbatore`, `training enquiry Coimbatore` | `/#contact` | Existing enquiry form; preserved on every new page |

## 3. Public-search observations

Ordinary web searches on 2026-11-29 surfaced:

- Public profiles and search results associating `ND-NOBLE`, Nelson Dcruz, Coimbatore, learning and development, soft skills and corporate training.
- Other genuine Coimbatore training providers competing for broad corporate-training, faculty-development, outbound-training and recruitment-related phrases.
- Event/video references connected to the founder and faculty-development activity.

These observations were used only to check that the site's wording is natural and to avoid unsupported claims. They are **not** rankings, traffic, or GSC performance data.

## 4. Intent and funnel alignment

| Funnel stage | Target URLs | Primary intent |
|---|---|---|
| Discover | `/` and all eight programme pages | Brand and category discovery |
| Evaluate | Programme pages plus related insights | Compare specific capabilities and see real published context |
| Enquire | `/#contact` from every page | Contact/form conversion |
| Return / authority | Insight pages linked from related programmes | Informational re-entry and topical support |

## 5. Duplicate-intent controls

- One canonical URL per published programme. No parallel `/services/*` versions.
- `Trending Tech Savvy` remains a homepage-only theme; no thin duplicate page was created.
- The homepage expertise pathways link only to the matching canonical programme pages.
- Insight pages use unique slugs and do not repeat programme pages verbatim.
- No doorway pages, location variants, keyword-stuffed copy, or city permutations were added.

## 6. Metadata alignment

Each URL has one self-referencing canonical, one H1, a unique title and description, OG/Twitter metadata and JSON-LD. Titles use the published programme name and brand; descriptions use only published focus statements and audiences. No “best”, “top”, “certified”, “award-winning”, price, duration, or result claim was added.

## 7. Owner-gated authority keywords

The following can improve brand entity strength but are deliberately **not** acted on by the agent:

| Item | Required owner action | Classification |
|---|---|---|
| Confirm official business email and phone | Verify that `mail.nelsondcruz@gmail.com` and `+91 97511 33577` are the intended public contact details | REQUIRES OWNER ACTION |
| Google Business Profile | Confirm whether a profile already exists and who owns it; do not create a duplicate | REQUIRES OWNER ACTION |
| Company LinkedIn | Confirm whether an official company page exists; founder profile must not be represented as the company page | REQUIRES OWNER ACTION |
| Facebook | Supply a verified URL or instruct removal of the existing `#` placeholder; excluded from schema meanwhile | REQUIRES OWNER ACTION |
| Instagram / YouTube | Confirm official control of `nd_noble` and `@nd-noble5` | REQUIRES OWNER ACTION |
| Partner/institution references | Confirm naming permission before any further case-study or endorsement copy | REQUIRES OWNER ACTION |

## 8. Measurement plan

Only the owner can check GSC. Recommended sequence:

1. Confirm the sitemap's Last read date and resubmit `https://ndnoble.com/sitemap.xml` once if stale.
2. Run URL Inspection on the homepage, then on a sample of programme and insight URLs.
3. After 7–28 days of data, compare actual queries, impressions and average position with the intended cluster map above.
4. Update titles, internal links or copy only where real data supports a change.

No indexing, ranking, traffic or CTR result is claimed.

## 9. Classification

| Work | Classification |
|---|---|
| Keyword/intent research from public and on-site evidence | PASSED |
| Keyword volumes and difficulty | NOT TESTED |
| Keyword-to-canonical-URL mapping | PASSED |
| Metadata and internal-link alignment | PASSED |
| Duplicate-intent controls | PASSED |
| GSC query validation | BLOCKED; no authorized data source |
| External profile/authority actions | REQUIRES OWNER ACTION |
