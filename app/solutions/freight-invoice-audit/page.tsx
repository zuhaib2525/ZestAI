import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Freight Invoice Auditing Services",
  "ZestAI audits freight bills against shipment records, agreed rates and accessorial charges, then returns documented exceptions and dispute evidence.",
  "/solutions/freight-invoice-audit",
);

const checks = [
  ["Rate and contract", "Compare billed rates with the agreed lane, service and contract terms."],
  ["Shipment details", "Check billed quantities, weights, dates and shipment references against the source records."],
  ["Accessorial charges", "Review extra fees against the documented conditions and customer rules."],
  ["Duplicates and exceptions", "Find repeated charges and assemble the source details needed for investigation."],
];

export default function FreightInvoiceAuditPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Freight operations · recurring audit</Eyebrow><h1>Find the charges<br /><em>that don’t belong.</em></h1>
      <p>ZestAI reviews freight invoices against shipment records, rate agreements and billing rules. Your team receives documented exceptions, supporting evidence and a clear disposition queue.</p>
      <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Discuss freight invoice auditing</ButtonLink><ButtonLink href="/solutions" variant="outline">Explore all services</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>What the audit covers</Eyebrow><h2>Review the bill against the move.</h2><p>The audit follows the customer’s contracted rates, source records and approval rules. Potential discrepancies are documented for review.</p></div>
      <div className="service-check-grid">{checks.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>
    <section className="section engine-light"><div className="container service-detail-grid">
      <article><Eyebrow>What comes back</Eyebrow><h2>A bill-by-bill record your team can act on.</h2><ul><li>Audit result and rule reference for each billed line</li><li>Potential overcharge and duplicate-charge queue</li><li>Supporting contract, shipment and invoice references</li><li>Review status and next action</li><li>Recurring exception and dispute report</li></ul></article>
      <aside className="service-detail-panel"><span>BUILT AROUND YOUR RECORDS</span><h3>Rate cards · shipment files · invoices</h3><p>Start with the approved records and the rules your logistics and finance teams use today.</p><small>Customer review determines whether an exception proceeds to a carrier dispute.</small></aside>
    </div></section>
    <section className="section"><div className="container split-cta"><div><Eyebrow>Freight cost operations</Eyebrow><h2>Put recurring bill review on a schedule.</h2></div><div><p>Tell us how freight invoices arrive, where rate and shipment data live, and who owns dispute decisions.</p><ButtonLink href="/contact" variant="dark">Scope a freight audit</ButtonLink></div></div></section>
  </>;
}
