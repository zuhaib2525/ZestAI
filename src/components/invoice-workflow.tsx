import Link from "next/link";
import { Eyebrow } from "@/components/ui";

const steps = [
  ["Receive", "Collect approved invoices and supporting records."],
  ["Extract", "Capture supplier, amount, tax, dates and references."],
  ["Validate", "Check fields and agreed business rules against source records."],
  ["Match", "Compare invoices with purchase orders, statements and payments where available."],
  ["Review", "Flag discrepancies and send exceptions to the responsible reviewer."],
  ["Deliver", "Return verified records, match status and an audit trail of decisions."],
] as const;

export function InvoiceWorkflow() {
  return <section className="section invoice-section" id="invoice-workflow"><div className="container">
    <div className="premium-section-heading"><div><Eyebrow>Financial operations</Eyebrow><h2>From invoice to verified result.</h2></div>
      <p>We manage the agreed queue from intake through matching and exception review. Your team retains approval of payments and ledger changes.</p>
    </div>
    <ol className="invoice-steps">
      {steps.map(([title, copy], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}
    </ol>
    <Link className="premium-text-link" href="/solutions/invoice-processing">Explore invoice processing and reconciliation ↗</Link>
  </div></section>;
}

export function PilotOffer() {
  return <section className="section pilot-section" id="pilot"><div className="container pilot-panel">
    <div><Eyebrow>Start with one workflow</Eyebrow><h2>Invoice reconciliation pilot.</h2>
      <p>Choose one invoice queue and an agreed period. We define the inputs, matching rules, review ownership and acceptance criteria together.</p>
      <Link className="button button-dark" href="/contact?service=invoice-reconciliation">Discuss a pilot ↗</Link>
    </div>
    <div className="pilot-measures"><h3>What you receive</h3>
      <ul><li>Matched records and documented exceptions</li><li>Review notes with source references</li><li>Results against agreed measures for time, cost and quality</li></ul>
    </div>
  </div></section>;
}
