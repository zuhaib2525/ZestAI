import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "AI-Native Execution Architecture in Development",
  "ZestAI is developing a shared AI-native execution architecture for freight invoice audits, accounts payable exceptions and supplier reconciliation. Current offerings are scoped service pilots.",
  "/technology",
);

const layers = [
  { number: "01", name: "Approved inputs", items: ["Freight invoices and rate agreements", "Purchase orders and delivery records", "Supplier statements and payment details"], note: "Each pilot defines the specific records, access and data handling that are approved." },
  { number: "02", name: "Validation", items: ["Invoice and line-item checks", "Rate, amount and reference comparisons", "Duplicate and surcharge review"], note: "Reusable validation components are in development; each pilot confirms which checks are ready and in scope." },
  { number: "03", name: "Exception workflow", items: ["Source-linked discrepancy notes", "Investigation status and next owner", "Dispute, credit and reconciliation tracking"], note: "Shared exception structures are being developed across the three connected service workflows." },
  { number: "04", name: "Human review", items: ["Named customer decision owners", "Authorization boundaries", "Approval and correction steps"], note: "Financial approvals, payment actions and carrier dispute authority remain with the customer unless specifically authorized." },
  { number: "05", name: "Completed work", items: ["Reviewed exception register", "Evidence and source references", "Recurring operating report"], note: "Pilot reports measure agreed work completed and status; they do not promise savings or recovery." },
];

export default function TechnologyPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Shared execution architecture · in development</Eyebrow><h1>Technology for the work.<br /><em>Human review for the outcome.</em></h1>
      <p>ZestAI is developing reusable AI-native execution components for recurring financial operations in global supply chains. Today, each service is a scoped pilot with confirmed inputs, tools, review ownership and boundaries.</p>
      <div className="content-hero-actions"><ButtonLink href="/solutions" variant="lime">Explore the three services</ButtonLink><ButtonLink href="/contact?service=freight-audit" variant="outline">Request a Pilot</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Architecture direction</Eyebrow><h2>One repeatable pattern across related queues.</h2><p>Freight audit, payables exception management and supplier reconciliation share a progression from approved records to verified work and a tracked next action.</p></div>
      <div className="engine-flow" aria-label="Architecture direction from approved records through validation and review to completed work">
        {layers.map((layer, index) => <article className="engine-layer" key={layer.number}>
          <div className="engine-layer-head"><span>{layer.number}</span><b>DESIGN LAYER</b></div>
          <h2>{layer.name}</h2>
          <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>{layer.note}</p>
          {index < layers.length - 1 ? <span className="engine-flow-arrow" aria-hidden="true">↓</span> : null}
        </article>)}
      </div>
      <p className="technology-status-note"><strong>Development status:</strong> This page describes the architecture direction. It is not a claim that a proprietary software platform, model, integration or production automation suite is currently available.</p>
    </div></section>
    <section className="section engine-light"><div className="container two-column-copy">
      <div><Eyebrow>Path to software-like scale</Eyebrow><h2>Build reusable operations from recurring work.</h2></div>
      <div><p>Recurring pilots create an opportunity to identify stable rules, shared exception types and review patterns across freight and supplier finance. ZestAI is developing software components around those repeatable parts while keeping customer-specific decisions explicit.</p><p>The company’s direction is service first: prove the workflow, document the operating pattern and automate only the parts that are ready. Customer approvals and financial control stay with the customer.</p></div>
    </div></section>
    <section className="section"><div className="container split-cta"><div><Eyebrow>Start with a pilot</Eyebrow><h2>Bring one recurring exception queue.</h2></div><div><p>We will discuss the work, approved records, current tools, pilot readiness and the report your team needs.</p><ButtonLink href="/contact?service=freight-audit" variant="dark">Discuss Your Operations</ButtonLink></div></div></section>
  </>;
}
