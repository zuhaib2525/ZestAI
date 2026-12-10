import { ReconciliationDemo } from "@/components/reconciliation-demo";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Invoice Reconciliation Demo",
  "Try a public prototype that reconciles synthetic invoices and payment records with deterministic rules, routes exceptions, explains decisions and exports a report.",
  "/demo",
);

export default function DemoPage() {
  return <>
    <header className="content-hero content-hero-compact">
      <div className="container content-hero-inner">
        <Eyebrow light>Interactive sample · no sign-in</Eyebrow>
        <h1>See how a service<br /><em>could handle the work.</em></h1>
        <p>This working prototype uses fixed synthetic records and deterministic rules to demonstrate invoice matching and exception review. It does not use AI or connect to a live system.</p>
        <div className="content-hero-actions"><ButtonLink href="#reconciliation-sample" variant="lime">Run the sample</ButtonLink><ButtonLink href="/solutions/invoice-reconciliation" variant="outline">Proposed service scope</ButtonLink></div>
      </div>
    </header>
    <section className="section demo-page-section" id="reconciliation-sample"><div className="container"><ReconciliationDemo /></div></section>
    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Prototype boundary</Eyebrow><h2>Useful to inspect. Not a production claim.</h2></div><div><p>The sample shows matching decisions, exception routing, and a downloadable report. It does not show document extraction, an AI agent, accounting integrations, customer data, operating history or measured accuracy.</p><ButtonLink href="/contact" variant="dark">Discuss a scoped pilot</ButtonLink></div></div></section>
  </>;
}
