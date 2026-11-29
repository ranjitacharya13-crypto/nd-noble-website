# ND Noble — Cloudflare Deployment Report

Date: 2026-11-29  
Branch: `seo/technical-foundation`  
Status: **authorized production release completed and verified; zone/DNS/SSL/redirect changes were not performed**

> **Status update (2026-11-29):** The later SEO rollout deployed deployment `a4d46ead-7bfc-4c58-88ab-23ff94117b9a`, version `b9288318-7601-468c-a4ac-f3ea4d62fdcd`, to the same Worker. No Cloudflare zone, DNS, SSL, redirect, WWW, HSTS, binding, or `edunova-x` change was made by that rollout. Current status is in `SEO_DEPLOYMENT_STATUS.md`.

## 1. Target architecture

| Item | Value |
|---|---|
| Cloudflare account | `Ranjitacharya13@gmail.com's Account` |
| Account ID | `2ddb036361d7d7075a03f0228bd44d92` |
| Zone | `ndnoble.com` |
| Zone ID | `c2657c2edebfa5e883e47caf5cb3223a` |
| Worker | `nd-noble-website` |
| Architecture | Worker + Workers Assets SPA fallback |
| Compatibility date | `2026-11-27` |
| Bindings | None |
| Local config | `wrangler.jsonc` |
| Build output | `dist/` |
| Unrelated Worker | `edunova-x`, untouched |

## 2. Production deployment

| Item | Value |
|---|---|
| Authorization | Explicit production deployment authorization for `nd-noble-website` only |
| Deployment date/time | 2026-11-29 14:17:31–14:17:43 IST (`2026-11-29T08:47:38.555819Z` Cloudflare `created_on`) |
| Command | `npx wrangler deploy --config wrangler.jsonc` |
| Worker | `nd-noble-website` |
| Deployment ID | `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0` |
| Version ID | `741afa0b-c367-4418-ba28-a45fbda2a4b4` |
| Version number | 5 |
| Deployment count after release | 5 (was 4) |
| Rollback reference | Deployment `5cf6f727-7d5e-4644-befd-69849b8a6aef`, version `128f2e30-a318-44c8-b531-5826226a49a1` |
| Result | PASSED; exit 0 |

Complete deployment output was captured to `.seo-audit/production-deploy-output.txt`:

```text
DEPLOY_STARTED=2026-11-29T14:17:31.0852072+05:30

 ⛅️ wrangler 4.169.0
────────────────────
🌀 Building list of assets...
✨ Read 23 files from the assets directory C:\Users\ASUS\Downloads\nd noble website\dist
🌀 Starting asset upload...
No updated asset files to upload. Proceeding with deployment...
Total Upload: 0.31 KiB / gzip: 0.22 KiB
Uploaded nd-noble-website (7.86 sec)
No targets deployed for nd-noble-website (2.19 sec)
Current Version ID: 741afa0b-c367-4418-ba28-a45fbda2a4b4
DEPLOY_EXIT=0
DEPLOY_FINISHED=2026-11-29T14:17:43.8403806+05:30
```

`No updated asset files to upload` is expected: the asset bytes were already uploaded for the reviewed preview. `No targets deployed` means no new target binding was created; the existing `ndnoble.com` binding was reused. Cloudflare API state after release is captured in `.seo-audit/post-deploy-cloudflare-state.json`.

## 3. Live production state

| Check | Result |
|---|---|
| `https://ndnoble.com/` | HTTP 200 |
| Title | `ND Noble | Official Website` |
| Canonical | `https://ndnoble.com/` |
| Production `X-Robots-Tag` | None observed |
| `robots.txt` | HTTP 200 |
| `sitemap.xml` | HTTP 200 |
| `http://ndnoble.com/` | HTTP 200, no redirect; unchanged and out of scope |
| `www.ndnoble.com` DNS | Not modified |
| HSTS | Not observed; out of scope |
| Domain binding | One `ndnoble.com` binding in zone `c2657c2edebfa5e883e47caf5cb3223a` |
| Bindings | None |
| `edunova-x` | Untouched |

No DNS, SSL, Always Use HTTPS, WWW redirect, routing, or custom-domain preview setting was changed.

## 4. Approved preview-host change

The user explicitly approved enabling isolated preview URLs only.

