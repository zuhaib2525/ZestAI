import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "AI-Native Finance, Freight and Compliance Operations",
  "Explore ZestAI managed services for invoice reconciliation, receivables follow-up, freight invoice auditing, security compliance and tax-firm operations.",
  "/solutions",
);

const services = [
  { number: "01", category: "FINANCE OPERATIONS", title: "Invoice reconciliation and receivables", description: "Match supplier invoices and payments, investigate discrepancies, track incoming cash and coordinate approved overdue-invoice follow-ups.", href: "/solutions/invoice-reconciliation", output: "Reconciled records · exception queue · aging report" },
  { number: "02", category: "FREIGHT OPERATIONS", title: "Freight invoice auditing", description: "Audit bills against shipment records and agreed rates. Identify duplicate charges and document billing exceptions.", href: "/solutions/freight-invoice-audit", output: "Audited bills · charge exceptions · dispute evidence" },
  { number: "03", category: "SECURITY COMPLIANCE", title: "Questionnaires and evidence", description: "Complete customer questionnaires from approved evidence and keep recurring security requests organized for review.", href: "/solutions/security-compliance-operations", output: "Completed responses · evidence register · review queue" },
];

export default function SolutionsPage() {
  return <>
    <header className="content-hero">
      <div className="container content-hero-inner">
        <Eyebrow light>AI-native managed services</Eyebrow>
        <h1>Give us the work.<br /><em>Get the outcome.</em></h1>
        <p>ZestAI takes ownership of recurring operational workflows across finance, freight, security compliance and specialist tax-firm support. AI moves the work forward; people review exceptions and stand behind delivery.</p>
        <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Discuss your operation</ButtonLink><ButtonLink href="/demo" variant="outline">Explore a workflow example</ButtonLink></div>
      </div>
    </header>

    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Focused service lines</Eyebrow><h2>Defined work. Recurring delivery.</h2><p>Each service has a clear operating boundary, an accountable review path and an output your team can use.</p></div>
      <div className="service-lines-grid service-lines-grid-index">{services.map((service) => <article className="service-line-card" key={service.number}>
        <div className="service-line-head"><span>{service.number}</span><small>{service.category}</small></div>
        <h2>{service.title}</h2><p>{service.description}</p>
        <div className="service-line-output"><span>DELIVERY OUTPUT</span><strong>{service.output}</strong></div>
        <Link className="arrow-link" href={service.href}>View service details <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
      <div className="specialist-service-note"><div><Eyebrow>Additional specialist support</Eyebrow><h3>Tax preparation operations for qualified firms</h3><p>Document organization, workpaper preparation and workflow administration under a qualified tax professional’s direction.</p></div><Link className="arrow-link" href="/solutions/tax-operations">Explore tax-firm support <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section engine-light"><div className="container service-operating-model">
      <div><Eyebrow>One operating model</Eyebrow><h2>Recurring service, delivered from India.</h2></div>
      <div><p>Based in Mumbai, ZestAI works with international businesses and specialist firms that need dependable capacity for recurring operational work.</p><p>Monthly scope, approved systems, data access, reviewer responsibilities and service levels are agreed with each client. Fees are structured around recurring workload and defined outcomes.</p><Link className="arrow-link" href="/how-it-works">See how delivery works <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Bring a recurring queue</Eyebrow><h2>Start with work your team already has to do.</h2></div><div><p>Tell us what arrives each month, where exceptions build up and what a complete result looks like to your team.</p><ButtonLink href="/contact" variant="dark">Talk with ZestAI</ButtonLink></div></div></section>
  </>;
}
