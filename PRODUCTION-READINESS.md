# Zest AI production readiness report

**Prepared:** 2026-12-08
**Code branch:** `codex/production-readiness`
**Scope:** repository review and local verification. Production DNS, provider accounts, live inboxes and production deployment were not changed.

## Executive status

The website is prepared for a Vercel Preview build. The contact, careers and support submission paths now have server validation, spam controls, idempotency, email delivery code and confirmation behavior. Production delivery is not active until Resend, Upstash and Vercel variables are configured. No credentials were present, so no real email was sent. The production domain could not be fetched during this review; DNS, TLS, redirects and live deployment remain unverified.

## Issues found and severity

| Severity | Finding | Change and current status |
| --- | --- | --- |
| High | Public form endpoints lacked a configured, production-ready delivery and shared abuse-control path. | Added provider-backed email, fail-closed production readiness, distributed rate limits, idempotency and safe responses. Awaiting account credentials and live verification. |
| High | Careers and support could not be treated as genuine accepted submissions without delivery configuration. | Both routes now share the validated email workflow and return a reference only after internal delivery. Live delivery is still unconfigured. |
| High | No private resume storage, malware scanning, durable submission database or support dashboard exists. | No unsafe upload or false dashboard was added. Those features remain unimplemented and must be designed before collecting resumes or promising persistence. |
| Medium | Preview hosts and unconfigured production builds could be indexed or emit incomplete canonical metadata. | Production is now indexable by default, Vercel Preview remains noindex, and robots/sitemap/canonical host behavior is explicit. Confirm the configured Production URL and deployed output in Search Console. |
| Medium | Analytics, Ads conversion and cookie choice needed a controlled, privacy-aware implementation. | Added GA4 stream `G-64FYQTV1ZG`, GTM container `GTM-5MVLM9RB`, Consent Mode v2 signals and non-PII event tracking. Production data receipt still needs verification. |
| Medium | No reference identifier or protection against duplicate/replayed submissions. | Added short-lived idempotency state and provider idempotency keys. Production Redis configuration is required. |
| Low | Operational monitoring was limited. | Added a minimal liveness endpoint at `/api/health`. No alerting or error-monitoring service is configured. |

The production domain (`https://zestai.in`, `https://www.zestai.in`) could not be retrieved by the available read-only web check. This report does not assert live availability, DNS correctness or certificate status.

## Architecture and changed files

The project remains a Next.js App Router site. Public form API routes use Zod schemas and a shared server handler. Resend handles internal notification plus best-effort acknowledgement; Upstash Redis handles shared rate limiting and 24-hour idempotency records. Redis records store a keyed payload digest, reference, timestamp and delivery state, not the submitted form body. A small in-memory fallback is development-only. No SQL database, file storage or admin endpoint is present.

Files added: `PRODUCTION-READINESS.md`, `app/api/health/route.ts`, `src/components/consent-manager.tsx`, `src/components/cookie-settings-button.tsx`, `src/components/tracked-button-link.tsx`, `src/components/tracked-email-link.tsx`, `src/lib/analytics.ts`.

Files modified: `.env.example`, `DEPLOYMENT.md`, `PRIVACY-COMPLIANCE.md`, `QA.md`, `README.md`, `SECURITY.md`, `SEO-STRATEGY.md`, `app/careers/page.tsx`, `app/contact/page.tsx`, `app/cookies/page.tsx`, `app/globals.css`, `app/insights/[slug]/page.tsx`, `app/layout.tsx`, `app/page.tsx`, `app/robots.ts`, `app/services/[slug]/page.tsx`, `app/sitemap.ts`, `app/support/page.tsx`, `e2e/site.spec.ts`, `proxy.ts`, `src/components/careers-form.tsx`, `src/components/contact-form.tsx`, `src/components/site-footer.tsx`, `src/components/support-form.tsx`, `src/components/ui.tsx`, `src/lib/form-config.ts`, `src/lib/form-gateway.ts`, `src/lib/policies.ts`, and `src/lib/site.ts`.

## Feature status