| Setting | Before | After |
|---|---|---|
| Production workers.dev URL (`enabled`) | `false` | `false` |
| workers.dev Preview URLs (`previews_enabled`) | `false` | `true` |
| `ndnoble.com` custom-domain previews | `false` | `false` |
| `ndnoble.com` custom domain | `enabled` | `enabled` |

Local `wrangler.jsonc` contains `"preview_urls": true` and `"workers_dev": false` so the approved setting is reproducible. Cloudflare's automatic `X-Robots-Tag: noindex` on preview responses remains in place.

## 5. Preview deployments created under `nd-noble-website`

All deployments below are Previews of the existing Worker, not new Workers or Pages projects.

| Tag | Purpose | Deployment ID |
|---|---|---|
| initial | SEO foundation preview | `db996a65-e4ac-4537-8ee1-f09ae4519f1c` |
| `seo-hardening` | Security/cache headers and accessible-name fixes | `c22238b4-d861-4c27-a9fe-16722d347fc3` |
| `seo-final` | Focus ring, form status, autocomplete | `36ac27e4-f2b0-4b6c-9857-62c106eb3a61` |
| `seo-final-v2` | Brand-name text separator | `e153f8c4-67ff-4aab-98c9-ee3fd362bc56` |

Stable preview URL used for final verification:

```text
https://seo-technical-foundation-nd-noble-website.ranjitacharya13.workers.dev/
```

Preview slug: `seo-technical-foundation`  
Preview ID: `0ca40311cea941b1aee7b06e60ea6ba9`

The stable preview alias and deployment-specific URL `https://e153f8c4-nd-noble-website.ranjitacharya13.workers.dev/` were hash-verified identical for root HTML, CSS, JS, `robots.txt`, and `sitemap.xml`. Evidence: `.seo-audit/preview-alias-match.json`.

## 6. Pre-deployment verification

| Check | Result |
|---|---|
| Git branch | `seo/technical-foundation` |
| Staged changes | None |
| Required reports read | PASSED |
| `wrangler.jsonc` target | `nd-noble-website` |
| Zone/name | `ndnoble.com` |
| Rebuild from source | PASSED; same asset hashes as reviewed preview |
| `npm run lint` | PASSED |
| SEO/asset/anchor validators | PASSED |
| Wrangler dry run | PASSED |
| Reviewed preview hash match | PASSED for all servable files |

Evidence: `.seo-audit/release-match-before-build.json`, `.seo-audit/release-match-after-build.json`, `.seo-audit/build-production.txt`, `.seo-audit/lint-production.txt`, `.seo-audit/dry-run-production.txt`.

## 7. Post-deployment verification

| Check | Result |
|---|---|
| Production homepage | PASSED; HTTP 200 |
| Title/canonical | PASSED; new metadata live |
| `robots.txt` / `sitemap.xml` / favicon / OG image | PASSED; HTTP 200 |
| Security/cache headers | PASSED; see `SEO_DEPLOYMENT_STATUS.md` |
| No production `noindex` | PASSED |
| Browser console / hydration / network | PASSED; 0 / 0 / 0 |
| Images / anchors / insecure resources | PASSED; 0 broken / 0 missing / 0 insecure |
| SPA fallback | PASSED; unknown path served production HTML |
| Desktop/mobile visual check | PASSED; see `VISUAL_REGRESSION_REPORT.md` |
| Cloudflare deployment/version | PASSED; count 5, version 5 |

Evidence: `.seo-audit/production-remote-report.json`, `.seo-audit/production-browser-report.json`, `.seo-audit/production-interaction-report.json`.

## 8. Post-production HTTPS and domain audit

Inspection date: 2026-11-29. This phase was read-only. No DNS, SSL, redirect, HSTS, WWW, ruleset, or routing value was changed.

### 8.1 Authorized state inspection

| Item | Result |
|---|---|
| Zone lookup via Cloudflare API | PASSED; `ndnoble.com`, zone ID `c2657c2edebfa5e883e47caf5cb3223a`, status `active`, type `full`, not paused |
| Nameservers | PASSED; `micah.ns.cloudflare.com`, `monroe.ns.cloudflare.com` |
| Worker domain binding | PASSED; `hostname=ndnoble.com`, `service=nd-noble-website`, `environment=production`, `enabled=true`, `previews_enabled=false`, zone ID unchanged |
| DNS records via Cloudflare API | BLOCKED; `403 Authentication error` with the current Wrangler OAuth token |
| Zone settings via Cloudflare API | BLOCKED; `403 Unauthorized to access requested resource` for `always_use_https`, `automatic_https_rewrites`, `hsts`, `min_tls_version`, `ssl`, `security_level`, `browser_check` |
| Rulesets / page rules via Cloudflare API | BLOCKED; `403 Authentication error` / `403 Unauthorized to access requested resource` |
| Certificate packs via Cloudflare API | BLOCKED; `403 Unauthorized to access requested resource` |

