import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "AI-Native Business Services for Document Operations",
  "ZestAI is exploring managed, AI-enabled document operations. See the proposed invoice reconciliation pilot and the work it is designed to deliver.",
  "/solutions",
);

const deliverables = [
  "Structured invoice fields checked against the source document",
  "Invoice-to-payment matches with a clear rule trail",
  "Duplicates, missing payments and amount differences flagged",
  "Uncertain cases routed for human review",
  "A reconciliation report and audit-ready record of each decision",
];

export default function SolutionsPage() {
  return <>
    <header className="content-hero">
      <div className="container content-hero-inner">
        <Eyebrow light>AI-native business services</Eyebrow>
        <h1>Give us the work.<br /><em>Get a verified outcome.</em></h1>
        <p>ZestAI combines intelligent systems and human expertise to execute critical business operations. We are testing a focused starting point in document-intensive finance work.</p>
        <div className="content-hero-actions">
          <ButtonLink href="/solutions/invoice-reconciliation" variant="lime">Explore invoice reconciliation</ButtonLink>
          <ButtonLink href="/demo" variant="outline">See the sample</ButtonLink>
        </div>
      </div>
    </header>

    <section className="section"><div className="container">
      <div className="service-focus-card">
        <div className="service-focus-copy">
          <span className="proposal-tag">Proposed first workflow · validation needed</span>
          <Eyebrow>Finance operations</Eyebrow>
          <h2>Managed invoice reconciliation</h2>
          <p>Accounts payable teams compare invoices, payment records and exception details across documents and systems. ZestAI is exploring a managed service that completes that work and returns reviewed, traceable results.</p>
          <Link className="arrow-link" href="/solutions/invoice-reconciliation">See the proposed scope <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="service-focus-deliverables">
          <strong>Potential pilot deliverables</strong>
          <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          <small>Scope, data access, matching rules and review thresholds would be agreed with each pilot customer.</small>
        </div>
      </div>
    </div></section>

    <section className="section adjacent-section"><div className="container">
      <div className="section-heading"><Eyebrow>Expansion ideas</Eyebrow><h2>One workflow at a time.</h2><p>Logistics document operations and customer operations are possible future areas to investigate. They are not presented as current ZestAI services.</p></div>
      <div className="future-grid">
        <article><span>Potential area 01</span><h3>Logistics documents</h3><p>Test whether repeated document checks and exception handling have a clear owner, measurable outcome and reusable process.</p></article>
        <article><span>Potential area 02</span><h3>Customer operations</h3><p>Explore a specific workflow only after customer discovery confirms a recurring need and a safe human review path.</p></article>
      </div>
    </div></section>

    <section className="section"><div className="container split-cta"><div><Eyebrow>Start with one process</Eyebrow><h2>Bring us the reconciliation work you want to stop carrying by hand.</h2></div><div><p>We will scope a small pilot around your documents, systems, exception rules and acceptance criteria.</p><ButtonLink href="/contact" variant="dark">Explore a pilot</ButtonLink></div></div></section>
  </>;
}
