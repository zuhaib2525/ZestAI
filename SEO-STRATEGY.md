# SEO strategy

## Search objective

Help international B2B buyers understand ZestAI as an AI-native managed services company: ZestAI owns recurring operational work, uses AI within delivery, and returns reviewed outputs. Lead with invoice reconciliation and receivables operations; make freight auditing and security-compliance operations clear adjacent service lines. Describe tax work as support to qualified tax firms under professional direction.

The site does not promise search rankings, guaranteed savings, processing accuracy, turnaround, service capacity or a Google knowledge panel. Search volume and keyword difficulty have not been measured with authenticated tools.

The owner requested the ZestAI name and `www.zestai.in` domain. Trademark and domain clearance remain company launch responsibilities; see CONTENT-VERIFICATION.md. This strategy is not a legal opinion.

## Technical foundation

- Server-rendered Next.js App Router pages with unique titles, descriptions and one primary heading.
- Focused service routes for finance, receivables, freight invoice auditing, security-compliance operations and qualified tax-firm support.
- Former `/services` routes permanently redirect to `/solutions`.
- `NEXT_PUBLIC_SITE_URL` controls the canonical origin. The sitemap is emitted only for the canonical production host; Preview deployments remain noindex.
- `robots.txt` allows public paths and disallows `/api/`.
- Open Graph and Twitter cards use the AI-native managed-services positioning.
- Organization, WebSite, founder Person, ContactPoint, Article and BreadcrumbList structured data should match visible page content. Do not add Review, LocalBusiness, JobPosting, award or rating schema without a valid basis.
- Analytics remain consent-gated. Form events do not include submitted field values.
- The invoice workflow example uses illustrative records and fixed rules; it is not customer data or a claim of production processing.

## Search intent and page map

| Buyer intent | Example themes | Primary page | Page promise |
| --- | --- | --- | --- |
| Service category | AI-native managed services; AI operations company | `/` | Recurring work delivered end to end with accountable review. |
| Finance operations | Invoice reconciliation services; accounts receivable operations; finance process outsourcing | `/solutions/invoice-reconciliation` and `/solutions/receivables-operations` | Matched records, investigated exceptions and a reviewed operating report. |
| Freight operations | Freight invoice audit; shipping overcharge audit | `/solutions/freight-invoice-audit` | Reviewed freight bills, documented exceptions and dispute evidence. |
| Security compliance | Security questionnaire support; compliance evidence operations | `/solutions/security-compliance-operations` | Completed questionnaires from approved evidence with a qualified review path. |
| Tax-firm capacity | Tax preparation operations support; workpaper preparation support | `/solutions/tax-operations` | Administrative preparation support under a qualified tax professional's direction. |
| Company and trust | ZestAI founder; ZestAI Mumbai; Tanvi Chugh | `/about` and `/work` | Founder identity and owner-supplied selected client relationships. |
| Service evaluation | Invoice reconciliation workflow; exception review process | `/demo` and `/how-it-works` | A clearly labeled workflow example and an explanation of recurring delivery. |

## Markets and localization

The site identifies ZestAI as based in Mumbai, India and addresses international B2B buyers without claiming coverage in every country. Avoid region-specific landing pages until service availability, local terms and support arrangements are confirmed. Tax-firm support must make the professional oversight boundary clear.

## Content and conversion

1. Keep each service page specific about work received, work returned, review ownership and recurring cadence.
2. Link each service page to the contact form, which captures service area, monthly workload and operational need.
3. Use only owner-confirmed client relationships and founder facts. Add testimonials, case studies, metrics or detailed scopes only when records and any required client approvals support them.
4. Publish useful guidance on exception handling, audit evidence, questionnaire operations and cross-border service governance.
5. Measure qualified service enquiries and service-page-to-contact journeys; do not optimize only for page views.

## Measurement and setup

1. Confirm the canonical production hostname and set `NEXT_PUBLIC_SITE_URL` at build time.
2. Verify the domain in Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml` after the approved site is live.
3. Inspect canonical tags, robots output and representative metadata on production.
4. Validate the visible-content alignment of JSON-LD with schema tooling.
5. Track non-branded queries, qualified enquiries and service-page-to-contact journeys after analytics configuration is confirmed.
6. Keep analytics and advertising tags consent-gated, and verify optional requests do not fire before consent.

## Performance and limitations

Core Web Vitals targets are LCP at or below 2.5 s, INP at or below 200 ms and CLS at or below 0.1 at the 75th percentile. These are targets, not measurements. Check production with PageSpeed Insights / CrUX and mobile lab checks after deployment.

- Search volume, keyword difficulty and current rankings have not been measured.
- Production accuracy, processing history, customer count, revenue, growth, savings, margins and service capacity are not claimed.
- Search Console and production indexing require the configured live domain.
- Trademark clearance and live DNS / redirect behavior require owner review.
