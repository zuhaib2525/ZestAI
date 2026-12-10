import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "How ZestAI Managed Services Work",
  "See how ZestAI scopes, runs, reviews and reports recurring AI-native operations for finance, freight, security and qualified tax teams.",
  "/how-it-works",
);

const steps = [
  ["01", "Define the queue", "Map the recurring tasks, work volume, source systems, exceptions and people responsible for decisions."],
  ["02", "Agree how it runs", "Set access, security, service levels, review owners, hand-offs, cadence and definition of completion."],
  ["03", "Run it each cycle", "ZestAI uses AI-assisted workflows, business rules and operations staff to carry out the agreed work."],
  ["04", "Resolve exceptions", "Qualified reviewers handle items that need judgement. Every outcome has an owner and a clear next step."],
  ["05", "Return completed work", "Receive updated records, supporting evidence and an operating report on the agreed schedule."],
];

export default function HowItWorksPage() {
  return <>
    <header className="content-hero content-hero-compact"><div className="container content-hero-inner">
      <Eyebrow light>Managed service delivery</Eyebrow><h1>One partner.<br /><em>From intake to done.</em></h1>
      <p>ZestAI takes responsibility for a recurring workflow and returns the work, exception decisions and reporting your team has agreed to receive.</p>
      <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Talk through your queue</ButtonLink><ButtonLink href="/demo" variant="outline">See an example</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container"><div className="process-list">
      {steps.map(([number, title, description]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{description}</p></div><span className="process-arrow" aria-hidden="true">↗</span></article>)}
    </div></div></section>
    <section className="section engine-light"><div className="container service-operating-model">
      <div><Eyebrow>Service structure</Eyebrow><h2>Recurring fees for recurring work.</h2></div>
      <div><p>Fees are structured around agreed monthly volume, workflow complexity, review responsibilities and service levels. Your team gets a consistent operating cadence and a defined route for exceptions.</p><p>Before work begins, both sides agree the approved records and systems, access boundaries, data handling, customer communication rules and acceptance process.</p><Link className="arrow-link" href="/solutions">Review our service lines <span aria-hidden="true">↗</span></Link></div>
    </div></section>
    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Start with a clear queue</Eyebrow><h2>Tell us what comes in and what must come back.</h2></div><div><p>Share the workload, systems, exception types and report your team needs. Keep credentials, customer records and sensitive documents out of the public enquiry form.</p><ButtonLink href="/contact" variant="dark">Discuss the workflow</ButtonLink></div></div></section>
  </>;
}
