# Quality assurance record

## Automated checks

Run these commands from the project root after dependencies are installed:

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

The Vitest suite covers form routing and schemas, privacy acknowledgement, strict field allow-lists, required service limitations and article route uniqueness. Playwright requires Chromium (`npx playwright install chromium`) and exercises desktop, tablet and mobile layouts against the production server.

## Release checks

- Launch the production build and inspect `/`, every static route, all twelve service routes and all three insight routes.
- Test `/api/contact`, `/api/careers` and `/api/support` with valid, invalid, oversized, cross-origin, honeypot, same-key retry and changed-payload retry requests. Confirm duplicate delivery is suppressed and no personal data is written to application logs or local storage.
- With valid provider credentials in a restricted test environment, verify each email destination and `Reply-To`. Confirm invalid or unavailable delivery never produces a success message.
- Verify that Turnstile is not loaded when disabled and rejects absent, invalid, reused or hostname-mismatched tokens when enabled.
- Check production headers: CSP nonce on Next.js scripts, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame restrictions and cache policy on form responses.
- With real IDs in a restricted production-like environment, verify no Google requests occur before an explicit choice; test accept, reject, analytics-only, advertising-only, preference withdrawal, SPA page views and confirmed form events. Inspect payloads to ensure they contain no entered form values.
- Inspect rendered title, description, canonical URL, Open Graph, robots, sitemap and JSON-LD after setting the real origin.
- Check broken internal links, breadcrumbs or equivalent context links, keyboard navigation, focus visibility, accessible form errors, menu open/close and browser back behavior.
- Check at 360px, 390px, 768px, 1024px and 1440px. Test keyboard-only and screen-reader navigation.
- Verify reduced-motion and mobile static-scene behavior, plus the WebGL fallback on a device or browser without WebGL.
- Test the canonical production hostname, apex-to-canonical redirect, `X-Robots-Tag` on preview hosts, `robots.txt`, sitemap host matching and Search Console verification after DNS and domain ownership are confirmed.
- Run Lighthouse and an accessibility checker on a production build; record results and fix issues before launch. Proposed targets: performance ≥90, accessibility ≥95, best practices ≥95 and SEO ≥95. These are targets, not measured scores.
- Validate Article and Service JSON-LD with Schema.org tooling, and ensure no Review, LocalBusiness, JobPosting, rating or fabricated outcomes are emitted.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools only after the approved domain is live.

## Results

### Production-readiness branch checks — 2026-12-08

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — passed (3 files, 9 tests).
- `npm run build` — passed; Next.js generated 35 routes, including `/api/health` and all three form API routes.
- `npm run test:e2e` — passed (5 tests: desktop content/security headers, mobile navigation/static scene, tablet overflow, consent preference reopening with no configured Google tags, and client gallery plus form rendering/validation/routing).
- `npm audit --audit-level=moderate` — the prior successful run reported 0 vulnerabilities; no dependency files changed afterward. The 2026-12-08 rerun could not reach `registry.npmjs.org`, so it did not produce a fresh online result.
- `git diff --check` — passed.

Live Resend delivery, Upstash behavior, Turnstile, Google tags with real IDs, Vercel Preview, production DNS/HTTPS, Search Console and provider inboxes remain unverified. No live form data was sent. See [PRODUCTION-READINESS.md](PRODUCTION-READINESS.md) for setup steps and the full verification boundary.

Not measured: Lighthouse/Core Web Vitals, formal WCAG review, screen-reader or keyboard-only audit, 320px/1920px behavior, WebGL-disabled hardware, production crawlability, or live structured-data validation.
