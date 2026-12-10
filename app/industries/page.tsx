import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Supply Chain and Financial Operations | ZestAI",
  "ZestAI's pilot services are designed for importers, exporters, wholesalers, distributors, manufacturers and logistics-intensive businesses in six initial markets.",
  "/industries",
);

const teams = [
  ["IMPORTERS AND EXPORTERS", "Trade and logistics finance", "Connect freight invoices, shipment records, agreed rates and carrier dispute ownership in one recurring audit workflow."],
  ["WHOLESALERS AND DISTRIBUTORS", "High-volume supplier operations", "Validate supplier invoices against purchase orders and delivery records, then route documented exceptions to the right approver."],
  ["MANUFACTURERS", "Procurement and accounts payable", "Investigate supplier billing differences and return approval-ready evidence without moving payment authority from your team."],
  ["LOGISTICS-INTENSIVE BUSINESSES", "Finance teams across the supply chain", "Reconcile supplier statements, payment records and credit notes while keeping open balances and next actions visible."],
];

const markets = ["United States", "United Kingdom", "United Arab Emirates", "Canada", "Australia", "Switzerland"];

export default function IndustriesPage() {
  return <>
    <header className="content-hero content-hero-compact"><div className="container content-hero-inner">
      <Eyebrow light>Initial customer focus</Eyebrow><h1>Financial operations<br /><em>inside global supply chains.</em></h1>
      <p>Designed for importers, exporters, wholesalers, distributors, manufacturers and logistics-intensive businesses with recurring freight and supplier-finance work.</p>
      <div className="content-hero-actions"><ButtonLink href="/solutions" variant="lime">Explore the three services</ButtonLink><ButtonLink href="/contact?service=freight-audit" variant="outline">Discuss Your Operations</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Teams and workflows</Eyebrow><h2>Built around the records that connect goods and money.</h2><p>These are target customer profiles, not claims of current customer coverage. Each service starts with a scoped pilot and confirmed data readiness.</p></div>
      <div className="service-audience-grid">{teams.map(([label, title, copy], index) => <article key={label}><span>0{index + 1} / {label}</span><h2>{title}</h2><p>{copy}</p><Link className="arrow-link" href="/solutions">View services <span aria-hidden="true">↗</span></Link></article>)}</div>
    </div></section>
    <section className="section engine-light"><div className="container service-operating-model">
      <div><Eyebrow>Initial target markets</Eyebrow><h2>International by design. Scoped market by market.</h2></div>
      <div><p>Initial target markets are:</p><ul className="market-list">{markets.map((market) => <li key={market}>{market}</li>)}</ul><p>Local service availability, data handling, customer authorization and applicable operating requirements are confirmed before a pilot begins.</p></div>
    </div></section>
  </>;
}