Wrangler reports `zone (read)` and `ssl_certs (write)` scopes, but the stored OAuth token could not read zone-level settings, DNS, rulesets, or certificate packs through the REST API. No Global API Key was used.

Evidence: `.seo-audit/cf-domain-audit-sequential.json`, `.seo-audit/cf-single-probe.json`.

### 8.2 Externally observable domain state

| Check | Result |
|---|---|
| `https://ndnoble.com/` | PASSED; HTTP 200, `server: cloudflare` |
| `http://ndnoble.com/` | REQUIRES APPROVAL; observed HTTP 200 with no `Location` header |
| Redirect loop | PASSED; no redirect chain observed in any tested path |
| HSTS | REQUIRES APPROVAL; `Strict-Transport-Security` absent on HTTPS responses |
| `https://www.ndnoble.com/` | PASSED inspection; DNS lookup fails / no A or CNAME record |
| `http://www.ndnoble.com/` | PASSED inspection; DNS lookup fails / no A or CNAME record |
| Apex A records | PASSED; `104.21.41.113`, `172.67.164.115` |
| Apex TXT records | PASSED; none found, so no GSC verification record exists yet |
| Canonical consistency | PASSED; both HTTP and HTTPS HTML expose one canonical `https://ndnoble.com/` |
| Sitemap consistency | PASSED; `https://ndnoble.com/sitemap.xml` contains one URL, `https://ndnoble.com/` |
| `robots.txt` | PASSED; `Allow: /`, sitemap line is the canonical HTTPS apex URL |
| Old domains | PASSED; no `ndnoble.in` or `nd-noble.example` references |

Evidence: `.seo-audit/http-domain-audit.json`, `.seo-audit/canonical-consistency.json`.

### 8.3 HTTPS certificate status

| Item | Result |
|---|---|
| TLS handshake | PASSED; browser/Node validated the certificate |
| Protocol / cipher | PASSED; TLSv1.3, `TLS_AES_256_GCM_SHA384` |
| Subject / issuer | PASSED; `CN=ndnoble.com`, Google Trust Services `WE1` |
| Validity | PASSED; 2026-11-28T15:23:04Z to 2027-02-26T16:23:02Z, 89 days remaining at audit time |
| Cloudflare certificate-pack state | BLOCKED; REST read denied |

The edge certificate is valid for the canonical apex domain. This does not imply HSTS readiness; HSTS should wait until HTTPS-only delivery is confirmed.

### 8.4 Safest configuration proposal — requires approval

No change was made. The safest sequence is:

1. **Enable Always Use HTTPS for `ndnoble.com`**, or add one 301 redirect rule from `http://ndnoble.com/*` to `https://ndnoble.com/$1`. Prefer the built-in Cloudflare setting because it is simpler and easier to audit. Do not enable both mechanisms at once.
2. Verify `http://ndnoble.com/` returns a single 301 to `https://ndnoble.com/`, `https://ndnoble.com/` still returns 200, and no loop exists on `/`, `/robots.txt`, `/sitemap.xml`, or a fallback path.
3. Keep the existing Worker custom-domain binding unchanged. Do not create a new Worker, Pages project, or DNS record for the apex redirect.
4. Only if the owner wants `www` support: add `CNAME www -> ndnoble.com` (proxied), bind `www.ndnoble.com` to `nd-noble-website`, and add a single 301 from `https://www.ndnoble.com/*` to `https://ndnoble.com/$1`. If `www` is not wanted, leave it absent.
5. After HTTPS-only delivery and any desired `www` behaviour are stable, enable HSTS with a short `max-age=300`, no `includeSubDomains`, and no preload. Increase `max-age` only after observation. Add `includeSubDomains` only after all subdomains are confirmed HTTPS-only. Preload must not be requested without a long-term commitment.
6. Confirm that preview URLs remain `noindex` and that production remains free of `X-Robots-Tag`.

