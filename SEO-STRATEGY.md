# SEO strategy

## Search objective

Help international B2B buyers understand ZestAI as a focused company building AI-native financial operations for global supply chains. Lead with the flagship pilot: Freight Invoice Auditing and Cost Recovery. Connect it to Accounts Payable Exception Management and Supplier and Payment Reconciliation. Position delivery as a recurring managed service while clearly marking each service as a pilot offering and shared software architecture as in development.

The site does not promise search rankings, guaranteed savings, processing accuracy, turnaround, service capacity or a Google knowledge panel. Search volume and keyword difficulty have not been measured with authenticated tools.

The owner requested the ZestAI name and `www.zestai.in` domain. Trademark and domain clearance remain company launch responsibilities; see CONTENT-VERIFICATION.md. This strategy is not a legal opinion.

## Technical foundation

- Server-rendered Next.js App Router pages with unique titles, descriptions and one primary heading.
- Three canonical service routes: freight invoice auditing and cost recovery, accounts payable exception management, and supplier and payment reconciliation. Former service URLs redirect to the focused catalogue.
- Former `/services` routes permanently redirect to `/solutions`.
- `NEXT_PUBLIC_SITE_URL` controls the canonical origin. The sitemap is emitted only for the canonical production host; Preview deployments remain noindex.
- `robots.txt` allows public paths, explicitly allows OAI-SearchBot and Google-Extended, and disallows `/api/` for each.
- The canonical production sitemap is published in `robots.txt`; after a production content change, `npm run seo:submit` can notify participating search engines of the sitemap URLs through IndexNow.
- Open Graph and Twitter cards use the AI-native financial operations positioning.
- Organization, WebSite, Service, founder Person, ContactPoint, Article and BreadcrumbList structured data should match visible page content. Do not add Review, LocalBusiness, JobPosting, award or rating schema without a valid basis.
- Analytics remain consent-gated. Form events do not include submitted field values.
- The invoice workflow example uses illustrative records and fixed rules; it is not customer data or a claim of production processing.

## Search intent and page map

| Buyer intent | Example themes | Primary page | Page promise |
| --- | --- | --- | --- |
| Company positioning | AI-native financial operations for global supply chains | `/` | Recurring financial and logistics work delivered through scoped pilots with inspectable outputs. |
| Flagship service | Freight invoice auditing; freight cost recovery; freight rate validation | `/solutions/freight-invoice-audit` | Validated bills, evidence-backed discrepancies, authorized dispute tracking and credit status. No guaranteed savings or recovery. |
| Accounts payable | Accounts payable exception management; invoice PO matching; supplier invoice discrepancy | `/solutions/accounts-payable-exception-management` | Validated invoices, PO and delivery matching, investigated exceptions and approval-ready documentation. |
| Supplier reconciliation | Supplier statement reconciliation; payment matching; credit note tracking | `/solutions/supplier-payment-reconciliation` | Matched payments, tracked credits, outstanding balance investigation and financial exception reporting. |
| Brand and founder identity | ZestAI; Zest AI; Pooja Sriram; Zest Technologies Private Limited | `/` and `/about` | Connect the brand alias, founder, legal entity, CIN and Mumbai offices clearly and consistently. |
| Company and trust | ZestAI founder; ZestAI Mumbai; selected prior client relationships | `/about` and `/work` | Founder identity, company details and owner-supplied selected client relationships. |
| Service evaluation | Freight audit workflow; AP exception review; supplier payment matching | Service pages, `/demo` and `/how-it-works` | Pilot boundaries, specific deliverables, human review and clearly labeled illustrative records. |

## Markets and localization

The site identifies ZestAI as based in Mumbai, India. Initial target customers include importers, exporters, wholesalers, distributors, manufacturers and logistics-intensive businesses in the United States, United Kingdom, UAE, Canada, Australia and Switzerland. These are target markets, not claims of current customer coverage; confirm service availability, local requirements, data handling and support for each pilot.

## Content and conversion

1. Keep each service page specific about pain points, inputs, deliverables, workflow steps, customer approvals, boundaries and pilot status.
2. Link each service page to the contact form with the service area preselected. Keep credentials, invoices and sensitive customer data out of the public form.
3. Use only owner-confirmed client relationships and founder facts. Add testimonials, case studies, metrics or detailed scopes only when records and any required client approvals support them.
4. Publish useful guidance on freight invoice evidence, payable exceptions, supplier reconciliation and responsible AI-native service delivery.
5. Measure qualified service enquiries and service-page-to-contact journeys; do not optimize only for page views.

## Measurement and setup

1. Confirm the canonical production hostname and set `NEXT_PUBLIC_SITE_URL` at build time.
2. Verify the domain in Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml` after the approved site is live. A verified Google Search Console property is still required to confirm Google coverage and submit indexing requests directly.
3. Inspect canonical tags, robots output and representative metadata on production.
4. Validate the visible-content alignment of JSON-LD with schema tooling.
5. Track non-branded queries, qualified enquiries and service-page-to-contact journeys after analytics configuration is confirmed.
6. Keep analytics and advertising tags consent-gated, and verify optional requests do not fire before consent.

## Performance and limitations

Core Web Vitals targets are LCP at or below 2.5 s, INP at or below 200 ms and CLS at or below 0.1 at the 75th percentile. These are targets, not measurements. Check production with PageSpeed Insights / CrUX and mobile lab checks after deployment.

- Search volume, keyword difficulty and current rankings have not been measured.
- Production accuracy, processing history, customer count, revenue, growth, savings, margins and service capacity are not claimed. Service outcomes should be measured from pilot work; savings and recovered credits are not guaranteed.
- Describe the shared execution architecture and reusable software components as in development until operating evidence supports a stronger statement.
- Search Console and production indexing require the configured live domain.
- Trademark clearance and live DNS / redirect behavior require owner review.
