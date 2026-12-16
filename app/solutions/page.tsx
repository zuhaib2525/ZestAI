import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Freight Financial Operations", "Managed freight invoice auditing, rate validation, shipment matching and payment reconciliation.", "/solutions");

const services = [
  ["01", "Freight invoice auditing", "Check billed charges, surcharges and duplicate lines against shipment records and agreed rates.", "/solutions/freight-invoice-audit"],
  ["02", "Rate and contract validation", "Validate lanes, rate cards, fuel adjustments and accessorial charges against contracted terms.", "/solutions/rate-validation"],
  ["03", "Shipment and invoice matching", "Connect shipment references, delivery evidence and invoice lines to identify mismatches.", "/solutions/shipment-matching"],
  ["04", "Freight payment reconciliation", "Match approved invoices to payments and credits, with unresolved balances tracked for review.", "/solutions/supplier-payment-reconciliation"],
];

export default function SolutionsPage() {
  return <>
    <section className="premium-page-intro"><div className="container">
      <Eyebrow>Freight financial controls</Eyebrow><h1>Every charge, <em>accounted for.</em></h1>
      <p>Managed financial operations for freight and logistics businesses, from invoice intake to verified reconciliation.</p>
    </div></section>
    <section className="section"><div className="container operations-offer-grid freight-services">
      {services.map(([number, title, copy, href]) => <article key={number} className={number === "01" ? "primary-offer" : undefined}>
        <span className="premium-overline">Service {number}</span><h2>{title}</h2><p>{copy}</p>
        <Link className="premium-text-link" href={href}>Explore service ↗</Link>
      </article>)}
    </div></section>
    <section className="premium-cta"><div className="container"><div><Eyebrow>Start with one workflow</Eyebrow><h2>Discuss a freight audit pilot.</h2></div><ButtonLink href="/contact?service=freight-audit">Discuss your operation</ButtonLink></div></section>
  </>;
}