### 8.5 Phase 1 classification

| Task | Classification | Note |
|---|---|---|
| Inspect zone/domain via API | PASSED | Zone found and binding confirmed |
| Inspect DNS/rulesets/settings/cert packs via API | BLOCKED | Current token lacks effective zone-level REST access |
| Inspect external DNS and HTTP behavior | PASSED | Read-only checks completed |
| HTTPS certificate validity | PASSED | Valid 89 days, TLS 1.3 |
| HTTP-to-HTTPS redirect | REQUIRES APPROVAL | Currently no redirect; exact fix proposed |
| Redirect-loop check | PASSED | No loop present |
| HSTS readiness | REQUIRES APPROVAL | Enable only after HTTPS redirect is verified |
| WWW availability | PASSED inspection | No `www` DNS record observed |
| Canonical domain consistency | PASSED | Apex HTTPS canonical used consistently |
| Apply any Cloudflare change | REQUIRES APPROVAL | Exact proposal above not yet approved |

### 8a. Approved HTTPS + WWW canonical configuration — implementation attempt

Date: 2026-11-29. The owner subsequently approved the exact target configuration: HTTP and HTTPS apex and WWW must all resolve to `https://ndnoble.com/` with 301 redirects, preserving paths and query strings, while keeping the existing apex Worker deployment unchanged.

Authorized mutations are limited to: Always Use HTTPS, one proxied `www` CNAME, and one WWW-to-apex 301 redirect. HSTS, SSL/TLS encryption mode, Worker bindings, Worker code, `wrangler.jsonc`, site source, SEO metadata, `robots.txt`, `sitemap.xml`, and other domains remain out of scope.

#### Refreshed read-only findings

| Check | Result | Classification |
|---|---|---|
| Zone | `ndnoble.com`, ID `c2657c2edebfa5e883e47caf5cb3223a`, active, full, unproxied flag `paused=false` | PASSED |
| Worker binding | `ndnoble.com` → `nd-noble-website`, production, enabled, `previews_enabled=false` | PASSED |
| DNS records via REST API | `403 10000: Authentication error` | BLOCKED |
| Zone settings via REST API | `403 9109: Unauthorized to access requested resource` / `403 10000: Authentication error` | BLOCKED |
| Redirect rules / page rules / bulk redirects via REST API | `403` for rulesets and page rules | BLOCKED |
| SSL certificate packs via REST API | `403 9109: Unauthorized to access requested resource` | BLOCKED |
| `http://ndnoble.com/` | HTTP 200, no `Location` header | PASSED inspection |
| `https://ndnoble.com/` | HTTP 200 | PASSED |
| `http://www.ndnoble.com/` | DNS fetch failed | PASSED inspection |
| `https://www.ndnoble.com/` | DNS fetch failed | PASSED inspection |
| Apex edge certificate | TLSv1.3, `CN=ndnoble.com`, Google Trust Services `WE1`, valid to 2027-02-26 | PASSED |
| WWW certificate coverage | Cannot confirm without DNS/edge-certificate API access | NOT TESTED |
| Redirect loop | No loop observed on tested paths | PASSED |
| Apex canonical / sitemap / robots | All use `https://ndnoble.com/` | PASSED |

Evidence: `.seo-audit/cf-domain-audit-refresh.json`, `.seo-audit/http-domain-audit-refresh.json`.

#### Implementation blocker

No mutation was performed. The current Wrangler OAuth token can list the zone and Worker custom-domain binding, but Cloudflare REST rejects DNS, zone-settings, ruleset, page-rule, and certificate-pack read/write operations. Because original rule/DNS values cannot be recorded through the API, implementing the change would be unsafe and would violate the rollback-safeguard requirement.

Minimum required dashboard/access action — no Global API Key and no credentials in chat:

1. Create a short-lived scoped Cloudflare API token in the dashboard with zone resource limited to `ndnoble.com` and these permissions: `Zone Settings Edit`, `DNS Edit`, `Single Redirect Edit` (or `Dynamic URL Redirects Edit`), `Zone Read`, `SSL and Certificates Read`, and `Workers Scripts Read` if Worker-binding re-verification is desired.
2. Store the token locally outside the repository at `C:\Users\ASUS\AppData\Local\Temp\opencode\cf-api-token.txt`, then notify the agent that the file is ready. The token must not be pasted into the chat or added to the project.
3. **Owner decision:** perform the three approved changes manually in the Cloudflare dashboard, then request external validation. No scoped token will be created.

