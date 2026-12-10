# Quality assurance record

## Automated checks

Run these from the repository root after dependencies are installed:

- npm run lint
- npm run typecheck
- npm test
- npm run test:e2e
- npm run build

Playwright requires Chromium. Run npx playwright install chromium once before browser checks.

## Release checks

- Inspect the production build routes, the proposed service, technology page, demo, how-it-works page, legacy redirects and insight articles.
- Test the contact, careers and support APIs with valid, invalid, oversized, cross-origin, honeypot, same-key retry and changed-payload retry requests. Confirm duplicate delivery is suppressed and personal data is not written to application logs.
- With credentials in a restricted test environment, verify email destinations and Reply-To. Confirm unavailable delivery never produces a success message.
- When enabled, verify Turnstile validation and hostname checking.
- Inspect production headers, form cache policy and CSP nonce behavior.
- With real analytics IDs in a restricted production-like environment, verify no optional Google requests occur before consent. Test preference changes and confirm event payloads contain no entered form values.
- Inspect rendered metadata, canonical URLs, Open Graph, robots, sitemap and JSON-LD after setting the production origin.
- Check broken internal links, keyboard navigation, focus visibility, accessible form errors, mobile menu open/close and browser back behavior.
- Check at 360px, 390px, 768px, 1024px and 1440px. Test keyboard-only and screen-reader navigation.
- Verify reduced-motion behavior on the Work page and browser-native interaction on the demo.
- Test the production hostname, apex redirect, robots rules, sitemap host matching and Search Console after DNS is confirmed.
- Run Lighthouse and an accessibility checker on a production build. Proposed targets are performance at least 90, accessibility at least 95, best practices at least 95 and SEO at least 95. These are goals, not measured results.
- Validate Organization, WebSite and Article JSON-LD with schema tooling. Ensure no Review, LocalBusiness, JobPosting, rating or fabricated outcome schema is emitted.
- Submit the sitemap in Search Console and Bing Webmaster Tools only after the approved domain is live.

## Current implementation checks — 2026-12-11

- npm run typecheck — passed.
- npm run lint — passed.
- npm test — passed: 4 files, 13 tests, including deterministic invoice reconciliation and strict pilot-form validation.
- npm run build — passed; Next.js generated 29 routes, including the new service, technology, demo and pilot-process pages plus the existing form APIs.
- npm run test:e2e — passed: 6 tests for desktop content and security headers, mobile navigation and overflow, tablet overflow, demo exceptions and CSV download, consent preferences, and contact/careers/support form validation and fallback.
- git diff --check — passed.

The demo uses synthetic data and deterministic rules only. Email, Redis, Turnstile and external integrations were not live-tested. No production deployment or external account change was made.

Not measured in this review: Lighthouse/Core Web Vitals, screen-reader or keyboard-only audit, formal WCAG review, live SEO crawl/schema validation, provider delivery, production data handling or service unit economics.
