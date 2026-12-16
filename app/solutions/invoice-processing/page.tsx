import { InvoiceWorkflow, PilotOffer } from "@/components/invoice-workflow";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Invoice Processing & Reconciliation | ZestAI", "Managed invoice processing, auditing, payment matching and exception review with accountable delivery.", "/solutions/invoice-processing");

export default function InvoiceProcessingPage() {
  return <>
    <section className="premium-page-intro"><div className="container">
      <Eyebrow>Financial operations</Eyebrow>
      <h1>Invoice processing and <em>reconciliation.</em></h1>
      <p>ZestAI manages the agreed invoice queue, from extracting source data to matching payments and resolving exceptions with human review.</p>
      <div className="premium-actions"><ButtonLink href="/contact?service=invoice-reconciliation" variant="dark">Discuss an invoice pilot</ButtonLink></div>
    </div></section>
    <InvoiceWorkflow />
    <section className="section"><div className="container premium-oversight">
      <div><Eyebrow>Verified delivery</Eyebrow><h2>Clear results for your finance team.</h2></div>
      <p>Receive matched records, source references and a queue of exceptions with review notes. We agree acceptance criteria with your team and keep payment authorisation and ledger changes under your control.</p>
    </div></section>
    <PilotOffer />
  </>;
}