#### Exact dashboard actions for the owner

1. **SSL/TLS → Edge Certificates → Always Use HTTPS:** switch **On**. Do not change the SSL/TLS encryption mode and do not enable HSTS.
2. **DNS → Records → Add record:** type `CNAME`, name `www`, target `ndnoble.com`, proxy status **Proxied**, TTL **Auto**. First confirm no existing `www` record; create only one. Do not change apex records.
3. **Rules → Overview → Create rule → Redirect Rule:** name it `WWW to apex (301)`. Use the wildcard pattern `https://www.ndnoble.com/*`, target `https://ndnoble.com/${1}`, status `301 - Permanent Redirect`, and **Preserve query string: On**. Deploy it. Do not create any apex redirect rule, because Always Use HTTPS will handle the apex. Do not add a Worker binding for `www`; the edge redirect is evaluated before origin routing.

After DNS propagation, wait until `https://www.ndnoble.com/` completes a TLS handshake before validation. The validation script `.seo-audit/https-www-validation.mjs` will then test all variants, paths, queries, canonical, `X-Robots-Tag`, Worker content markers, DNS, and certificates.

#### Design note

With zone-level Always Use HTTPS enabled, Cloudflare handles `http://ndnoble.com/* → https://ndnoble.com/$1`. A proxied `www` CNAME plus one Single Redirect handles `www.ndnoble.com/* → https://ndnoble.com/$1`. Cloudflare evaluates zone-level Always Use HTTPS before Single Redirects, so `http://www.ndnoble.com/*` may take two 301 hops: first to `https://www.ndnoble.com/$1`, then to `https://ndnoble.com/$1`. This is a chain but not a loop. A no-chain alternative would require replacing Always Use HTTPS with explicit Single Redirect rules for both hostnames, which is outside the three authorized mutations and needs separate approval.

#### Pre-change external validation baseline

Evidence: `.seo-audit/https-www-validation-before.txt`, `.seo-audit/https-www-validation.json`.

| Test | Classification |
|---|---|
| `https://ndnoble.com/` → HTTPS apex 200 | PASSED |
| `http://ndnoble.com/` → HTTPS apex | FAILED; HTTP 200, no redirect |
| `http://www.ndnoble.com/` → HTTPS apex | FAILED; no DNS |
| `https://www.ndnoble.com/` → HTTPS apex | FAILED; no DNS |
| `http://ndnoble.com/robots.txt` → HTTPS | FAILED; HTTP 200, no redirect |
| `https://www.ndnoble.com/robots.txt?audit=1` → apex with query | FAILED; no DNS |
| `http://www.ndnoble.com/sitemap.xml` → apex | FAILED; no DNS |
| `https://www.ndnoble.com/sitemap.xml?audit=1` → apex with query | FAILED; no DNS |
| `https://ndnoble.com/sitemap.xml` | PASSED |
| `https://ndnoble.com/robots.txt` | PASSED |
| `http://www.ndnoble.com/?audit=1` → apex with query | FAILED; no DNS |
| Apex DNS / certificate / canonical / noindex / Worker content | PASSED |
| WWW DNS / certificate | FAILED; `ENOTFOUND` |
| Cloudflare API reads of DNS/settings/rules/certs | BLOCKED |

### 8b. Final validation after owner dashboard changes

Validation time: 2026-11-29T09:33:50Z. The owner performed the three dashboard changes; the agent performed no Cloudflare mutation. The validator waited for DNS/TLS readiness: WWW resolved on the first attempt and completed an authorized TLSv1.3 handshake. Evidence: `.seo-audit/https-www-validation-after.txt`, `.seo-audit/https-www-validation.json`.

#### Original vs new configuration

