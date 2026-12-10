import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Finance, Freight and Compliance Operations | ZestAI",
  "Explore the business teams ZestAI supports with AI-native finance operations, freight invoice auditing, security compliance and tax-firm workflow services.",
  "/industries",
);

const teams = [
  ["FINANCE LEADERS", "Controllers, AP and AR teams", "Hand recurring invoice reconciliation, payment matching, receivables follow-up and finance reporting to one managed operations partner."],
  ["LOGISTICS OPERATORS", "Freight and transportation teams", "Review freight bills against shipments, rate agreements and accessorial terms, with documented exceptions for the team that owns carrier decisions."],
  ["SECURITY TEAMS", "Security and compliance owners", "Keep customer questionnaires, approved evidence and recurring requests organized, with qualified review for security statements."],
  ["TAX FIRMS", "Qualified tax professionals", "Add document and workpaper preparation capacity under the firm’s professional direction and approved client-data process."],
];

export default function IndustriesPage() {
  return <>
    <header className="content-hero content-hero-compact"><div className="container content-hero-inner">
      <Eyebrow light>Teams we support</Eyebrow><h1>Recurring operations,<br /><em>handled by people who own them.</em></h1>
      <p>ZestAI works with finance, freight, security and qualified tax teams that need dependable capacity for defined operational queues.</p>
      <div className="content-hero-actions"><ButtonLink href="/solutions" variant="lime">Explore service lines</ButtonLink><ButtonLink href="/contact" variant="outline">Discuss your workflow</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container">
      <div className="service-audience-grid">{teams.map(([label, title, copy], index) => <article key={label}><span>0{index + 1} / {label}</span><h2>{title}</h2><p>{copy}</p><Link className="arrow-link" href="/solutions">View services <span aria-hidden="true">↗</span></Link></article>)}</div>
    </div></section>
  </>;
}
