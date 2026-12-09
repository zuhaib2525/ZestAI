# SEO strategy

## Search objective

Earn qualified enquiries by making each service easy to understand, crawl and evaluate. The target market supplied by the founder is Mumbai and India. No search position is guaranteed. The name “Zest AI” is also used by an established US AI lending company, so the Indian site consistently identifies itself as “ZestAI” and uses the geographic alternate site name “ZestAI India.” Name selection and trademark clearance remain the company’s responsibility.

## Technical foundation implemented

- Server-rendered Next.js App Router pages; service/article content is present in HTML.
- Separate service routes, article routes, metadata, descriptive page headings and internal links.
- Canonical origin defaults to `https://www.zestai.in` for production and remains configurable with `NEXT_PUBLIC_SITE_URL`; production is indexable by default while Vercel Preview remains noindex.
- `/robots.txt` allows public pages on the canonical production hostname and disallows `/api/`; Preview and noncanonical hosts are blocked.
- `/sitemap.xml` includes the public information, service and article pages, including policy pages, only on the canonical production hostname.
- Open Graph and Twitter metadata at the site and page level.
- Organization, WebSite, ContactPoint, Service, Article and BreadcrumbList JSON-LD use the supplied public emails and existing page content; Mumbai and India are described as service areas, not office addresses. No LocalBusiness, Review, JobPosting, award, rating or fabricated case-study schema is emitted.
- The WebSite's preferred name is `ZestAI India`, with `ZestAI` and `zestai.in` alternatives to distinguish it from the similarly named US lender. The founder-confirmed LinkedIn company profile is connected as an Organization `sameAs` identity and footer link.
- Every page uses a unique title/description, canonical path, Open Graph and Twitter metadata; a branded Open Graph card is generated at `/opengraph-image`.
- Responsive layouts, reduced-motion support, image-free custom illustrations and consent-gated optional analytics scripts.

## Search intent and page map

Keyword themes below come from the founder’s brief and page intent. Search volumes, difficulty and local phrasing have not been validated with Google Keyword Planner, Search Console or a local keyword provider.

| Search intent | Example theme | Primary page | Notes |
| --- | --- | --- | --- |
| Commercial / consultative | AI automation company; AI automation consulting | `/services/ai-automation-consulting` | Explain assessment scope, inputs, process and limits. |
| Commercial / delivery | AI workflow automation; workflow automation services | `/services/ai-workflow-automation` | Distinguish rules, AI and human review. |
| Commercial / technical | AI agent development; autonomous AI agents | `/services/ai-agent-development` | Use bounded-agent language; avoid capability hype. |
| Commercial / enterprise | enterprise AI solutions; AI integration services | `/services/enterprise-systems-integration` | Use enterprise architecture and ownership context. |
| Commercial / process | business process automation | `/services/business-process-automation` | Keep the process improvement need central. |
| Commercial / product | conversational AI; AI chatbot development | `/services/conversational-ai` | Explain when search, a form or a chatbot is appropriate. |
| Commercial / data | document processing automation; data extraction | `/services/document-data-processing` | Explain validation and confidence-aware review. |
| Informational | how to choose an AI automation pilot | `/insights/choosing-an-ai-automation-opportunity` | Specific, useful guidance linked to consulting. |
| Informational | designing AI agents with human control | `/insights/designing-useful-ai-agents` | Link to agent development and governance content. |
| Informational | enterprise AI integration planning | `/insights/integrating-ai-with-enterprise-systems` | Link to integration service and strategy. |

## Markets and localization

The site targets Mumbai and India as service areas without claiming a street address or walk-in office. The Work page lists founder-confirmed organizations served; this does not establish local presence or active contracts. Do not create thin location pages by swapping city names. Add another region page only after the business confirms it actively serves that market and can provide differentiated evidence: local operating details, relevant use cases, applicable privacy/contract terms, local support and genuinely useful content. Keep one canonical service page where search intent is the same.

## 90-day content and authority plan

| Period | Work | Deliverable / measurement |
| --- | --- | --- |
| Days 1–15 | Clear the brand and domain; gather actual buyer language, sales questions and customer interview notes. Use Keyword Planner and Search Console once a verified domain is live. | Approved brand/query set; exclude duplicate or unsupported regional targets. |
| Days 16–30 | Review service-page intent and titles against actual query language. Verify schema, canonical, robots, sitemap, mobile and crawl rendering. | Baseline Search Console property, crawl report, query/page map. |
| Days 31–45 | Publish a practical process-assessment guide and a buyer’s checklist for evaluating an AI automation pilot. | One useful asset with reviewer, date, source notes and service links. |
| Days 46–60 | Publish a data-flow / security review guide for integrating AI with enterprise applications. Interview a technical owner before writing. | Original practitioner perspective; cite authoritative references and avoid compliance guarantees. |
| Days 61–75 | Publish a role-specific guide (e.g. support operations or document workflows) only after a real audience and use case are confirmed. | Differentiated article, no client story without permission. |
| Days 76–90 | Review queries, impressions, conversions and engagement. Refresh only where evidence shows a gap; plan the next cluster based on buyer questions. | Search performance and enquiry quality review; backlog for next quarter. |

## Measurement and setup

1. Choose the final canonical domain, configure DNS/TLS and set `NEXT_PUBLIC_SITE_URL` at build time.
2. Verify a Domain property in Google Search Console and the equivalent site in Bing Webmaster Tools.
3. Submit `/sitemap.xml`; inspect representative service/article URLs and robots/canonical output.
4. Use Google’s Rich Results Test / Schema Markup Validator to confirm only valid applicable types appear.
5. Track organic impressions, clicks, non-branded commercial queries, qualified enquiries and service-page-to-contact journeys.
6. GA4 and Google Ads code is present but inactive until real IDs and conversion labels are supplied. Tags are consent-gated and restricted to the configured production hostname. Test that no requests fire before consent.

## Core Web Vitals and performance

Target “good” field values from Google’s current documentation: LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 at the 75th percentile. These are goals, not measured results. Test production with PageSpeed Insights / CrUX after launch and lab tests on mobile. The WebGL experience is secondary to readable HTML and must be measured separately from a no-WebGL / reduced-motion fallback. [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).

## Current limitations

- Search volume and keyword difficulty have not been researched with authenticated keyword tools.
- Production canonical URLs and indexable sitemap are emitted by default; confirm `NEXT_PUBLIC_SITE_URL=https://www.zestai.in` and the live www-to-apex redirect after deployment.
- Search Console, Bing, GA4 or Google Ads account access is not connected to this code workspace. Search Console verification is supported through `GOOGLE_SITE_VERIFICATION`.
- The `/work` page may list the five founder-confirmed organizations served using supplied logos. Detailed case studies, endorsements and outcome claims remain unpublished pending verification and appropriate approval.
- Page one rankings cannot be promised.
