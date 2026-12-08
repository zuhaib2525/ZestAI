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
- Test `/api/contact`, `/api/careers` and `/api/support` with valid, invalid, oversized, cross-origin, honeypot and repeated requests. Confirm no personal data is written to application logs or local storage.
- With valid provider credentials in a restricted test environment, verify each email destination and `Reply-To`. Confirm invalid or unavailable delivery never produces a success message.
- Verify that Turnstile is not loaded when disabled and rejects absent, invalid, reused or hostname-mismatched tokens when enabled.
- Check production headers: CSP nonce on Next.js scripts, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame restrictions and cache policy on form responses.
- Inspect rendered title, description, canonical URL, Open Graph, robots, sitemap and JSON-LD after setting the real origin.
- Check broken internal links, breadcrumbs or equivalent context links, keyboard navigation, focus visibility, accessible form errors, menu open/close and browser back behavior.
- Check at 360px, 390px, 768px, 1024px and 1440px. Test keyboard-only and screen-reader navigation.
- Verify reduced-motion and mobile static-scene behavior, plus the WebGL fallback on a device or browser without WebGL.
- Run Lighthouse and an accessibility checker on a production build; record results and fix issues before launch. Proposed targets: performance ≥90, accessibility ≥95, best practices ≥95 and SEO ≥95. These are targets, not measured scores.
- Validate Article and Service JSON-LD with Schema.org tooling, and ensure no Review, LocalBusiness, JobPosting, rating or fabricated outcomes are emitted.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools only after the approved domain is live.

## Results

Run date: 2026-12-07. Environment: Node.js and npm in the project workspace; Playwright Chromium. Browser viewports exercised: 1440×900, 768×1024 and 390×844.

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — passed (3 files, 9 tests).
- `npm run test:e2e` — passed (4 tests: desktop homepage/security headers, mobile static scene/menu, tablet overflow, and the 3D client-logo gallery plus required-field, email-format and delivery-fallback checks for contact, careers and support).
- Production build — passed; Next.js generated 35 route entries, including `/support` and `/api/support`, using standalone output. The previous route smoke check covered 30 public routes with unique titles; policy pages returned `noindex`, `/robots.txt` blocked indexing, and the sitemap remained empty until a canonical domain was set.
- Form routing — unit tests confirm the default enquiry, careers and support recipients. Browser checks confirm all three forms render, required/email fields validate, and each unconfigured preview form reports that nothing was sent with the correct email fallback. Actual email delivery, rate-limit behavior with live credentials and Turnstile verification remain untested because no provider credentials are configured.
- CSP nonce, frame restriction, HSTS and content-type protections were present in the production response.

Not measured: Lighthouse scores, formal accessibility audit, screen-reader review, keyboard-only review, live WebGL fallback on a device without WebGL, or live search/schema submission. Complete those release checks after choosing the brand, domain and deployment environment.
