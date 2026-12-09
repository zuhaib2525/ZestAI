# Deployment guide

## Recommended shape

Connect the GitHub repository to a Vercel project. Keep `main` as the production branch and use the `codex/production-readiness` branch (or later feature branches) for Preview deployments. The site is not deployed by this repository change. Before production, review the selected Vercel function region, edge and security logs, data-processing terms and retention against the company’s actual legal and CERT-In duties.

The custom domain is managed through GoDaddy. Add only the DNS records Vercel shows for domain verification and routing; do not change nameservers or overwrite Google Workspace mail records. This project change makes no DNS edits. Any CDN or edge service may process connection metadata outside the origin region.

## Build and run

1. Select and clear the brand; obtain the verified company domain and canonical hostname.
2. Choose the hosting and logging regions, confirm the legal and data-transfer position, and configure TLS at the edge.
3. Create a verified email sending domain and separate contact, careers and support recipient mailboxes. Restrict access and set deletion periods.
4. Create a regional Upstash REST database for production rate limiting, or replace this adapter with an approved same-region service. Review how IP-derived rate-limit keys are protected and retained.
5. If using Turnstile, configure its site key and secret for the production hostname and review the cookie / privacy effects.
6. In Vercel, set `NEXT_PUBLIC_SITE_URL=https://www.zestai.in` in the Production environment. The confirmed LinkedIn company profile is part of the code's Organization identity. Production is crawlable by default; Vercel Preview deployments remain noindex. Do not put Resend, Upstash or Turnstile secret keys in Preview scope. Set `NEXT_PUBLIC_GTM_ID=GTM-5MVLM9RB` (already the code fallback) for clarity. Configure and publish the GA4 Google tag and event tags inside this GTM container; the GTM ID alone does not send analytics to a GA4 property. For Production, set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and any optional Ads conversion ID/label at build time. Put `RESEND_API_KEY`, `EMAIL_FROM`, `CONTACT_EMAIL`, `CAREERS_EMAIL`, `SUPPORT_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` and optional `TURNSTILE_SECRET_KEY` in Vercel’s encrypted Production environment. Add `GOOGLE_SITE_VERIFICATION` only after Search Console verifies the domain.
7. Build from a clean checkout:

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

8. Deploy the branch through Vercel’s Git integration for a Preview URL. Use Vercel’s generated build settings and keep production secrets out of Preview scope. For self-hosted standalone container deployment, build with:

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://your-verified-domain.example \
  --build-arg NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-public-site-key \
  -t zest-ai-site:release .
```

The domain above is an example only. Do not use it as a real production hostname. Supply secrets only through runtime secret management, never as Docker build arguments.

9. Verify that all three forms send to the intended recipient, rate-limit state is shared across instances, security headers survive the edge, and the error path does not expose provider responses.
10. Confirm robots and sitemap use the canonical hostname, validate JSON-LD, add the site to Search Console and Bing Webmaster Tools, then request indexing. The production deployment must be live before these checks reflect the new code.

For Resend, use a dedicated sending subdomain such as `send.zestai.in` and copy the exact DNS records generated in the Resend dashboard. Keep Google Workspace MX records at the root domain unchanged. Publish only one SPF record per DNS hostname; if the sending hostname already has SPF, merge provider mechanisms into that record rather than adding a second. Publish the supplied DKIM records and a reviewed DMARC policy. The correct values depend on the Resend account and existing GoDaddy zone, so this repository does not invent or apply DNS records.

## External accounts and credentials

- Domain registrar and authoritative DNS for the approved name.
- Hosting, WAF and log service with reviewed location and retention.
- Resend or an equivalent transactional email provider and verified sender domain.
- Upstash Redis REST or an approved production rate-limiting replacement.
- Optional Cloudflare Turnstile account and production keys.
- Google Search Console and Bing Webmaster Tools. GTM loads on the canonical production host with storage denied by default; GA4 measurement and optional Ads tags follow visitor consent. Confirm the configured IDs and use Tag Assistant to validate before launch.
- Private object storage, malware scanning and a deletion/access-control design before adding resume upload.

## Operations

- Establish monitored security and privacy contacts, an incident point of contact and an on-call owner.
- Set log retention and location only after legal review; ensure logs do not capture form bodies or credentials.
- Rotate email, Redis and Turnstile secrets on a documented schedule and after staff access changes.
- Keep a rollback image and database-free deployment recovery instructions.
- Re-run [QA.md](QA.md) after each material release.
