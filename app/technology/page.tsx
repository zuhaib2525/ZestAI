import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Zest Engine | AI-Native Service Delivery",
  "See how ZestAI combines document AI, workflow automation, business rules, human review and reporting to deliver recurring finance, freight and compliance operations.",
  "/technology",
);

const layers = [
  { number: "01", name: "Inputs", items: ["Approved documents", "Email and spreadsheets", "Customer systems and source records"], note: "Each service uses the data sources and access boundaries agreed with the customer." },
  { number: "02", name: "AI processing", items: ["Document reading", "Field extraction", "Classification and drafting"], note: "AI handles repetitive interpretation and information movement inside the workflow." },
  { number: "03", name: "Business rules", items: ["Matching logic", "Customer-specific policies", "Workflow routing"], note: "Rules keep repeatable decisions consistent and make the reason behind each result inspectable." },
  { number: "04", name: "Human review", items: ["Exception investigation", "Qualified specialist input", "Approval and correction"], note: "People handle judgement calls, approve sensitive decisions and resolve unclear records." },
  { number: "05", name: "Completed work", items: ["Updated records", "Evidence and source trace", "Operating reports"], note: "Customers receive the finished queue, open items and next actions on the agreed cadence." },
];

export default function TechnologyPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Technology inside the service</Eyebrow><h1>AI does the processing.<br /><em>We own the delivery.</em></h1>
      <p>Zest Engine connects document AI, workflow automation, customer rules and human review into one operating system for recurring business work.</p>
      <div className="content-hero-actions"><ButtonLink href="/demo" variant="lime">Explore a workflow example</ButtonLink><ButtonLink href="/solutions" variant="outline">See the services</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Zest Engine</Eyebrow><h2>Technology designed around the full job.</h2><p>The service workflow connects the information, action, review and reporting required to return a complete result.</p></div>
      <div className="engine-flow" aria-label="Zest Engine service flow from approved inputs to completed outputs">
        {layers.map((layer, index) => <article className="engine-layer" key={layer.number}>
          <div className="engine-layer-head"><span>{layer.number}</span><b>DELIVERY LAYER</b></div>
          <h2>{layer.name}</h2>
          <ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <p>{layer.note}</p>
          {index < layers.length - 1 ? <span className="engine-flow-arrow" aria-hidden="true">↓</span> : null}
        </article>)}
      </div>
    </div></section>
    <section className="section engine-light"><div className="container two-column-copy">
      <div><Eyebrow>Why it matters</Eyebrow><h2>Every repeated workflow can make delivery more consistent.</h2></div>
      <div><p>Reusable process rules, workflow templates and review standards help teams carry the same quality expectations across monthly volume. The technology remains in service of the completed work.</p><p>Customers retain control of approved sources, sensitive decisions and final sign-off. ZestAI coordinates the processing, review path and reporting around those boundaries.</p><Link className="arrow-link" href="/how-it-works">See how service delivery works <span aria-hidden="true">↗</span></Link></div>
    </div></section>
    <section className="section"><div className="container split-cta"><div><Eyebrow>Built into delivery</Eyebrow><h2>One workflow. Systems, rules and reviewers working together.</h2></div><div><p>Tell us where repeated work gets stuck, what your team uses and what a complete result should include.</p><ButtonLink href="/contact" variant="dark">Talk with ZestAI</ButtonLink></div></div></section>
  </>;
}
