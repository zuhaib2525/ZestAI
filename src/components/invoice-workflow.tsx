import Link from "next/link";
import { Eyebrow } from "@/components/ui";

const steps = [
  ["Collect", "Receive freight invoices, shipment records, proof of delivery and approved rate cards."],
  ["Extract", "Capture shipment references, lanes, billed amounts, taxes and charge lines."],
  ["Validate", "Check rates, fuel surcharges and accessorial fees against contract terms."],
  ["Match", "Link invoices to shipments and payments, and identify duplicates or overcharges."],
  ["Review", "Investigate discrepancies with human reviewers and document the supporting evidence."],
  ["Deliver", "Return verified invoices, reconciled payments and an exception register with next actions."],
] as const;

export function InvoiceWorkflow() {
  return <section className="section invoice-section" id="invoice-workflow"><div className="container">
    <div className="premium-section-heading"><div><Eyebrow>How it works</Eyebrow><h2>From shipment to verified charge.</h2></div>
      <p>We manage the agreed freight audit queue from source records through exception review. Your team retains approval of payments and ledger changes.</p>
    </div>
    <ol className="invoice-steps">
      {steps.map(([title, copy], index) => <li key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}
    </ol>
    <Link className="premium-text-link" href="/solutions/freight-invoice-audit">Explore freight invoice auditing ↗</Link>
  </div></section>;
}

export function PilotOffer() {
  return <section className="section pilot-section" id="pilot"><div className="container pilot-panel">
    <div><Eyebrow>Start with one workflow</Eyebrow><h2>Freight audit pilot.</h2>
      <p>Choose one carrier, lane or invoice queue. We agree the source records, rate rules, review ownership and acceptance criteria together.</p>
      <Link className="button button-dark" href="/contact?service=freight-audit">Discuss a pilot ↗</Link>
    </div>
    <div className="pilot-measures"><h3>What you receive</h3>
      <ul><li>Validated charges and matched shipment records</li><li>Evidence for duplicates, rate differences and overcharges</li><li>Reconciliation and exception reports against agreed measures</li></ul>
    </div>
  </div></section>;
}
