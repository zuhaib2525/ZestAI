# SEO strategy

## Search objective

Make ZestAI's proposed service understandable to international B2B prospects. The initial focus is managed invoice reconciliation, a hypothesis that still needs customer validation. The site does not claim current global coverage, a production service, a performance result or a search position.

The owner requested keeping the ZestAI name and www.zestai.in domain. The name is also used by an established US AI lending company. Trademark and domain clearance remain launch dependencies; see CONTENT-VERIFICATION.md. This document is not a legal opinion.

## Technical foundation

- Server-rendered Next.js App Router pages with unique headings and metadata.
- Focused routes for Solutions, invoice reconciliation, Technology, Demo, How it works, Company and Insights.
- Former /services routes permanently redirect to /solutions.
- Canonical production origin is configurable with NEXT_PUBLIC_SITE_URL and defaults to https://www.zestai.in in production.
- Page metadata sets noindex when siteConfig.indexable is false. The sitemap is emitted only for the canonical production host.
- robots.txt allows public paths and disallows /api/.
- Open Graph and Twitter cards use current AI-native service positioning.
- Organization, WebSite, ContactPoint, Article and BreadcrumbList structured data use existing contact information and page content. The site does not emit LocalBusiness, Review, Service, JobPosting, award or rating claims.
- The Organization identity retains the existing ZestAI India alternate name and confirmed LinkedIn company profile.
- Analytics remain consent-gated. Form event tracking does not include field contents.
- The public invoice demo uses synthetic data and deterministic rules; it is not presented as AI or production processing.

## Search intent and page map

Keyword themes come from the owner's brief. Search volume and difficulty have not been researched with authenticated keyword tools.

| Search intent | Example terms | Primary page | Notes |
| --- | --- | --- | --- |
| Category | AI-native services; AI-native service company | / | State what work is delivered and who retains review responsibility. |
| Business operations | AI-powered business operations; AI-enabled managed services | /solutions | Keep the message centered on completed outcomes. |
| Finance operations | Managed invoice reconciliation; finance operations outsourcing | /solutions/invoice-reconciliation | Label the service as proposed and pending validation. |
| Product evaluation | Invoice reconciliation demo; document processing workflow | /demo | Synthetic records, deterministic matching, no AI or live integration. |
| Technical evaluation | Zest Engine; document workflow validation | /technology | Architecture is proposed, not production software. |
| Pilot process | AI-native service pilot; managed service pilot | /how-it-works | Explain scope, acceptance, review and measurement. |
| Informational | Document operations pilot scope | /insights/choosing-an-ai-automation-opportunity | Preserve the existing URL while aligning its content. |
| Informational | Reviewable document workflows | /insights/designing-useful-ai-agents | Explain deterministic checks and exception paths. |
| Informational | AI-native service metrics | /insights/integrating-ai-with-enterprise-systems | Define measures without fabricated values. |

## Markets and localization

The positioning addresses international B2B buyers without asserting service coverage in every region. The Work page retains the existing selected-organization list and makes no claims about scope, outcome or endorsement. The Industries page identifies logistics and customer operations as ideas for future validation, not active services. Do not add location pages until operating coverage, support and local terms are verified.

## Content plan

1. Validate buyer language and the proposed invoice reconciliation workflow through customer discovery.
2. Research search queries in Search Console and a keyword tool after the production domain is verified.
3. Publish practical guidance on document pilot scoping, exception handling and acceptance criteria.
4. Add customer-specific pages only after a segment and workflow are validated.
5. Measure qualified enquiries and workflow fit; do not optimize only for page views.

## Measurement and setup

1. Confirm NEXT_PUBLIC_SITE_URL is https://www.zestai.in at production build time.
2. Verify a Domain property in Google Search Console and the site in Bing Webmaster Tools.
3. Submit /sitemap.xml and inspect canonical tags, robots output and representative pages.
4. Validate applicable JSON-LD with a schema validator.
5. Track search impressions, non-branded queries, qualified enquiries and service-page-to-contact journeys.
6. Keep analytics and advertising tags consent-gated. Test that optional requests do not fire before consent.

## Performance and limitations

Core Web Vitals targets are LCP at or below 2.5 s, INP at or below 200 ms and CLS at or below 0.1 at the 75th percentile. These are goals, not measurements. Test production with PageSpeed Insights / CrUX and mobile lab checks after deployment. The demo's production performance has not been measured.

- Search volume and keyword difficulty have not been checked with authenticated tools.
- The invoice reconciliation wedge and target buyer remain hypotheses.
- No production accuracy, processing history, customer count, revenue, growth, savings, margin or service capacity is claimed.
- The public prototype uses fixed synthetic records and deterministic matching only.
- Search Console and the production deployment are not connected to this coding session.
- Trademark clearance and the live www-to-apex redirect still require owner review.
