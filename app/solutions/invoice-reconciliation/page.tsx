import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";
import { MetricGrid } from "@/components/metric-grid";
import { operationalMetrics } from "@/lib/operational-metrics";

export const metadata = metadataFor(
  "Managed Invoice Reconciliation",
  "Explore a proposed managed invoice reconciliation pilot for document-intensive finance operations, with explicit matching rules, human-reviewed exceptions and a traceable report.",
  "/solutions/invoice-reconciliation",
);

const outputs = [
  ["01", "Invoice records", "Extracted fields are checked against the source and organized for reconciliation."],
  ["02", "Match results", "Each invoice is matched to a payment only when the agreed reference and amount rules support it."],
  ["03", "Exception queue", "Missing payments, duplicates, amount differences and uncertain cases are grouped with a reason."],
  ["04", "Reviewed report", "A finance reviewer can accept or correct proposed results before anything is treated as complete."],
];

export default function InvoiceReconciliationPage() {
  return <>
    <header className="content-hero">
      <div className="container content-hero-inner">
        <Eyebrow light>Proposed initial vertical · finance operations</Eyebrow>
        <span className="proposal-tag proposal-tag-dark">Customer validation required</span>
        <h1>Reconciliation work,<br /><em>carried to completion.</em></h1>
        <p>Managed invoice reconciliation is a proposed first service for ZestAI. The aim is to return verified matches and clearly explained exceptions, with a person reviewing uncertain work.</p>
        <p className="potential-buyer-note"><strong>Potential buyers:</strong> CFOs, finance directors, controllers and finance operations leaders. This buyer profile is still being validated.</p>
        <div className="content-hero-actions">
          <ButtonLink href="/contact" variant="lime">Explore a pilot</ButtonLink>
          <ButtonLink href="/demo" variant="outline">Try the synthetic demo</ButtonLink>
        </div>
      </div>
    </header>
    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>What the service could deliver</Eyebrow><h2>Completed work your finance team can inspect.</h2><p>The workflow starts with agreed sources and deterministic business rules. AI could assist with document understanding, while review and validation remain explicit parts of delivery.</p></div>
      <div className="output-grid">{outputs.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>
    <section className="section engine-light"><div className="container two-column-copy">
      <div><Eyebrow>Potential scope</Eyebrow><h2>Define the workflow around your records.</h2></div>
      <div><p>A pilot would begin with a bounded sample of invoice and payment records, documented matching rules and an agreed review path. Before work starts, both sides would define approved sources, data handling, exception ownership and acceptance criteria.</p><p>The public demo uses synthetic data and fixed rules only. It does not connect to accounting software or prove production accuracy.</p><Link className="arrow-link" href="/technology">See the proposed Zest Engine architecture <span aria-hidden="true">↗</span></Link></div>
    </div></section>
    <section className="section"><div className="container metric-section">
      <div className="section-heading"><Eyebrow>What a pilot should measure</Eyebrow><h2>Start a baseline before making a promise.</h2><p>These are measures to collect with a customer. No performance data is available yet.</p></div>
      <MetricGrid metrics={operationalMetrics} />
    </div></section>
    <section className="section"><div className="container split-cta"><div><Eyebrow>Scope a controlled pilot</Eyebrow><h2>Start with one queue and a clear definition of done.</h2></div><div><p>Share the monthly workload, current exception process and the systems involved. Do not send customer records or credentials through the enquiry form.</p><ButtonLink href="/contact" variant="dark">Work with us</ButtonLink></div></div></section>
  </>;
}
