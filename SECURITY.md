# Security

## Scope and status

This document describes the website source as built. It is not a security certification or a claim that the production deployment is secure. The final host, edge controls, secrets, log location, operational owners and legal duties have not been configured.

## Implemented controls

- Server Components by default; the 3D scene is the primary dynamic client bundle.
- `proxy.ts` creates a per-request nonce and a Content Security Policy without `unsafe-inline` or `unsafe-eval` in `script-src`. Inline style attributes are allowed because motion libraries and Three.js use runtime styles; `script-src` remains nonce-based with `strict-dynamic`.
- Production HSTS (`max-age=31536000`, without subdomain preload), frame-denial, no-sniff, strict referrer policy, restrictive browser permissions, same-origin resource policy and opener policy.
- All three form endpoints (`/api/contact`, `/api/careers` and `/api/support`) require JSON and same-origin `Origin`, reject cross-site Fetch Metadata, stream-limit request bodies to 12 KB and apply strict Zod allow-lists and field-length limits.
- Form inputs are escaped before HTML email rendering. Provider failures return a generic response; form values and provider response bodies are not logged.
- Production rate limiting fails closed without Upstash REST configuration. Initial limits are contact 5 per 15 minutes, careers 3 per hour and support 5 per 15 minutes, each applied to both trusted IP and normalized email identifiers. Vercel deployments use Vercel-overwritten request metadata; other production hosts must set `x-real-ip` at a trusted ingress. Stored rate-limit and idempotency identifiers are HMAC keyed, not raw IPs or emails. `Retry-After` is returned when limits are reached.
- Browser retries reuse an idempotency key. A 24-hour Redis record stores only a payload digest, reference, timestamp and delivery state; Resend receives its own idempotency key for each internal and acknowledgement message. Changed payloads with an old key are rejected.
- Optional Cloudflare Turnstile is server-verified and checks the configured hostname. Both keys must be configured together.
- Resend keys and recipient settings are server-only. The app has no local form-data database, authentication, user sessions, upload endpoint or client-side secret.
- Hidden honeypots and no-store API responses. Forms remain available and validated when mail settings are missing, but they do not accept a submission and instead show the matching inbox as a fallback.

## Production checks still required

- Use a verified provider domain, restricted provider keys, encrypted secret storage and a documented rotation owner.
- Configure WAF/edge rate limits, origin isolation, TLS and DDoS controls. Verify proxy-supplied IP headers at the actual ingress.
- Check provider data-processing terms, subprocessors, region, retention and mailbox access before enabling forms. The current flow is email-based and does not persist submission contents.
- Select log storage and retention with legal review. Avoid logging request bodies, email addresses, messages, credentials or Turnstile tokens.
- Add malware scanning, private object storage, role-based access and automated deletion before implementing resume uploads.
- Add security monitoring, an incident response plan, a named CERT-In point of contact where applicable and a monitored vulnerability-reporting channel.
- Audit dependency vulnerabilities and review generated SBOM before release. Review upgrades and Next.js security advisories on a regular schedule.
- Pen-test the production origin and APIs; test abuse limits across multiple instances and the deployment edge.

## Reporting

Configure `SECURITY_CONTACT_EMAIL` with an actually monitored address and publish a coordinated-disclosure policy before launch. Do not send vulnerability reports through the general enquiry form. Until the route is verified, use the company’s approved official contact channel and avoid including real customer data.

## Security response

For each report, record receipt, severity, affected version, reproduction, containment, remediation, communication owner and closure. Do not include personal information or exploit payloads in general application logs. Reassess India’s current CERT-In incident reporting duties and any other jurisdictional notice duties at launch.
