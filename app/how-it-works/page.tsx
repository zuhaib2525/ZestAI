import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "How ZestAI Pilot Services Work",
  "How ZestAI scopes pilots for freight invoice auditing, accounts payable exceptions, and supplier and payment reconciliation.",
  "/how-it-works",
);

const steps = [
  ["01", "Define the pilot queue", "Map the recurring freight or supplier-finance work, volume, source records, exceptions and decision owners."],
  ["02", "Agree boundaries", "Confirm approved sources, data handling, customer authorization, human reviewers and what the pilot will not do."],
  ["03", "Validate the records", "Apply the agreed checks and tools that are ready for the scoped workflow; keep results traceable to source evidence."],
  ["04", "Investigate exceptions", "Document differences, route judgement calls to the named customer reviewer and track the next action."],
  ["05", "Report the completed work", "Return the reviewed queue, open items and agreed measures. Any credits or savings are recorded only when confirmed."],
];

export default function HowItWorksPage() {
  return <>
    <header className="content-hero content-hero-compact"><div className="container content-hero-inner">
      <Eyebrow light>Pilot delivery model</Eyebrow><h1>One defined workflow.<br /><em>Reviewed through to report.</em></h1>
      <p>Each service begins with a scoped pilot. We agree the work, source records, customer decisions, delivery readiness and measurable baseline before the workflow begins.</p>
      <div className="content-hero-actions"><ButtonLink href="/contact?service=freight-audit" variant="lime">Request a Pilot</ButtonLink><ButtonLink href="/demo" variant="outline">View an illustrative example</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container"><div className="process-list">
      {steps.map(([number, title, description]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{description}</p></div><span className="process-arrow" aria-hidden="true">↗</span></article>)}
    </div></div></section>
    <section className="section engine-light"><div className="container service-operating-model">
      <div><Eyebrow>Service structure</Eyebrow><h2>Recurring scope. Measured delivery.</h2></div>
      <div><p>Commercial scope is built around recurring workload, exception complexity, review responsibilities and reporting cadence. A pilot establishes a baseline for work completed and exception status.</p><p>Before work begins, both sides agree approved records, data access, dispute authorization, customer decisions and acceptance criteria. Savings and recovery are not guaranteed.</p><Link className="arrow-link" href="/solutions">Review the three service lines <span aria-hidden="true">↗</span></Link></div>
    </div></section>
    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Start with a clear queue</Eyebrow><h2>Tell us what comes in and what must come back.</h2></div><div><p>Share the workload, approved records, exception types and report your team needs. Keep credentials, customer records and sensitive documents out of the public enquiry form.</p><ButtonLink href="/contact?service=freight-audit" variant="dark">Discuss Your Operations</ButtonLink></div></div></section>
  </>;
}
