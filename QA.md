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

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; Next.js generated 34 routes, including all service pages and the three form APIs.
- `git diff --check` — passed.
- Unit and browser test suites were not run during this content and form update.

The invoice workflow example uses illustrative records and fixed rules. Email-provider delivery, Upstash, Turnstile and external integrations were not live-checked. Automatic form delivery still requires the production environment variables listed in DEPLOYMENT.md. No production deployment or external account change was made.

Not measured in this review: Lighthouse/Core Web Vitals, screen-reader or keyboard-only audit, formal accessibility review, live SEO crawl/schema inspection, provider delivery, production data handling or service unit economics.
