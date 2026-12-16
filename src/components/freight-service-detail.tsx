import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";

export function FreightServiceDetail({ title, description, steps, outputs }: {
  title: string;
  description: string;
  steps: readonly (readonly [string, string])[];
  outputs: readonly string[];
}) {
  return <>
    <section className="premium-page-intro"><div className="container">
      <Eyebrow>Freight financial controls</Eyebrow><h1>{title}</h1><p>{description}</p>
      <div className="premium-actions"><ButtonLink href="/contact?service=freight-audit">Discuss a pilot</ButtonLink></div>
    </div></section>
    <section className="section invoice-section"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>Delivery workflow</Eyebrow><h2>From source to resolution.</h2></div></div>
      <ol className="invoice-steps">{steps.map(([name, copy], index) => <li key={name}><span>0{index + 1}</span><h3>{name}</h3><p>{copy}</p></li>)}</ol>
    </div></section>
    <section className="section"><div className="container premium-oversight">
      <div><Eyebrow>Verified deliverables</Eyebrow><h2>What your team receives.</h2></div>
      <div><ul>{outputs.map((output) => <li key={output}>{output}</li>)}</ul><p>Human reviewers investigate exceptions. Your team controls financial approvals.</p>
      <Link className="premium-text-link" href="/solutions">Explore all freight services ↗</Link></div>
    </div></section>
  </>;
}