| Item | Original configuration | New configuration | Classification |
|---|---|---|---|
| DNS records via API | Could not be read; `403 10000: Authentication error` | Still cannot be read through the current OAuth token | BLOCKED |
| Apex DNS (external) | A records `104.21.41.113`, `172.67.164.115` | Same two Cloudflare A records | PASSED |
| WWW DNS (external) | `ENOTFOUND www.ndnoble.com`; no record | Resolves to `172.67.164.115` and `104.21.41.113`, matching the proxied Cloudflare edge | PASSED |
| WWW record detail | No API record available | Owner reported one proxied CNAME `www → ndnoble.com`, TTL Auto; no duplicate observed | PASSED by owner report and external resolution; API detail BLOCKED |
| Redirect rules / Always Use HTTPS via API | Could not be read; `403` | Still cannot be read through the current OAuth token | BLOCKED |
| Externally observed redirects | No redirects; HTTP apex returned 200 | All four variants redirect as required | PASSED |
| Always Use HTTPS setting | Not externally observable as enabled | Owner reports ON; HTTP apex and HTTP WWW first hops return 301 to HTTPS on the same host | PASSED by behavior; direct setting read BLOCKED |
| WWW-to-apex redirect rule | Did not exist externally | Owner reports enabled wildcard rule with query preservation; HTTPS WWW requests return 301 to apex with path/query preserved | PASSED by behavior; direct rule read BLOCKED |
| HSTS | Header absent | Header still absent; explicitly out of scope | PASSED as unchanged; NOT TESTED as an enabled feature |

#### Redirect-chain results

| Request | Observed chain | Final | Classification |
|---|---|---:|---|
| `http://ndnoble.com/` | `301 → https://ndnoble.com/` | 200 | PASSED |
| `https://ndnoble.com/` | no redirect | 200 | PASSED |
| `http://www.ndnoble.com/` | `301 → https://www.ndnoble.com/` → `301 → https://ndnoble.com/` | 200 | PASSED |
| `https://www.ndnoble.com/` | `301 → https://ndnoble.com/` | 200 | PASSED |
| `http://ndnoble.com/robots.txt` | `301 → https://ndnoble.com/robots.txt` | 200 | PASSED |
| `https://www.ndnoble.com/robots.txt?audit=1` | `301 → https://ndnoble.com/robots.txt?audit=1` | 200 | PASSED |
| `http://www.ndnoble.com/sitemap.xml` | `301 → https://www.ndnoble.com/sitemap.xml` → `301 → https://ndnoble.com/sitemap.xml` | 200 | PASSED |
| `https://www.ndnoble.com/sitemap.xml?audit=1` | `301 → https://ndnoble.com/sitemap.xml?audit=1` | 200 | PASSED |
| `https://ndnoble.com/sitemap.xml` | no redirect | 200 | PASSED |
| `https://ndnoble.com/robots.txt` | no redirect | 200 | PASSED |
| `http://www.ndnoble.com/?audit=1` | `301 → https://www.ndnoble.com/?audit=1` → `301 → https://ndnoble.com/?audit=1` | 200 | PASSED |
| `http://ndnoble.com/assets/index-CxSxkepz.js` | `301 → https://ndnoble.com/assets/index-CxSxkepz.js` | 200 | PASSED |
| `http://www.ndnoble.com/assets/index-CxSxkepz.js?audit=1` | `301 → https://www.ndnoble.com/assets/index-CxSxkepz.js?audit=1` → `301 → https://ndnoble.com/assets/index-CxSxkepz.js?audit=1` | 200 | PASSED |
| `https://www.ndnoble.com/assets/index-CxSxkepz.js` | `301 → https://ndnoble.com/assets/index-CxSxkepz.js` | 200 | PASSED |

All 14 URL tests passed. Every redirect hop was `301 Permanent Redirect`. No loop was observed. The only multi-hop chains are the approved `HTTP → HTTPS WWW → HTTPS apex` paths; this is the accepted behavior for zone-level Always Use HTTPS plus one WWW redirect rule.

#### Path, query, canonical, headers, certificate, and Worker checks