| Feature | Status |
| --- | --- |
| Contact form | Implemented and locally verified for validation, routing and unconfigured-delivery fallback. Live delivery awaits Resend, verified sender and Redis credentials. |
| Careers form | Implemented as an email-based application with name, email, role, experience, LinkedIn and portfolio fields. Live delivery awaits credentials. Resume upload and private applicant file management are not implemented. |
| Support form | Implemented as an email-based request with category, subject and details. It gets a reference after delivery; no ticket dashboard or case-management system exists. Live delivery awaits credentials. |
| Server-side validation | Implemented with strict schemas, field allow-lists, size limits, same-origin checks and escaped email HTML. |
| Email routing | Code defaults to `contact@zestai.in`, `hr@zestai.in` and `support@zestai.in` per the owner's instruction. The addresses must exist as Workspace mailboxes, groups or aliases with appropriate access. Their existence and receipt must be confirmed in the mail provider. |
| Transactional email | Implemented but awaiting Resend account, verified sender domain and Vercel production secrets. Internal notification is authoritative; submitter acknowledgement is best-effort. |
| Rate limiting and duplicate prevention | Implemented but awaiting Upstash production credentials. Contact/support: 5 per 15 minutes per trusted IP and normalized email; careers: 3 per hour per trusted IP and normalized email. Limits are per identity, not a single global cap. |
| Turnstile | Optional integration is implemented but awaits a site key and secret. It does not require changing GoDaddy nameservers. |
| Database, candidate dashboard and durable retry queue | Not implemented. Accepted submissions depend on successful email delivery; no durable copy of submitted details is retained by this app. |
| Resume upload/scanning | Not implemented. Do not advertise or accept resumes until private storage, file validation, malware quarantine, access controls and retention are designed. |
| Monitoring | `/api/health` is implemented as a liveness check. Vercel logs remain the only suggested runtime inspection path; no alerting, Sentry or delivery dashboard is configured. |

## Environment variables and deployment scopes

Set public identifiers only where required. Keep provider secrets in Vercel's encrypted environment settings; never add them to Git or expose them in `NEXT_PUBLIC_*` variables.

| Variable | Scope | Use |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production build | `https://www.zestai.in` after confirming the canonical host. |
| `GOOGLE_SITE_VERIFICATION` | Production, after verification | Search Console HTML-token verification value. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Production build, optional | Real GA4 `G-...` Measurement ID. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Production build, optional | Real Google Ads `AW-...` ID. |
| `NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL` | Production build, optional | Contact-conversion label from the actual Ads action. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Production build, optional | Public site key for the approved host. Set together with its secret. |
| `RESEND_API_KEY` | Production secret | Restricted transactional-mail API key. |
| `EMAIL_FROM` | Production | Verified sender, for example `Zest AI <website@send.zestai.in>` after that domain is verified. |
| `CONTACT_EMAIL` | Production | `contact@zestai.in`. |
| `CAREERS_EMAIL` | Production | `hr@zestai.in`. |
| `SUPPORT_EMAIL` | Production | `support@zestai.in`. |
| `UPSTASH_REDIS_REST_URL` | Production secret/config | Production Redis REST endpoint. |
| `UPSTASH_REDIS_REST_TOKEN` | Production secret | Redis REST token; also keys HMAC identifiers and payload digests. |
| `TURNSTILE_SECRET_KEY` | Production secret, optional | Server-side Turnstile secret paired with the site key. |

No GA4, Ads, GTM, database, storage or error-monitoring IDs are fabricated. `SECURITY_CONTACT_EMAIL` and `PRIVACY_CONTACT_EMAIL` in `.env.example` are placeholders only and are not runtime form routes.

## Email, Workspace and DNS setup

1. In Google Workspace Admin, create or confirm the three recipient mailboxes/groups/aliases above. Restrict careers and support access to staff who need it, and decide mailbox retention. No Workspace configuration was changed.
2. In Resend, add a dedicated sending domain such as `send.zestai.in`, open its domain's DNS instructions and copy the exact generated verification, DKIM and SPF records. Generate a narrowly scoped API key. Configure `EMAIL_FROM` on that verified sending domain.
3. In GoDaddy DNS, add only the records supplied by Vercel, Resend and Search Console. The exact record names/values depend on the accounts and current zone and cannot safely be inferred here. Leave Google Workspace root MX records unchanged. Use only one SPF TXT record per hostname; merge provider mechanisms into an existing SPF record for the same hostname instead of creating a duplicate. Publish the account-generated DKIM values and a reviewed DMARC policy for the sending domain.
4. Verify the sender in Resend and run controlled test messages to each owner-approved recipient. Do not enable public production submissions until all three inbox routes work.

