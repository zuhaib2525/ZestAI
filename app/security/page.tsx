import Link from "next/link";
import { Eyebrow } from "@/components/ui";
import { securitySections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Security & Data Handling", "How ZestAI scopes data handling, access, human approvals and audit records for managed operations.", "/security");

const safeguards = [
  ["Data handling", "Agree which records are needed, where they can be processed and how long they are retained before work begins."],
  ["Access controls", "Limit access to authorised people and the systems needed for the agreed workflow."],
  ["Confidentiality", "Set confidentiality requirements and approved sharing channels during engagement scoping."],
  ["Human approvals", "Route exceptions for review. Payment authorisation and ledger changes remain with your designated approvers."],
  ["Audit records", "Define the source references, review notes and decision history required for verified delivery."],
  ["Incident response", "Agree escalation contacts and incident notification procedures before exchanging production data."],
];

export default function SecurityPage() {
  return <>
    <section className="premium-page-intro"><div className="container">
      <Eyebrow>Trust and security</Eyebrow><h1>Clear controls for <em>every workflow.</em></h1>
      <p>Before processing begins, we agree how data is handled, who can access it and which decisions require human approval.</p>
    </div></section>
    <section className="section"><div className="container">
      <div className="security-grid">{safeguards.map(([title, copy]) => <article key={title}><h2>{title}</h2><p>{copy}</p></article>)}</div>
      <p className="security-links"><Link className="premium-text-link" href="/data-processing">Data processing information ↗</Link> · <Link className="premium-text-link" href="/privacy">Privacy notice ↗</Link></p>
    </div></section>
    <section className="section"><div className="container body-copy">
      <Eyebrow>Responsible disclosure</Eyebrow>
      {securitySections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
      </section>)}
    </div></section>
  </>;
}
