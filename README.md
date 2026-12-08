# Zest AI website

A server-rendered Next.js site for the provisional Zest AI brand. The build includes service and insight routes, a lazy-loaded React Three Fiber hero scene, a dimensional client-logo constellation, security-focused form routes, SEO metadata and draft legal pages.

> **Before public launch:** “Zest AI” is already used by an established US AI lending company and is registered as a US mark. Treat the identity as a design placeholder until a qualified trademark search clears a replacement or confirms a lawful path. See [CONTENT-VERIFICATION.md](CONTENT-VERIFICATION.md).

## Run locally

Use Node.js 22 and npm 10 or later.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Contact, careers and support forms remain visible and validate locally; when email delivery is not configured, a valid submission is not accepted and the form provides the appropriate inbox as a fallback. Local development does not require a live email account to render the site.

## Commands

```bash
npm run dev        # development server
npm run lint       # ESLint
npm run typecheck  # TypeScript strict check
npm test           # Vitest suite
npm run test:e2e   # Playwright desktop, tablet and mobile checks
npm run build      # production build
npm start          # serve the standalone production build
```

Install the Playwright Chromium browser once before running `npm run test:e2e`:

```bash
npx playwright install chromium
```

## Routes

- `/` — homepage and scroll-driven intelligent-systems scene
- `/about` — vision, mission and engineering principles
- `/services` and `/services/[slug]` — twelve service pages
- `/industries` — adaptable industry contexts
- `/work` — selected organizations served; detailed case studies remain unpublished pending verification
- `/careers` — career information and a general-application form
- `/support` — support request form and direct support inbox
- `/careers/privacy` — recruitment privacy draft
- `/contact` — enterprise enquiry form and direct email address
- `/insights` and `/insights/[slug]` — editorial articles
- `/privacy`, `/terms`, `/cookies`, `/data-processing`, `/security`, `/accessibility` — configurable policy drafts
- `/robots.txt`, `/sitemap.xml` — generated when the canonical site URL is configured

## Architecture

- Next.js App Router, TypeScript strict mode and React Server Components by default.
- Reusable layouts/components live in `src/components`; typed service, article and policy content live in `src/lib`.
- Articles are maintained as structured TypeScript data in `src/lib/articles.ts`. This deliberately avoids a public CMS account until the company chooses one.
- Three.js / React Three Fiber is dynamically imported for desktop users. Mobile and reduced-motion users receive a lightweight static scene; the story content remains in HTML.
- Forms use Zod server validation and server-side Resend email delivery. No form data database or file upload endpoint is present.
- In-memory form rate limiting is development-only. Production requests fail closed unless Upstash REST rate limiting is configured.
- No analytics, advertising tags, tracking pixels or marketing list integration are installed.

## Environment configuration

Copy `.env.example` to `.env.local` and replace placeholders only with verified company details. Never commit `.env.local`.

Contact submissions route to `contact@zestai.in`, career applications to `careers@zestai.in`, and support requests to `support@zestai.in` by default. These recipients can be overridden with `CONTACT_EMAIL`, `CAREERS_EMAIL` and `SUPPORT_EMAIL`. Actual form delivery still requires `RESEND_API_KEY`, a verified `EMAIL_FROM`, a canonical `NEXT_PUBLIC_SITE_URL`, and Upstash Redis REST credentials in production. The Turnstile site key and secret must be set together if enabled. Security and privacy contact placeholders in `.env.example` are not used by a mail route in this build.

`NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are public build-time values for Next.js. All other credentials are server-only runtime secrets. A verified canonical domain, sender identity, legal entity or company location is not assumed.

## Launch and quality status

Read [DEPLOYMENT.md](DEPLOYMENT.md), [SECURITY.md](SECURITY.md), [PRIVACY-COMPLIANCE.md](PRIVACY-COMPLIANCE.md), [SEO-STRATEGY.md](SEO-STRATEGY.md), [CONTENT-VERIFICATION.md](CONTENT-VERIFICATION.md) and [QA.md](QA.md) before release. These explain the unresolved identity, account, privacy and compliance dependencies. No external account or service has been connected by this project.