## Security findings and remaining risks

- Form endpoints reject cross-origin, malformed, oversized and schema-invalid requests; apply honeypot handling, optional server-verified Turnstile, email header cleanup, HTML escaping, `Cache-Control: no-store`, and generic provider-independent errors.
- The browser does not choose recipients. Production IP identification uses Vercel ingress metadata when running on Vercel; other production ingress must set a trusted `x-real-ip`. Arbitrary client `X-Forwarded-For` lists are not trusted.
- Production form submissions fail closed if email delivery or Redis is missing. Do not interpret local success/fallback states as live delivery.
- Headers include a nonce-based CSP, frame restrictions, HSTS without preload, content-type protection, referrer policy and a restricted permissions policy. Vercel's forwarded client-IP headers are documented at [Vercel Request Headers](https://vercel.com/docs/headers/request-headers).
- The code does not persist form contents. The application has no database restore, email retry queue, private resume storage, malware scan, human support dashboard or delivery-status dashboard. If Resend is unavailable before it accepts a message, the user sees failure and can retry; if the notification is accepted but acknowledgement fails, internal delivery remains accepted.
- Legal jurisdiction, processing region, retention, processor terms and privacy wording require owner/legal review. No blanket compliance claim is made. Rate limiting is not a substitute for WAF controls or human monitoring.
- No destructive or high-volume testing was performed against production. No real secrets or personal data were logged by these changes.

## SEO and structured data

The preferred canonical is `https://www.zestai.in`. Production routes emit canonical/Open Graph metadata, `robots.txt` and a host-matched sitemap; the apex host redirects to `www`. Preview and noncanonical hosts are marked `noindex`. Public policy routes are crawlable. JSON-LD includes Organization and WebSite data, the owner-supplied legal entity name, founder, CIN and registered office address, Mumbai/India service areas, Service and BreadcrumbList for service pages, and Article and BreadcrumbList for insight pages. The About page and site footer show the owner-supplied founder, legal entity and registered and corporate office details; verify these against current company records before relying on them for legal notices. No LocalBusiness, JobPosting, Review, rating, fabricated award or outcome is added.

Production indexing is on by default in code. Confirm the Production deployment uses `NEXT_PUBLIC_SITE_URL=https://www.zestai.in`, add `zestai.in` as a Domain property in Search Console, verify using Google's exact TXT token in GoDaddy, inspect key production URLs, submit `https://www.zestai.in/sitemap.xml`, and monitor coverage and Core Web Vitals. Add the same site to Bing Webmaster Tools. Indexing and ranking timing are not guaranteed.

## Analytics, GTM and Ads

The site loads GTM container `GTM-5MVLM9RB` with Consent Mode v2 storage denied by default on the canonical production host, then sends the visitor's saved choice. Depending on tags configured in the container, Google may receive limited cookieless signals before consent. The direct GA4 tag for stream `G-64FYQTV1ZG` and non-essential measurement events are configured only after Analytics consent. Do not add a second GA4 Google tag inside GTM or events may be counted twice. Consent choices are stored in a first-party `zest_consent` cookie for up to six months; users can reopen settings from the footer. Signals implemented: `analytics_storage`, `ad_storage`, `ad_user_data`, and `ad_personalization`.

Events implemented:

- `zest_page_view` (path only, no query string), `service_page_view`, `contact_cta_click`, `service_cta_click`, `email_click`.
- `contact_form_start`, `contact_form_error`, `contact_form_success`, `generate_lead`.
- `career_application_start`, `career_application_error`, `career_application_success`.
- `support_request_start`, `support_request_error`, `support_request_success`.
- A native Google Ads conversion fires only after confirmed contact delivery and only with advertising consent, a real Ads ID and a conversion label. Careers/support are not Ads lead conversions.

