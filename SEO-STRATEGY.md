# SEO strategy

## Search objective

Earn qualified international enquiries by making each service easy to understand, crawl and evaluate. No search position is guaranteed. The brand and canonical domain must be cleared before a public indexing campaign because “Zest AI” is already used by a US AI lending company.

## Technical foundation implemented

- Server-rendered Next.js App Router pages; service/article content is present in HTML.
- Separate service routes, article routes, metadata, descriptive page headings and internal links.
- Configurable canonical origin; canonicals and absolute social URLs are emitted only when the origin is valid, indexing is explicitly enabled for production and the request host matches.
- `/robots.txt` blocks indexing by default and on noncanonical hosts; the production hostname allows public pages and disallows `/api/` only when `NEXT_PUBLIC_INDEXING_ENABLED=true`.
- `/sitemap.xml` contains intended public pages only when indexing is enabled and the request host matches the configured canonical hostname.
- Open Graph and Twitter metadata at the site and page level.
- Organization, WebSite, ContactPoint, Service, Article and BreadcrumbList JSON-LD use only supplied public emails and existing page content. No LocalBusiness, Review, JobPosting, award, rating or fabricated case-study schema is emitted.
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

The initial architecture supports India, UAE, UK, EU/EEA, US, Singapore and other markets without asserting a physical office, current engagement or project-specific results. The Work page lists five founder-confirmed organizations served; this does not establish local presence or active contracts. Do not create pages such as `/ai-company-in-dubai` by replacing a city name. Add a region page only after the business confirms it actively serves that market and can provide differentiated evidence: local operating details, a relevant use case, applicable privacy/contract terms, local support and genuinely useful content. Keep one canonical service page where search intent is the same.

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
- The domain and legal identity are not set, so canonical URLs and an indexable sitemap are intentionally withheld.
- No Search Console, Bing, GA4 or Google Ads account is connected. Search Console verification is supported through `GOOGLE_SITE_VERIFICATION`.
- The `/work` page may list the five founder-confirmed organizations served using supplied logos. Detailed case studies, endorsements and outcome claims remain unpublished pending verification and appropriate approval.
- Page one rankings cannot be promised.