| Check | Result | Classification |
|---|---|---|
| Path preservation | `/robots.txt`, `/sitemap.xml`, and `/assets/index-CxSxkepz.js` survived both apex and WWW redirects | PASSED |
| Query preservation | `?audit=1` survived HTTP apex, HTTPS WWW, HTTP WWW, and nested asset redirects | PASSED |
| Canonical | Final apex homepage HTML exposes `https://ndnoble.com/` | PASSED |
| `X-Robots-Tag` | Absent on every tested production step | PASSED |
| `noindex` meta tag | Absent on tested HTML | PASSED |
| HSTS | `Strict-Transport-Security` absent, unchanged, and out of scope | PASSED as unchanged; NOT TESTED as enabled |
| Apex TLS | Authorized TLSv1.3, `TLS_AES_256_GCM_SHA384`, `CN=ndnoble.com`, Google Trust Services `WE1`, valid to 2027-02-26 | PASSED |
| WWW TLS | Authorized TLSv1.3, same certificate chain, valid for `www.ndnoble.com` handshake | PASSED |
| Worker custom-domain binding | Binding ID `41b16bb4547277b4de74299a2da086c923b66edb`, zone `c2657c2edebfa5e883e47caf5cb3223a`, unchanged | PASSED |
| Worker deployment | Latest deployment remains `90236ea0-0f7a-4d1e-85ed-ad6c7ce645c0`, version `741afa0b-c367-4418-ba28-a45fbda2a4b4` | PASSED |
| Worker content | Final apex HTML still contains hero copy and Organization structured data | PASSED |
| `edunova-x` and unrelated infrastructure | Not contacted or changed | NOT TESTED; untouched |

Worker evidence: `.seo-audit/cf-worker-details-after-https-www.json`.

#### Unexpected behavior

None. The two-hop `HTTP WWW` chain was explicitly approved before implementation. No FAILED URL test occurred. No unapproved fix was attempted.

#### Rollback reference

No rollback was needed. Because DNS, settings, and rule values could not be read through the API before the change, API-based rollback remains BLOCKED. The pre-change external baseline is preserved in `.seo-audit/https-www-validation-before.txt`. Rollback would require the owner to reverse the three exact dashboard changes. The known-good Worker deployment reference remains:

```text
Deployment ID: 5cf6f727-7d5e-4644-befd-69849b8a6aef
Version ID:    128f2e30-a318-44c8-b531-5826226a49a1
```

#### Final task classification

| Task | Classification |
|---|---|
| Always Use HTTPS behavior | PASSED |
| WWW DNS resolution | PASSED |
| WWW-to-apex 301 behavior | PASSED |
| Four primary URL variants | PASSED |
| Nested URL, robots.txt, sitemap.xml, query strings | PASSED |
| Redirect status codes and chains | PASSED; all hops 301 |
| Redirect-loop check | PASSED |
| TLS certificates for apex and WWW | PASSED |
| Canonical and production indexability headers | PASSED |
| Worker binding, deployment, and content | PASSED |
| Original Cloudflare DNS/setting/rule values via API | BLOCKED |
| Direct Cloudflare setting/rule verification via API | BLOCKED |
| HSTS | NOT TESTED as enabled; not applied |
| Other domains/Workers | NOT TESTED; untouched |
| Unapproved fixes | Not performed |

## 9. Recovery reference

If a critical problem is identified, the known-good previous production release is:

```text
Deployment ID: 5cf6f727-7d5e-4644-befd-69849b8a6aef
Version ID:    128f2e30-a318-44c8-b531-5826226a49a1
```

Recovery procedure: identify the failed component, stop additional modifications, report the exact issue, determine whether rollback is necessary, then redeploy the previous version from Cloudflare deployment history. No destructive rollback was performed and no rollback was needed after verification.

## 10. Blocked by permissions

- Current OAuth token could not read zone settings, rulesets, or DNS records via REST API (`403 Authentication error`).
- HTTP-to-HTTPS redirect and WWW handling were completed by the owner in the dashboard and validated externally; direct API reads remain unavailable.
- HSTS was not enabled and remains outside the approved task.
- No Cloudflare API Global Key was used or stored.
- No credential was copied into the repository.

## 11. Classification

| Area | Classification |
|---|---|
| Production deploy to `nd-noble-website` | PASSED |
| Existing `ndnoble.com` binding reuse | PASSED |
| Deployment ID / version ID capture | PASSED |
| Preview host enablement | PASSED |
| Preview deployment and hash review | PASSED |
| HTTPS / DNS / ruleset / certificate inspection and final validation | PASSED where externally observable; BLOCKED where API access was denied |
| HTTP-to-HTTPS redirect and WWW canonicalization | PASSED via owner dashboard changes and external validation |
| HSTS | NOT TESTED as enabled; unchanged and explicitly out of scope |
| Direct Cloudflare API verification of applied settings/rules | BLOCKED; current OAuth token lacks zone-level REST access |
| Zone settings / DNS / redirects applied by the agent | PASSED; no agent mutation performed, owner-applied changes validated |
| `edunova-x` | NOT TESTED; deliberately untouched |
| Destructive rollback | PASSED; verified not performed and not needed |
