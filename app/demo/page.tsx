import Link from "next/link";
import { ReconciliationDemo } from "@/components/reconciliation-demo";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Invoice Reconciliation Workflow Example",
  "Explore an invoice-to-payment workflow example from ZestAI: matching records, routing discrepancies for review and exporting a clear report.",
  "/demo",
);

export default function DemoPage() {
  return <>
    <header className="content-hero content-hero-compact">
      <div className="container content-hero-inner">
        <Eyebrow light>Interactive workflow example</Eyebrow>
        <h1>See the work move<br /><em>from records to resolution.</em></h1>
        <p>Explore the invoice matching, exception review and reporting steps finance teams need each month. The example shows how a completed service keeps its reasoning visible to the people who own the result.</p>
        <div className="content-hero-actions"><ButtonLink href="#reconciliation-sample" variant="lime">Explore the workflow</ButtonLink><ButtonLink href="/contact" variant="outline">Discuss your operation</ButtonLink></div>
      </div>
    </header>
    <section className="section demo-page-section" id="reconciliation-sample"><div className="container"><ReconciliationDemo /></div></section>
    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Monthly finance operations</Eyebrow><h2>Your team receives the completed queue.</h2></div><div><p>Our service matches records, investigates exceptions and returns a reviewed report around your sources, rules and cadence.</p><Link className="arrow-link" href="/solutions/invoice-reconciliation">Explore invoice reconciliation <span aria-hidden="true">↗</span></Link><ButtonLink href="/contact" variant="dark">Talk with ZestAI</ButtonLink></div></div></section>
  </>;
}
