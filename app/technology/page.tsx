import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("AI and Human Review for Freight Finance", "See how ZestAI combines AI document processing, rate checks and human review for freight financial controls.", "/technology");

const layers = [
  ["01", "Source records", "Collect approved invoices, shipment records, rate cards and payment details with agreed access controls."],
  ["02", "AI-assisted validation", "Extract charge lines and references, then compare rates and rules against the approved contracts."],
  ["03", "Exception investigation", "Flag duplicates, mismatches and unusual charges. Reviewers trace differences to source evidence."],
  ["04", "Verified delivery", "Return matched records, review notes and an exception register. Your team controls financial approvals."],
];

export default function TechnologyPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Our delivery model</Eyebrow><h1>AI execution.<br /><em>Human financial oversight.</em></h1>
      <p>We combine automated document checks with human investigation to deliver traceable freight financial controls.</p>
      <div className="content-hero-actions"><ButtonLink href="/solutions" variant="lime">Explore services</ButtonLink><ButtonLink href="/contact?service=freight-audit" variant="outline">Discuss a pilot</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Operating workflow</Eyebrow><h2>From records to verified results.</h2></div>
      <div className="process-list">{layers.map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{copy}</p></div><span className="process-arrow" aria-hidden="true">↗</span></article>)}</div>
    </div></section>
    <section className="section engine-light"><div className="container premium-oversight">
      <div><Eyebrow>Control and accountability</Eyebrow><h2>Every exception has a next action.</h2></div>
      <p>We agree the validation rules, review responsibilities and reporting cadence before delivery. Payment authorisation and ledger changes remain with your designated approvers.</p>
    </div></section>
  </>;
}
