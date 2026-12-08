# Deployment guide

## Recommended shape

Run the Next.js standalone container in a managed container service behind a TLS load balancer and web application firewall. For an India-operated business, first evaluate an India-region deployment and log pipeline against the entity’s CERT-In duties and each provider’s actual processing locations. One possible AWS design is ECS Fargate in an approved region, an Application Load Balancer, AWS WAF, CloudWatch Logs with a documented India-region destination and retention, and private networking for service credentials. This is a design recommendation; no AWS account or region has been selected or configured.

Do not select a global hosting or observability product until its request, security and audit log locations, retention, subprocessors, and transfer terms are known. Any CDN or edge service may process connection metadata outside the origin region.

## Build and run

1. Select and clear the brand; obtain the verified company domain and canonical hostname.
2. Choose the hosting and logging regions, confirm the legal and data-transfer position, and configure TLS at the edge.
3. Create a verified email sending domain and separate contact, careers and support recipient mailboxes. Restrict access and set deletion periods.
4. Create a regional Upstash REST database for production rate limiting, or replace this adapter with an approved same-region service. Review how IP-derived rate-limit keys are protected and retained.
5. If using Turnstile, configure its site key and secret for the production hostname and review the cookie / privacy effects.
6. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` at build time. Set `RESEND_API_KEY`, `EMAIL_FROM`, `CONTACT_EMAIL`, `CAREERS_EMAIL`, `SUPPORT_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` and optional `TURNSTILE_SECRET_KEY` in the platform’s encrypted runtime secret store.
7. Build from a clean checkout:

```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

8. Build and deploy the container:

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://your-verified-domain.example \
  --build-arg NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-public-site-key \
  -t zest-ai-site:release .
```

The domain above is an example only. Do not use it as a real production hostname. Supply secrets only through runtime secret management, never as Docker build arguments.

9. Verify that all three forms send to the intended recipient, rate-limit state is shared across instances, security headers survive the edge, and the error path does not expose provider responses.
10. Confirm robots and sitemap use the canonical hostname, validate JSON-LD, add the site to Search Console and Bing Webmaster Tools, then request indexing.

## External accounts and credentials

- Domain registrar and authoritative DNS for the approved name.
- Hosting, WAF and log service with reviewed location and retention.
- Resend or an equivalent transactional email provider and verified sender domain.
- Upstash Redis REST or an approved production rate-limiting replacement.
- Optional Cloudflare Turnstile account and production keys.
- Google Search Console and Bing Webmaster Tools. Google Analytics is not installed; if added, configure consent requirements before loading it.
- Private object storage, malware scanning and a deletion/access-control design before adding resume upload.

## Operations

- Establish monitored security and privacy contacts, an incident point of contact and an on-call owner.
- Set log retention and location only after legal review; ensure logs do not capture form bodies or credentials.
- Rotate email, Redis and Turnstile secrets on a documented schedule and after staff access changes.
- Keep a rollback image and database-free deployment recovery instructions.
- Re-run [QA.md](QA.md) after each material release.
