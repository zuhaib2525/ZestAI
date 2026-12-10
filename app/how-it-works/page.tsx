import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "How an AI-Native Service Pilot Would Work",
  "See how ZestAI proposes to scope, run, review and measure a bounded business-operations pilot before expanding the workflow.",
  "/how-it-works",
);

const steps = [
  ["01", "Map the work", "Review the workflow, inputs, exceptions, current tools and the people accountable for the result."],
  ["02", "Agree the boundary", "Define permitted data, measurable deliverables, matching rules, exception paths and acceptance criteria."],
  ["03", "Run a small sample", "Test on an approved, bounded set of work and compare the proposed process with the existing baseline."],
  ["04", "Review every exception", "Validate outputs against agreed ground truth. Escalate uncertainty and record corrections."],
  ["05", "Decide with evidence", "Share the report, effort and quality measures. Expand only if the customer accepts the results and operating model."],
];

export default function HowItWorksPage() {
  return <>
    <header className="content-hero content-hero-compact"><div className="container content-hero-inner">
      <Eyebrow light>Scoped service delivery</Eyebrow><h1>A small pilot.<br /><em>A clear definition of done.</em></h1>
      <p>We propose to begin with one repeated workflow, agree how quality will be checked, and deliver the work with a visible path for exceptions.</p>
      <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Explore a pilot</ButtonLink><ButtonLink href="/demo" variant="outline">See the sample</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container"><div className="process-list">
      {steps.map(([number, title, description]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{description}</p></div><span className="process-arrow" aria-hidden="true">↗</span></article>)}
    </div></div></section>
    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Measures before claims</Eyebrow><h2>Track work as it moves through the service.</h2></div><div><p>A pilot could record cost per completed task, turnaround time, verified accuracy, exception rate, reviewer minutes, customer acceptance and retention. Results should be reported only after measurement.</p><Link className="arrow-link" href="/solutions/invoice-reconciliation">Review the proposed first workflow <span aria-hidden="true">↗</span></Link></div></div></section>
  </>;
}
