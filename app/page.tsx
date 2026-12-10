import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { ReconciliationDemo } from "@/components/reconciliation-demo";
import { metadataFor, siteConfig } from "@/lib/site";
import { publicContacts } from "@/lib/contacts";
import { MetricGrid } from "@/components/metric-grid";
import { operationalMetrics } from "@/lib/operational-metrics";

export const metadata = metadataFor(
  "ZestAI | AI-Native Business Services",
  "ZestAI combines AI systems and human expertise to execute critical business operations. Explore the proposed invoice reconciliation pilot and interactive synthetic demo.",
  "/",
);

const deliverables = [
  "Invoice extraction and field validation",
  "Invoice-to-payment matching",
  "Duplicate and discrepancy detection",
  "Exception investigation with human review",
  "Reconciliation reports with an audit trail",
];

const workflow = [
  ["01", "Understand the process", "Map the current work, inputs, owners and exceptions."],
  ["02", "Define the outcome", "Agree measurable deliverables, boundaries and acceptance criteria."],
  ["03", "Execute with systems", "Use AI where interpretation helps and deterministic rules where they fit."],
  ["04", "Review uncertain work", "Make exceptions visible and keep reviewers accountable for judgement."],
  ["05", "Deliver and measure", "Return completed work and track quality, effort and acceptance."],
];

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin, logo: siteConfig.origin + "/icon.svg" } : {}),
    sameAs: [siteConfig.linkedin, siteConfig.googleBusinessProfile],
    email: publicContacts.enquiry,
    description: siteConfig.description,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "business enquiries", email: publicContacts.enquiry, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "careers", email: publicContacts.careers, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "customer support", email: publicContacts.support, availableLanguage: "English" },
    ],
    knowsAbout: ["AI-native business services", "Document-intensive operations", "Finance operations", "Invoice reconciliation"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.alternateName,
    alternateName: [siteConfig.name, "zestai.in"],
    ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin } : {}),
  };

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, website]).replace(/</g, "\\u003c") }} />
    <section className="home-hero">
      <div className="home-hero-grid" aria-hidden="true" />
      <div className="container home-hero-layout">
        <div className="home-hero-copy">
          <Eyebrow light>AI-native business services</Eyebrow>
          <h1>The future of services is <em>AI-native.</em></h1>
          <p>ZestAI combines AI systems and human expertise to execute critical business operations. We deliver the work, not another tool to manage.</p>
          <p className="home-hero-focus">Proposed first workflow: managed invoice reconciliation with reviewed exceptions.</p>
          <div className="content-hero-actions">
            <ButtonLink href="/contact" variant="lime">Work with us</ButtonLink>
            <ButtonLink href="/how-it-works" variant="outline">See how it works</ButtonLink>
          </div>
          <Link className="hero-text-link" href="/demo">Explore the demo <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-operation-visual" role="img" aria-label="Business documents and payment records become matched, reviewed, and reported work">
          <div className="visual-label-row"><span>DOCUMENT OPERATIONS</span><span>PROPOSED MODEL</span></div>
          <div className="visual-flow">
            <div className="visual-node"><small>INPUT</small><strong>Invoices<br />Payments<br />Rules</strong><span className="visual-file-mark">▤</span></div>
            <span className="visual-connector" aria-hidden="true">→</span>
            <div className="visual-node visual-node-engine"><small>EXECUTION</small><strong>Zest<br />Engine</strong><span className="visual-engine-mark" aria-hidden="true"><i /><i /><i /><i /></span></div>
            <span className="visual-connector" aria-hidden="true">→</span>
            <div className="visual-node"><small>QUALITY</small><strong>Rules<br />Review<br />Trace</strong><span className="visual-check-mark">✓</span></div>
          </div>
          <div className="visual-output"><span className="visual-output-dot" /><div><small>DELIVERABLE</small><strong>Completed work with an inspectable report</strong></div><span aria-hidden="true">↗</span></div>
          <p className="visual-footnote">Illustrative architecture · demo uses synthetic data</p>
        </div>
      </div>
      <a className="hero-downlink" href="#why-services-change"><span>Why services are changing</span><b aria-hidden="true">↓</b></a>
    </section>

    <section className="section problem-section" id="why-services-change"><div className="container">
      <div className="section-heading"><Eyebrow>The operational gap</Eyebrow><h2>Businesses buy software, people and service teams—and still own the work.</h2><p>Software can make a task faster. It does not always complete the task, resolve the exception or carry responsibility for the result.</p></div>
      <div className="problem-grid">
        <article><span>01 / TOOLS</span><h3>Software organizes the work.</h3><p>Teams still configure it, move information between systems and decide what happens when the data does not line up.</p></article>
        <article><span>02 / CAPACITY</span><h3>People complete the work.</h3><p>Manual review and repeated hand-offs consume time. More volume often means more coordination and added capacity.</p></article>
        <article><span>03 / ACCOUNTABILITY</span><h3>The customer remains the operator.</h3><p>When each vendor sells a tool or a block of hours, someone inside the business still has to own the outcome.</p></article>
      </div>
    </div></section>

    <section className="section operating-model-section"><div className="container">
      <div className="section-heading"><Eyebrow>A different operating model</Eyebrow><h2>Sell the completed work.</h2><p>ZestAI aims to combine managed-service accountability with technology-led execution. The model is a hypothesis to prove through narrow customer pilots.</p></div>
      <div className="model-grid">
        <article><span>01</span><h3>Traditional software</h3><p>Provides a tool for a customer team to operate.</p><small>Customer still runs the process</small></article>
        <article><span>02</span><h3>Traditional outsourcing</h3><p>Provides human capacity to carry out the process.</p><small>Capacity often grows with volume</small></article>
        <article className="model-zest"><span>03 / ZESTAI</span><h3>AI-native service delivery</h3><p>Combines systems and human review to deliver a defined business outcome.</p><small>Technology is designed into execution</small></article>
      </div>
    </div></section>

    <section className="section focus-section"><div className="container focus-layout">
      <div><Eyebrow>Proposed first focus · finance operations</Eyebrow><h2>Managed invoice reconciliation.</h2><p>Invoice and payment records can arrive through documents, spreadsheets, email and existing systems. The proposed service would match them, flag exceptions and return a reviewed report.</p><span className="proposal-tag">Proposed starting market · not yet validated</span><div className="focus-actions"><ButtonLink href="/solutions/invoice-reconciliation" variant="dark">See proposed scope</ButtonLink><Link className="arrow-link" href="/contact">Explore a pilot <span aria-hidden="true">↗</span></Link></div></div>
      <div className="deliverable-card"><div className="deliverable-card-head"><span>Potential deliverables</span><span>FINANCE OPERATIONS</span></div><ul>{deliverables.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ul><p>Scope and acceptance criteria would be agreed with the customer before a pilot begins.</p></div>
    </div></section>

    <section className="section engine-preview-section"><div className="container engine-preview">
      <div className="engine-preview-copy"><Eyebrow light>Proposed execution architecture</Eyebrow><h2>Zest Engine is designed around completion, validation and review.</h2><p>The proposed system connects document understanding, deterministic workflow rules, exception handling and human quality assurance. It is a design direction, not a production platform claim.</p><ButtonLink href="/technology" variant="lime">Explore the architecture</ButtonLink></div>
      <div className="engine-preview-layers" aria-label="Proposed execution layers">{[["INPUT", "Documents · email · systems"], ["INTELLIGENCE", "Context · extraction · classification"], ["EXECUTION", "Workflow · rules · structured actions"], ["RELIABILITY", "Validation · exceptions · review"], ["OUTPUT", "Verified work · report · audit trail"]].map(([name, detail], index) => <div key={name}><span>0{index + 1}</span><strong>{name}</strong><small>{detail}</small></div>)}</div>
    </div></section>

    <section className="section demo-home-section" id="demo"><div className="container">
      <div className="section-heading"><Eyebrow>Public prototype · no sign-in</Eyebrow><h2>Try a reconciliation workflow.</h2><p>Inspect the match rules, exception reasons and report using synthetic invoices and payments. This sample uses deterministic logic, not AI.</p></div>
      <ReconciliationDemo /><div className="demo-page-link"><Link className="arrow-link" href="/demo">Open the full demo <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section how-section"><div className="container">
      <div className="section-heading"><Eyebrow>How a pilot would work</Eyebrow><h2>Clear steps. An agreed definition of done.</h2><p>A pilot starts with a small workflow and gets measured before any expansion is proposed.</p></div>
      <div className="home-steps">{workflow.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><Link className="arrow-link" href="/how-it-works">See the pilot process <span aria-hidden="true">↗</span></Link>
    </div></section>

    <section className="section scale-section"><div className="container scale-layout">
      <div><Eyebrow>Why this model could scale</Eyebrow><h2>Reuse the system. Measure the work.</h2><p>The hypothesis is that validated workflow templates and better evaluation can reduce repeated manual effort as volume grows. The economics must be measured in pilots; there are no margin or efficiency results to report yet.</p></div>
      <MetricGrid className="compact-metrics" metrics={operationalMetrics} />
    </div></section>

    <section className="section mission-section"><div className="container mission-layout">
      <div><Eyebrow light>Long-term vision</Eyebrow><h2>Build the intelligence and execution infrastructure behind the world’s business operations.</h2></div>
      <div><p>ZestAI exists to make critical business work easier to complete, inspect and improve. We are starting with one proposed workflow and will expand only where customers validate the need.</p><Link className="arrow-link arrow-link-light" href="/about">More about the company <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section final-cta-section"><div className="container final-cta">
      <div><Eyebrow>Start with a specific problem</Eyebrow><h2>Give us the work. We’ll focus on the outcome.</h2><p>Discuss a scoped invoice reconciliation pilot with clear deliverables and a review process.</p></div>
      <div className="final-cta-actions"><ButtonLink href="/contact" variant="lime">Work with us</ButtonLink><Link className="arrow-link arrow-link-light" href="/solutions/invoice-reconciliation">Explore a pilot <span aria-hidden="true">↗</span></Link></div>
    </div></section>
  </>;
}
