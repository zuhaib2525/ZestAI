import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Company | ZestAI",
  "ZestAI is building AI-native business services that combine intelligent systems and human expertise to execute critical business operations.",
  "/about",
);

const principles = [
  ["Outcomes over tools", "Customers should receive completed work with a clear acceptance process."],
  ["Rules where rules work", "Use explicit business logic for deterministic decisions and make its limits visible."],
  ["People own judgement", "Route uncertainty to a reviewer and preserve a clear path to correct the result."],
  ["Repeatability earns scale", "Turn validated steps into reusable workflows only after they work for customers."],
];

export default function AboutPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Company</Eyebrow><h1>Business services,<br /><em>built around intelligence.</em></h1>
      <p>ZestAI is building AI-native business services that combine intelligent systems and human expertise to execute critical business operations.</p>
      <div className="content-hero-actions"><ButtonLink href="/solutions" variant="lime">Explore the focus</ButtonLink><ButtonLink href="/contact" variant="outline">Work with us</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container company-mission">
      <div><Eyebrow>Why ZestAI exists</Eyebrow><h2>Give teams a better way to get important work done.</h2></div>
      <div><p>Businesses often coordinate software, employees, external providers and operational management to complete the same recurring work. ZestAI’s ambition is to combine accountable service delivery with systems that can make each validated workflow more repeatable.</p><p>The company is at the beginning of that work. The first proposed focus is invoice reconciliation, and it still needs customer validation.</p></div>
    </div></section>
    <section className="section engine-light"><div className="container">
      <div className="section-heading"><Eyebrow>How we want to work</Eyebrow><h2>Make the system accountable for the result.</h2><p>Technology should increase the quality and repeatability of service delivery. People should be able to inspect the output and decide where judgement is needed.</p></div>
      <div className="company-principles">{principles.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>
    <section className="section"><div className="container company-vision">
      <div><Eyebrow>Long-term vision</Eyebrow><h2>To build the intelligence and execution infrastructure behind the world’s business operations.</h2></div>
      <div><p>This is a direction, not a claim about current scale. ZestAI plans to start with one document-heavy workflow, learn from customer needs and build the operational technology that earns the right to expand.</p><Link className="arrow-link" href="/technology">See the proposed architecture <span aria-hidden="true">↗</span></Link></div>
    </div></section>
  </>;
}
