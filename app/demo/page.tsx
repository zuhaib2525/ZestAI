import Link from "next/link";
import { ReconciliationDemo } from "@/components/reconciliation-demo";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Illustrative Invoice-to-Payment Matching Example",
  "Explore illustrative supplier payment matching records, exception routing and reporting. This example is not customer data or a production outcome.",
  "/demo",
);

export default function DemoPage() {
  return <>
    <header className="content-hero content-hero-compact">
      <div className="container content-hero-inner">
        <Eyebrow light>Illustrative supplier payment workflow</Eyebrow>
        <h1>See the work move<br /><em>from records to resolution.</em></h1>
        <p>Explore sample invoice-to-payment matching, exception review and reporting. The records and counts are illustrative; each pilot uses approved customer sources and agreed review rules.</p>
        <div className="content-hero-actions"><ButtonLink href="#reconciliation-sample" variant="lime">Explore the example</ButtonLink><ButtonLink href="/contact?service=supplier-reconciliation" variant="outline">Discuss Your Operations</ButtonLink></div>
      </div>
    </header>
    <section className="section demo-page-section" id="reconciliation-sample"><div className="container"><ReconciliationDemo /></div></section>
    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Supplier and payment reconciliation</Eyebrow><h2>Make unmatched balances easier to investigate.</h2></div><div><p>This illustrative workflow shows a slice of the work. A pilot can be scoped around supplier statements, payment matching, credit notes, outstanding balance investigations and reporting.</p><Link className="arrow-link" href="/solutions/supplier-payment-reconciliation">Explore supplier reconciliation <span aria-hidden="true">↗</span></Link><ButtonLink href="/contact?service=supplier-reconciliation" variant="dark">Request a Pilot</ButtonLink></div></div></section>
  </>;
}
