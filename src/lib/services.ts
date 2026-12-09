export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  problem: string;
  solution: string;
  how: string;
  applications: string[];
  benefits: string[];
  limitations: string[];
};

export const services: Service[] = [
  {
    slug: "ai-automation-consulting", title: "AI Automation Consulting", short: "Find the right opportunities before you build.",
    intro: "A practical assessment of where AI can improve a real business process, what it will take to deliver, and how to measure whether it works.",
    problem: "Teams often start with a tool or model before agreeing on the problem, process owner, data conditions or acceptable failure modes.",
    solution: "We map the work, test assumptions with stakeholders, identify viable automation opportunities and develop a phased implementation plan.",
    how: "Discovery workshops and process walkthroughs lead to an opportunity backlog, risk and data assessment, option comparison, and an implementation roadmap with clear decision gates.",
    applications: ["Opportunity discovery", "AI readiness and data assessment", "Build-versus-buy evaluation", "Pilot scope and governance design"],
    benefits: ["A prioritised view of candidate workflows", "Clear assumptions and dependencies", "Defined human review and escalation points"],
    limitations: ["An assessment cannot guarantee an outcome before representative data and users are tested.", "Recommendations depend on access to process owners and accurate operational context."],
  },
  {
    slug: "ai-workflow-automation", title: "AI Workflow Automation", short: "Connect judgement to the systems where work happens.",
    intro: "Automations that combine business rules, AI-assisted decisions and reliable hand-offs across existing workflows.",
    problem: "Manual coordination between inboxes, forms, spreadsheets and business applications creates delays and inconsistent handling.",
    solution: "We design workflows that use AI only for suitable tasks, keep deterministic rules explicit and give people clear review and exception paths.",
    how: "We document triggers and state transitions, integrate approved services, add validation and observability, then test normal, edge and failure cases before rollout.",
    applications: ["Intake and triage", "Case routing", "Exception handling", "Cross-system task orchestration"],
    benefits: ["Fewer repetitive hand-offs", "More consistent process execution", "A traceable path for exceptions"],
    limitations: ["Workflow automation is constrained by source-system APIs, data quality and permissions.", "Human review remains appropriate for ambiguous or high-impact decisions."],
  },
  {
    slug: "ai-agent-development", title: "AI Agent Development", short: "Build bounded agents with useful tools and clear controls.",
    intro: "Purpose-built AI agents that work within an explicit scope, use approved tools and hand control to a person when required.",
    problem: "General-purpose assistants can be difficult to govern when they have broad instructions, unclear tool access or no defined escalation route.",
    solution: "We develop bounded agent workflows with constrained tools, structured outputs, policy checks, evaluation sets and observable human approval points.",
    how: "A defined task and tool contract is followed by prototype evaluation, integration hardening, red-team scenarios, limited rollout and monitoring.",
    applications: ["Internal knowledge assistance", "Operational task preparation", "Research and synthesis", "Agent-assisted service workflows"],
    benefits: ["Narrower and more testable agent scope", "Explicit permissions and checkpoints", "Evaluation tied to representative tasks"],
    limitations: ["Agent outputs can still be wrong or incomplete.", "Agents should not receive broad production permissions or make consequential decisions without appropriate controls."],
  },
  {
    slug: "business-process-automation", title: "Business Workflow Automation Services", short: "Remove avoidable friction from operational work.",
    intro: "Process engineering and automation for repeatable work that crosses teams, tools and approval boundaries.",
    problem: "Legacy procedures and fragmented systems can make routine work slow, opaque and hard to improve.",
    solution: "We map the current process, simplify avoidable steps and implement automation with ownership, exception handling and measurable service indicators.",
    how: "The engagement combines process observation, redesigned workflows, integration, user acceptance testing, training and a measured handover.",
    applications: ["Operations and back-office workflows", "Approvals and notifications", "Service request handling", "Recurring reconciliation tasks"],
    benefits: ["Clearer process ownership", "Reduced manual coordination", "Better visibility into bottlenecks"],
    limitations: ["Automation cannot repair unclear policy or missing ownership by itself.", "The change may require process and role updates in addition to software."],
  },
  {
    slug: "customer-support-automation", title: "AI Customer Support Automation", short: "Give service teams context, consistency and control.",
    intro: "Support tooling that helps customers find answers and helps agents resolve requests with relevant, governed information.",
    problem: "High volumes of repeated questions can consume agent time, while fragmented knowledge makes accurate responses harder.",
    solution: "We connect approved knowledge and support systems to assist with triage, retrieval and draft responses, keeping escalation visible.",
    how: "We review support intents and knowledge sources, build retrieval and workflow connections, evaluate answer quality, and deploy with human review settings appropriate to the risk.",
    applications: ["Ticket classification", "Agent response assistance", "Knowledge search", "Service request status"],
    benefits: ["More consistent access to approved information", "Reduced context switching for agents", "Clearer escalation paths"],
    limitations: ["Automation should not imply that a human reviewed an unreviewed response.", "Knowledge freshness and source permissions determine answer quality."],
  },
  {
    slug: "conversational-ai", title: "Conversational AI", short: "Design useful conversations across the channels you support.",
    intro: "Conversational interfaces grounded in your approved content and connected to the tasks users actually need to complete.",
    problem: "A chat interface without reliable knowledge, identity boundaries or fallback handling can frustrate users and create risk.",
    solution: "We design conversations around user intent, source attribution, safe boundaries, clear fallback and accessibility across supported devices.",
    how: "Intent and content analysis informs the dialogue design, retrieval layer, integrations, evaluation cases and staged release plan.",
    applications: ["Website and customer portals", "Internal help desks", "Guided service discovery", "Conversational search"],
    benefits: ["More natural access to information", "Consistent routing to the right next step", "A measurable set of conversation evaluations"],
    limitations: ["A conversational UI is not inherently more accurate than a well-designed search or form.", "Unsupported questions need a useful fallback rather than a guessed answer."],
  },
  {
    slug: "crm-automation-integration", title: "CRM Automation & Integration", short: "Make customer systems work as one connected process.",
    intro: "CRM workflow and integration engineering that improves how teams manage customer records, follow-ups and service context.",
    problem: "Duplicated entry, disconnected tools and unclear lifecycle rules can weaken data quality and customer hand-offs.",
    solution: "We align lifecycle definitions, connect systems through supported interfaces and automate tasks with safeguards against duplicate or incomplete records.",
    how: "We review the CRM schema and permission model, design field mappings and event handling, build integrations, and validate reconciliation and rollback paths.",
    applications: ["Lead and account routing", "CRM data synchronisation", "Follow-up workflows", "Customer lifecycle reporting"],
    benefits: ["Fewer avoidable re-entry steps", "More consistent customer context", "Traceable updates between systems"],
    limitations: ["Vendor API limits and existing data quality shape what can be automated.", "A CRM integration requires an owner for permissions, schema changes and exception review."],
  },
  {
    slug: "enterprise-systems-integration", title: "Enterprise Systems Integration", short: "Connect systems without losing control of data and access.",
    intro: "Secure integration patterns for enterprise applications, identity, data platforms and operations tooling.",
    problem: "Point-to-point connections can create hidden dependencies, fragile data flows and inconsistent access controls.",
    solution: "We define integration boundaries, use supported APIs and messaging patterns, minimise exchanged data and build observability into the connection.",
    how: "Architecture discovery leads to an integration contract, threat and data-flow review, implementation, controlled testing and operational runbooks.",
    applications: ["ERP and CRM connections", "Identity and access workflows", "Data platform ingestion", "Event-driven service integration"],
    benefits: ["Documented interfaces and ownership", "Reduced manual transfer between systems", "Better visibility into failures"],
    limitations: ["Third-party service availability and vendor contracts remain dependencies.", "Integration scope must account for data residency, retention and least-privilege access."],
  },
  {
    slug: "custom-ai-solutions", title: "Custom AI Solutions", short: "Engineer a solution around your data, users and operating model.",
    intro: "Applied AI engineering for business needs that do not fit neatly into an off-the-shelf product.",
    problem: "A standard product may not match a specialised workflow, existing architecture or control requirement.",
    solution: "We assess whether AI is appropriate, then build the smallest useful solution around existing systems and agreed acceptance criteria.",
    how: "A feasibility prototype is evaluated against representative cases before production architecture, access controls, observability and support are agreed.",
    applications: ["Document understanding", "Forecasting and classification", "Knowledge retrieval", "Domain-specific decision support"],
    benefits: ["Fit to a defined operating context", "Control over integration boundaries", "Evaluation built around real tasks"],
    limitations: ["A custom model or application carries ongoing maintenance and evaluation costs.", "Performance on a small prototype does not establish production suitability."],
  },
  {
    slug: "document-data-processing", title: "Document & Data Processing", short: "Turn unstructured information into reviewable business data.",
    intro: "Document intake, extraction and validation pipelines for records that currently require repetitive manual reading.",
    problem: "Important information arrives in varied formats and must be retyped, reconciled or checked against other records.",
    solution: "We combine extraction, deterministic validation and confidence-aware human review to convert documents into structured, traceable records.",
    how: "We catalogue document types, define fields and validation rules, evaluate extraction on representative samples and create exception queues for low-confidence results.",
    applications: ["Forms and applications", "Invoices and statements", "Contracts and correspondence", "Records classification"],
    benefits: ["Reduced repetitive data entry", "More consistent validation", "A visible path for uncertain extraction"],
    limitations: ["OCR and model extraction depend on document quality and layout variation.", "Sensitive documents require a verified data-flow, access and retention design."],
  },
  {
    slug: "sales-marketing-automation", title: "Sales & Marketing Automation", short: "Coordinate customer-facing work with relevant, governed data.",
    intro: "Automation for sales and marketing operations that respects consent, source quality and the context of each communication.",
    problem: "Disconnected campaign and CRM processes can create duplicated work, stale data and poorly timed outreach.",
    solution: "We connect approved systems, define data quality checks and automate internal preparation and routing while keeping communication rules explicit.",
    how: "We map data sources and audience rules, implement workflows around approved platforms, and test consent and suppression behavior before activation.",
    applications: ["Lead enrichment workflows", "Campaign operations", "Sales hand-off preparation", "Content review and routing"],
    benefits: ["Cleaner operational hand-offs", "More consistent data checks", "Clearer control over campaign triggers"],
    limitations: ["Marketing automation must follow applicable consent, platform and communication rules.", "This service does not imply permission to contact a person or guarantee campaign performance."],
  },
  {
    slug: "ai-strategy-implementation", title: "AI Strategy & Implementation", short: "Move from ambition to a governed production capability.",
    intro: "An end-to-end path from AI strategy to implementation, adoption and continuous evaluation.",
    problem: "AI initiatives can stall when ownership, architecture, procurement, governance and user adoption are addressed separately.",
    solution: "We align business priorities, technical design and operating controls into an implementation sequence teams can execute and maintain.",
    how: "The work spans discovery, target architecture, pilot design, risk review, delivery, adoption planning and an agreed operating model.",
    applications: ["Enterprise AI roadmaps", "Pilot-to-production planning", "Governance and operating model design", "Change and adoption planning"],
    benefits: ["Shared delivery milestones and responsibilities", "A clearer path from pilot to operation", "Governance considered during design"],
    limitations: ["Implementation depends on leadership decisions, data access and change capacity.", "No roadmap can guarantee a business outcome independent of execution and market conditions."],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