Event parameters are limited to event categories, service type, CTA location and error category. Form contents, names, email addresses, messages and submission references are not included. Events do not fire on failed submissions. Google Analytics' built-in collection may report session, source, device, browser, geography and landing-page information according to its settings and consent; those account-side reports were not verified.

**GTM:** The site integration is configured for `GTM-5MVLM9RB` for future container-managed tags. The current GA4 tag is installed directly with stream `G-64FYQTV1ZG`; do not create another GA4 tag in GTM unless the direct tag is removed first. For Ads, configure its conversion tag and Conversion Linker with consent settings. Preview and validate using Tag Assistant before publishing. Event parameters exclude form contents and personal contact details.

**Account setup:** In GA4 open Admin → Data streams → choose the Web stream → copy its Measurement ID. In Google Ads open Goals → Conversions → Summary → create a Website conversion action and copy its conversion ID and label. Link Ads with GA4 under GA4 Admin → Product links → Google Ads links if using imported GA4 events. Select either the native Ads conversion or imported `generate_lead` as the sole primary lead conversion to prevent double counting. No Ads campaign was created or funded.

## Test, performance and accessibility results

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — passed (3 files, 9 tests).
- `npm run build` — passed; 35 routes generated, including `/api/health` and all three form API routes.
- `npm run test:e2e` — passed (5 tests: desktop headers/content, mobile navigation/static scene, tablet overflow, consent preferences with no configured Google tags, and gallery/form rendering, validation and fallback routing).
- `npm audit --audit-level=moderate` — the earlier successful run reported 0 vulnerabilities; the dependency tree did not change afterward. A fresh run on 2026-12-08 could not reach `registry.npmjs.org` because DNS/network access was unavailable, so this is not a new online audit result.
- `git diff --check` — passed.

These checks did not send real mail or measure live Redis, Turnstile, GA4, Ads, Search Console, DNS, production TLS, or Vercel deployment. Lighthouse/Core Web Vitals scores, screen-reader and keyboard-only audits, formal WCAG 2.2 AA review, 320px/1920px layouts, WebGL-disabled hardware behavior, and a full broken-link/JSON-LD validator run remain unverified. No performance score is claimed.

## Estimated monthly service cost

Current public pricing checked 2026-12-08; USD before tax, domain renewal, Workspace, overages and any Ads budget:

