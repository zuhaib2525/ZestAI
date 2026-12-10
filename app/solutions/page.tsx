import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "AI-Native Financial Operations for Global Supply Chains",
  "Explore ZestAI's three connected pilot services: freight invoice auditing and cost recovery, accounts payable exception management, and supplier and payment reconciliation.",
  "/solutions",
);

const services = [
  { number: "01", category: "FLAGSHIP · FREIGHT OPERATIONS", title: "Freight Invoice Auditing and Cost Recovery", description: "Validate freight rates, detect duplicate charges, verify surcharges, investigate discrepancies, manage authorized carrier disputes and track credits.", href: "/solutions/freight-invoice-audit", output: "Validated bills · evidence-backed exceptions · recovery status" },
  { number: "02", category: "ACCOUNTS PAYABLE", title: "Accounts Payable Exception Management", description: "Validate invoices, match purchase orders and delivery records, resolve supplier billing discrepancies and prepare approval-ready documentation.", href: "/solutions/accounts-payable-exception-management", output: "Validated invoices · investigated exceptions · approval packets" },
  { number: "03", category: "SUPPLIER FINANCE", title: "Supplier and Payment Reconciliation", description: "Reconcile supplier statements and payments, track credit notes, investigate outstanding balances and report financial exceptions.", href: "/solutions/supplier-payment-reconciliation", output: "Matched payments · tracked credits · balance investigations" },
];

export default function SolutionsPage() {
  return <>
    <header className="content-hero">
      <div className="container content-hero-inner">
        <Eyebrow light>AI-native financial operations for global supply chains</Eyebrow>
        <h1>Complex operations.<br /><em>Verified outcomes.</em></h1>
        <p>We execute critical financial and logistics operations through intelligent technology and human expertise. From freight invoice auditing to supplier reconciliation, we deliver completed work rather than another software tool.</p>
        <div className="content-hero-actions"><ButtonLink href="/contact?service=freight-audit" variant="lime">Request a Pilot</ButtonLink><ButtonLink href="/contact?service=freight-audit" variant="outline">Discuss Your Operations</ButtonLink></div>
      </div>
    </header>

    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Three connected pilot services</Eyebrow><h2>Start with freight. Extend across finance.</h2><p>Each service is a scoped managed workflow with clear inputs, deliverables, review ownership and boundaries. New engagements are evaluated as pilots.</p></div>
      <div className="service-lines-grid service-lines-grid-index">{services.map((service) => <article className="service-line-card" key={service.number}>
        <div className="service-line-head"><span>{service.number}</span><small>{service.category}</small></div>
        <h2>{service.title}</h2><p>{service.description}</p>
        <div className="service-line-output"><span>DELIVERY OUTPUT</span><strong>{service.output}</strong></div>
        <Link className="arrow-link" href={service.href}>View service details <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
      <div className="specialist-service-note"><div><Eyebrow>Architecture status</Eyebrow><h3>Shared execution technology is in development.</h3><p>These workflows share recurring patterns in validation, investigation, evidence and reporting. ZestAI is developing reusable AI-native execution components around those patterns; each pilot is scoped to the tools and review path confirmed with the customer.</p></div><Link className="arrow-link" href="/technology">See the operating approach <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section engine-light"><div className="container service-operating-model">
      <div><Eyebrow>Designed for supply-chain finance</Eyebrow><h2>Built around the records that move goods and money.</h2></div>
      <div><p>Designed for importers, exporters, wholesalers, distributors, manufacturers and logistics-intensive businesses with recurring freight and supplier-finance work.</p><p>Initial target markets include the United States, United Kingdom, UAE, Canada, Australia and Switzerland. Service scope, local requirements, data readiness and delivery availability are confirmed for each pilot.</p><Link className="arrow-link" href="/industries">See the teams and markets <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Bring a recurring queue</Eyebrow><h2>Start with one workflow and an agreed baseline.</h2></div><div><p>Tell us what arrives, where exceptions build up and which outputs your team needs. Pilot scope and customer approval boundaries are agreed before work begins.</p><ButtonLink href="/contact?service=freight-audit" variant="dark">Request a Pilot</ButtonLink></div></div></section>
  </>;
}
