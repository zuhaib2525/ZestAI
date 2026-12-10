import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Managed Invoice Reconciliation Services",
  "ZestAI manages recurring invoice-to-payment reconciliation, investigates discrepancies and returns reviewed finance reports to business teams.",
  "/solutions/invoice-reconciliation",
);

const steps = [
  ["01", "Collect the records", "Work from the invoice and payment sources your finance team approves."],
  ["02", "Match and investigate", "Compare key fields, flag duplicates and differences, and trace each result to its source."],
  ["03", "Resolve the queue", "Route unclear or disputed items to the agreed reviewer and track the resolution."],
  ["04", "Return the month", "Deliver updated records, an exception summary and a report your team can use."],
];

export default function InvoiceReconciliationPage() {
  return <>
    <header className="content-hero">
      <div className="container content-hero-inner">
        <Eyebrow light>Finance operations · monthly service</Eyebrow>
        <h1>Reconciliation work,<br /><em>carried through to done.</em></h1>
        <p>ZestAI manages invoice and payment reconciliation for finance teams. We match records, investigate discrepancies, route exceptions and return a reviewed report on the cadence your operation needs.</p>
        <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Discuss monthly reconciliation</ButtonLink><ButtonLink href="/demo" variant="outline">See an example workflow</ButtonLink></div>
      </div>
    </header>

    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Two finance workflows</Eyebrow><h2>Accounts payable and receivables, handled as distinct queues.</h2><p>Each workflow has its own sources, owners and definition of completion. ZestAI agrees the scope with your team, then manages the recurring queue.</p></div>
      <div className="service-pair-grid">
        <article><span>01 / ACCOUNTS PAYABLE</span><h3>Invoice-to-payment reconciliation</h3><ul><li>Capture and check invoice details</li><li>Match invoices to payment records</li><li>Investigate amount and reference differences</li><li>Flag duplicates and missing records</li><li>Return an exception queue and reconciliation report</li></ul></article>
        <article><span>02 / ACCOUNTS RECEIVABLE</span><h3>Receivables follow-up</h3><ul><li>Track open and overdue invoices</li><li>Match incoming payments to customer accounts</li><li>Investigate unapplied payments and short-pays</li><li>Prepare approved follow-up actions</li><li>Return a current aging and follow-up report</li></ul><Link className="arrow-link" href="/solutions/receivables-operations">See receivables operations <span aria-hidden="true">↗</span></Link></article>
      </div>
    </div></section>

    <section className="section engine-light"><div className="container">
      <div className="section-heading"><Eyebrow>Monthly service delivery</Eyebrow><h2>One queue. A named review path. A clear report.</h2><p>The service combines AI-assisted processing, agreed matching rules and human review for the cases that need judgement.</p></div>
      <div className="home-steps">{steps.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>

    <section className="section"><div className="container split-cta"><div><Eyebrow>What to share</Eyebrow><h2>Start with the queue, not a long specification.</h2></div><div><p>Tell us the monthly volume, record sources, exception types, finance owner and the report your team needs. We agree data access and review responsibilities before work begins.</p><ButtonLink href="/contact" variant="dark">Scope your workflow</ButtonLink></div></div></section>
  </>;
}
