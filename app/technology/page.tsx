import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Zest Engine | Proposed AI-Native Service Architecture",
  "Explore the proposed Zest Engine architecture for document operations: business inputs, intelligence, workflow execution, validation, human review, learning and verified outputs.",
  "/technology",
);

const layers = [
  { number: "01", name: "Inputs", status: "Planned", items: ["Business documents", "Email and spreadsheets", "APIs and enterprise systems"], note: "Approved sources and permissions would be defined for each workflow." },
  { number: "02", name: "Intelligence", status: "Planned", items: ["Document understanding", "Context-aware extraction", "Task classification", "Domain-specific knowledge"], note: "Model-assisted interpretation is a design goal, not part of the public demo." },
  { number: "03", name: "Execution", status: "Concept", items: ["Workflow orchestration", "Deterministic business rules", "Structured processing", "System integrations"], note: "Repeatable steps would run with explicit inputs, decisions and hand-offs." },
  { number: "04", name: "Reliability", status: "Design principle", items: ["Output validation", "Confidence thresholds", "Exception detection", "Evaluation and regression tests"], note: "Uncertain cases should stop for review rather than silently pass." },
  { number: "05", name: "Human review", status: "Design principle", items: ["Reviewer queue", "Corrections and approvals", "Audit trail"], note: "People own judgement calls and can inspect why a result was proposed." },
  { number: "06", name: "Improvement", status: "Planned", items: ["Error analysis", "Workflow templates", "Evaluation and regression tests"], note: "Operational feedback would be used only with agreed permissions and controls." },
  { number: "07", name: "Outputs", status: "Prototype", items: ["Completed work", "Verified deliverables", "Resolved exceptions", "Structured reports"], note: "The public demo produces sample results from synthetic data only." },
];

export default function TechnologyPage() {
  return <>
    <header className="content-hero">
      <div className="container content-hero-inner">
        <Eyebrow light>Proposed architecture</Eyebrow>
        <h1>Technology should make<br /><em>the service more reliable.</em></h1>
        <p>Zest Engine is the proposed internal execution architecture behind ZestAI’s managed services. Its job is to make repeatable work easier to verify, improve and deliver.</p>
        <div className="content-hero-actions"><ButtonLink href="/demo" variant="lime">Inspect the working prototype</ButtonLink><ButtonLink href="/how-it-works" variant="outline">How a pilot would work</ButtonLink></div>
      </div>
    </header>
    <section className="section"><div className="container">
      <div className="engine-status-banner"><span className="engine-status-dot" aria-hidden="true" /><p><strong>Status:</strong> Zest Engine is a proposed architecture, not a production platform. The invoice demo is a working prototype limited to synthetic data and deterministic matching.</p></div>
      <div className="engine-flow" aria-label="Proposed Zest Engine architecture from business inputs to verified outputs">
        {layers.map((layer, index) => <article className="engine-layer" key={layer.number}>
          <div className="engine-layer-head"><span>{layer.number}</span><b>{layer.status}</b></div>
          <h2>{layer.name}</h2>
          <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>{layer.note}</p>
          {index < layers.length - 1 ? <span className="engine-flow-arrow" aria-hidden="true">↓</span> : null}
        </article>)}
      </div>
      <p className="engine-caption">Concept diagram · layers and controls will change as customer workflows are validated.</p>
    </div></section>
    <section className="section engine-light"><div className="container two-column-copy">
      <div><Eyebrow>What could compound</Eyebrow><h2>Each completed workflow should improve the next one.</h2></div>
      <div><p>The long-term hypothesis is that repeatable workflow templates, evaluation cases and permitted operational feedback can reduce avoidable effort while preserving quality. That advantage has not been proven yet.</p><p>Any production system would need scoped data access, source traceability, exception handling, regression checks and a defined owner for human review.</p><Link className="arrow-link" href="/demo">See the bounded prototype <span aria-hidden="true">↗</span></Link></div>
    </div></section>
    <section className="section"><div className="container split-cta"><div><Eyebrow>Designed around accountability</Eyebrow><h2>Every output should have an owner and a reason.</h2></div><div><p>We are validating which parts of document operations can be standardized and which need a person to decide.</p><ButtonLink href="/contact" variant="dark">Explore a pilot</ButtonLink></div></div></section>
  </>;
}
