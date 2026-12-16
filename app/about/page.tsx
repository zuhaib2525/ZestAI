import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor, siteConfig } from "@/lib/site";

export const metadata = metadataFor(
  "Pooja Sriram, Founder of ZestAI",
  "Meet Pooja Sriram, founder of ZestAI, a managed operations service brand operating under Zest Technologies Private Limited. Explore our approach and Mumbai office details.",
  "/about",
);

const principles = [
  ["Own the outcome", "Take responsibility for a defined piece of recurring work and return a clear, usable result."],
  ["Use AI with purpose", "Apply AI to move information through a workflow, with business rules and people guiding decisions."],
  ["Make exceptions visible", "Give teams a clear view of what needs judgement, why it needs review and what happened next."],
  ["Earn the next workflow", "Build adjacent services from operational experience, customer needs and accountable delivery."],
];

export default async function AboutPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const founder = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.founder,
    jobTitle: "Founder",
    ...(siteConfig.origin ? { "@id": `${siteConfig.origin}/about#pooja-sriram`, url: `${siteConfig.origin}/about#pooja-sriram` } : {}),
    worksFor: {
      "@type": "Organization",
      ...(siteConfig.origin ? { "@id": `${siteConfig.origin}/#organization`, url: `${siteConfig.origin}/` } : {}),
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
    },
  };

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(founder).replace(/</g, "\\u003c") }} />
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Company</Eyebrow><h1>AI and people.<br /><em>Accountable delivery.</em></h1>
      <p>ZestAI is the operations service brand of {siteConfig.legalName}, founded by {siteConfig.founder}. We manage customer support and financial workflows, combining automation with human review and responsibility for agreed outcomes.</p>
      <div className="content-hero-actions"><ButtonLink href="/work" variant="lime">Explore our work</ButtonLink><ButtonLink href="/contact" variant="outline">Discuss your operation</ButtonLink></div>
    </div></header>

    <section className="section"><div className="container founder-profile" id="pooja-sriram">
      <div className="founder-emblem" aria-hidden="true"><span>PS</span><i className="founder-emblem-orbit founder-emblem-orbit-one" /><i className="founder-emblem-orbit founder-emblem-orbit-two" /><small>ZESTAI · FOUNDER</small></div>
      <div className="founder-profile-copy"><Eyebrow>Founder</Eyebrow><h2>{siteConfig.founder}</h2><p>Pooja Sriram founded ZestAI to bring AI and human expertise into business operations. ZestAI operates under {siteConfig.legalName} and takes responsibility for defined workflows, with clear review and reporting.</p><div className="founder-credentials"><div><small>Company</small><strong>{siteConfig.legalName}</strong></div><div><small>Focus</small><strong>Managed AI operations</strong></div></div><Link className="arrow-link" href="/work">Explore selected work <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section engine-light"><div className="container">
      <div className="section-heading"><Eyebrow>How we work</Eyebrow><h2>AI does the processing. People own the service.</h2><p>Customers hand over a recurring workflow with a clear scope. ZestAI coordinates the systems, operations and review needed to return completed work, resolved exceptions and reporting.</p></div>
      <div className="company-principles">{principles.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>

    <section className="section"><div className="container company-vision">
      <div><Eyebrow>Our direction</Eyebrow><h2>Make critical supply-chain finance work easier to verify.</h2></div>
      <div><p>Our initial focus is recurring freight and supplier-finance operations with clear inputs, accountable owners and inspectable outputs. Each pilot is scoped around approved records, customer rules, review ownership and a defined completion report.</p><p>The shared AI-native execution architecture and reusable software components are in development. Delivery scope and technology readiness are confirmed before each engagement.</p><Link className="arrow-link" href="/how-it-works">How the pilot delivery model works <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section company-details-section"><div className="container">
      <div className="section-heading"><Eyebrow>Company details</Eyebrow><h2>Registered and corporate offices.</h2><p>Company identification and office details for ZestAI.</p></div>
      <div className="company-details-grid">
        <article><span>LEGAL ENTITY</span><strong>{siteConfig.legalName}</strong></article>
        <article><span>FOUNDER AND COMPANY OWNER</span><strong>{siteConfig.founder}</strong></article>
        <article><span>CORPORATE IDENTIFICATION NUMBER</span><strong>{siteConfig.cin}</strong></article>
        <article><span>REGISTERED OFFICE</span><strong>{siteConfig.registeredOfficeDisplay}</strong></article>
        <article><span>CORPORATE OFFICE ADDRESS</span><strong>{siteConfig.addressDisplay}</strong></article>
      </div>
    </div></section>
  </>;
}