| Service | Need and status | Entry cost / limits |
| --- | --- | --- |
| Vercel | Required hosting; existing Vercel project/account access was unavailable. | Hobby lists $0/month; Pro lists $20/month with $20 included usage credit. Confirm account plan suitability for the commercial site and required collaboration/usage controls before selecting. [Official pricing](https://vercel.com/pricing). |
| Resend | Required for current form email workflow; not configured. | Free lists 3,000 messages/month and 100/day. Each accepted request sends one internal message plus one best-effort acknowledgement, so a theoretical ceiling is about 1,500 requests/month and 50/day before other usage. Pro lists $20/month and 50,000 messages/month. [Official pricing](https://resend.com/pricing). |
| Upstash Redis | Required for production rate limiting and idempotency; not configured. | Free tier lists 250 MB, 10 GB bandwidth and 500,000 commands/month; pay-as-you-go lists $0.20 per 100,000 commands, plus storage/egress at applicable rates. Actual command count depends on traffic and retries. [Official pricing](https://upstash.com/pricing/redis). |
| Cloudflare Turnstile | Optional extra bot check; integration awaits keys. | Cloudflare currently describes Turnstile as free. [Official product page](https://www.cloudflare.com/products/turnstile/). |
| GA4 and direct Google tag | Optional measurement; no account IDs configured. | No separate analytics subscription is included in this estimate; Google Ads campaign spend is separate and was not authorized. |
| Database, private file storage, error monitoring | Not implemented/configured. | $0 in this architecture until a separately reviewed need and provider are selected. |

Estimated starting platform spend is $0/month on eligible free tiers or about $20/month using Vercel Pro with Resend and Upstash free tiers, before usage, tax, domain renewal and existing Workspace. Pricing and eligibility can change; verify at purchase time. No paid service was purchased.

## Manual launch checklist

1. **Confirm inboxes:** verify `contact@zestai.in`, `hr@zestai.in` and `support@zestai.in` exist and have correct owners/retention.
2. **Create email delivery:** Resend → Domains → Add Domain (`send.zestai.in`) → copy its generated DNS records to GoDaddy; verify the domain; create an API key; set `EMAIL_FROM` and `RESEND_API_KEY` in Vercel Production.
3. **Create Redis:** Upstash Console → Create Database → choose a region aligned with the Vercel function region → REST API → copy URL/token into Vercel Production.
4. **Set Vercel variables:** Project → Settings → Environment Variables. Add the production values from the table above in Production scope. Preview deployments are marked noindex in code; do not expose secrets in Preview. Add Turnstile keys as a pair if enabled.
5. **Set DNS/domain:** Vercel Project → Settings → Domains, add `www.zestai.in` and `zestai.in`, apply only the exact Vercel DNS instructions in GoDaddy, and preserve Workspace MX. Verify both hosts and apex-to-www redirect before indexing.
6. **Verify indexing:** after the SEO branch is deployed to Production, verify canonical tags, `robots.txt`, sitemap, Organization/Service/Article schema and noindex on Preview.
7. **Add measurement IDs:** GA4 Admin → Data streams for the Measurement ID; Google Ads Goals → Conversions for the contact-conversion ID/label. Keep tags disabled until consent copy, privacy notice and account configuration are approved. Configure only one primary Ads lead conversion path.
8. **Verify:** submit controlled test forms to the real destination inboxes, test retry/rate limits and Turnstile, inspect Vercel logs for redaction, and run Search Console/Tag Assistant. Do not use production analytics with automated tests.
9. **Review legal and operations:** confirm privacy notice, processor terms, data region, mailbox retention, staff access, incident owner, and whether a durable encrypted lead store or private resume workflow is required before expanding collection.

## Deployment and rollback

The intended release path is GitHub → Vercel Preview for `codex/production-readiness`; `main` remains the production branch. Review the Preview URL and configure only Preview-safe, non-secret settings. Production promotion requires owner review of the report and successful account setup. No production deploy, DNS edit or account change was made here.

For a Preview, push a revert commit to the branch or close the Preview. For a future Vercel production release, use Vercel Project → Deployments → select the last known-good production deployment → Promote to Production, then revert the release commit in GitHub and redeploy. Keep the current production deployment available until a later release is verified.

## Remaining limitations

- Email delivery, real recipient inboxes, Redis, Turnstile, Vercel Preview, production custom-domain DNS/HTTPS, Google integrations and Search Console await external credentials/configuration.
- No database-backed submission recovery, resumes, malware scanning, admin dashboard, persistent ticket system or alerting integration exists.
- Production indexing is enabled by default in the SEO implementation; Search Console verification and inspection are still manual.
- The final accessibility, legal, production security, SEO validation and performance measurements listed above still need an account-enabled production-like run.

## Review update — 2026-12-09

- The homepage includes an interactive workflow journey and founder spotlight for Pooja Sriram. The About page describes her role, ZestAI’s focus and its relationship to Zest Technologies Private Limited, using company information supplied by the owner. It does not add unprovided career history, credentials, metrics, awards, testimonials or project outcomes.
- Public policy pages now use readable, implementation-specific language and the supplied contact addresses. Internal compliance and launch records retain the unresolved production requirements; the public pages no longer display bracketed fields or a “launch draft” banner.
- A failed form submission no longer exposes preview configuration wording. It gives a clear email fallback to the relevant supplied inbox and does not report success unless the server confirms delivery.
- This checkout has no `.vercel` project link, no Vercel CLI, and no values for GA4, Ads, Search Console verification, Resend, sender identity or Upstash. Chrome account automation tools are not connected in this chat. The GitHub remote is available, but these account checks and live configuration could not be completed.
- Consequently, no live GA4/Ads collection, Search Console verification, email delivery or production rate limiting is claimed. The code remains ready for real account values; production indexing is enabled in the SEO implementation but the live deployment could not be verified from this workspace.
- Local verification on this review: `npm run typecheck`, `npm run lint`, `npm test` (9 tests), `npm run build` (35 routes) and `npm run test:e2e` (5 browser tests) all passed. The initial browser run reused a stale local preview; after stopping it and updating old copy assertions, all five tests passed against the fresh build.
