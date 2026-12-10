import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor, siteConfig } from "@/lib/site";

export const metadata = metadataFor(
  "Tanvi Chugh, Founder of ZestAI",
  "Meet Tanvi Chugh, founder of ZestAI, an AI-native managed operations company based in Mumbai, India.",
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
    name: "Tanvi Chugh",
    jobTitle: "Founder",
    ...(siteConfig.origin ? { url: `${siteConfig.origin}/about#tanvi-chugh` } : {}),
    worksFor: { "@type": "Organization", name: siteConfig.name, ...(siteConfig.origin ? { url: siteConfig.origin } : {}) },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Indian School of Business", sameAs: "https://www.isb.edu" },
    knowsAbout: ["AI-native business services", "Finance operations", "Business operations"],
  };

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(founder).replace(/</g, "\\u003c") }} />
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Company</Eyebrow><h1>Operational work,<br /><em>owned through to done.</em></h1>
      <p>ZestAI is an AI-native services company. We combine AI-assisted execution with accountable human review to run recurring work across finance, freight, security compliance and specialist business operations.</p>
      <div className="content-hero-actions"><ButtonLink href="/solutions" variant="lime">Explore services</ButtonLink><ButtonLink href="/contact" variant="outline">Talk with ZestAI</ButtonLink></div>
    </div></header>

    <section className="section"><div className="container founder-profile" id="tanvi-chugh">
      <div className="founder-emblem" aria-hidden="true"><span>TC</span><i className="founder-emblem-orbit founder-emblem-orbit-one" /><i className="founder-emblem-orbit founder-emblem-orbit-two" /><small>ZESTAI · FOUNDER</small></div>
      <div className="founder-profile-copy"><Eyebrow>Founder</Eyebrow><h2>Tanvi Chugh</h2><p>Tanvi Chugh founded ZestAI to make recurring business operations easier to complete, inspect and improve. Her experience at Morgan Stanley and studies at the Indian School of Business in Hyderabad inform the company’s focus on disciplined operations and clear accountability.</p><div className="founder-credentials"><div><small>Professional experience</small><strong>Morgan Stanley</strong></div><div><small>Education</small><strong>ISB Hyderabad</strong></div><div><small>Based in</small><strong>Mumbai, India</strong></div></div><Link className="arrow-link" href="/work">See selected organizations served <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section engine-light"><div className="container">
      <div className="section-heading"><Eyebrow>How we work</Eyebrow><h2>AI does the processing. People own the service.</h2><p>Customers hand over a recurring workflow with a clear scope. ZestAI coordinates the systems, operations and review needed to return completed work, resolved exceptions and reporting.</p></div>
      <div className="company-principles">{principles.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>

    <section className="section"><div className="container company-vision">
      <div><Eyebrow>Our direction</Eyebrow><h2>Make critical operations feel straightforward to the people who run them.</h2></div>
      <div><p>We focus on recurring work with clear inputs, accountable owners and outputs a business can inspect. Each service is scoped around the customer’s systems, operating rules, security needs and definition of completion.</p><p>From Mumbai, ZestAI works with organizations that want dependable operational capacity and an experienced partner responsible for delivery.</p><Link className="arrow-link" href="/how-it-works">How our managed services work <span aria-hidden="true">↗</span></Link></div>
    </div></section>
  </>;
}
