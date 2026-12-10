import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor, siteConfig } from "@/lib/site";

export type ServiceLandingData = {
  title: string;
  category: string;
  serviceArea: string;
  description: string;
  audience: string;
  painPoints: string[];
  steps: [string, string, string][];
  deliverables: string[];
  boundaries: string[];
  related: { title: string; href: string }[];
  flagship?: boolean;
};

export async function ServiceLandingPage({ service, path }: { service: ServiceLandingData; path: string }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const contactHref = `/contact?service=${encodeURIComponent(service.serviceArea)}`;

  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>{service.flagship ? "Flagship pilot · freight operations" : "Pilot service · financial operations"}</Eyebrow>
      <h1>{service.title}</h1>
      <p>{service.description}</p>
      <div className="service-pilot-note">PILOT OFFERING <span aria-hidden="true">·</span> Scope, readiness and delivery boundaries are confirmed before work begins.</div>
      <div className="content-hero-actions">
        <ButtonLink href={contactHref} variant="lime" analyticsEvent={{ name: "service_cta_click", params: { service_category: service.category, cta_location: "service_hero_pilot" } }}>Request a Pilot</ButtonLink>
        <ButtonLink href={contactHref} variant="outline" analyticsEvent={{ name: "service_cta_click", params: { service_category: service.category, cta_location: "service_hero_discuss" } }}>Discuss Your Operations</ButtonLink>
      </div>
    </div></header>

    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": siteConfig.origin && siteConfig.indexable ? `${siteConfig.origin}${path}#service` : undefined,
      name: service.title,
      serviceType: service.title,
      description: service.description,
      provider: { "@type": "Organization", name: siteConfig.name, ...(siteConfig.origin ? { url: siteConfig.origin } : {}) },
      audience: service.audience,
      termsOfService: "Pilot scope, approved inputs and customer approval boundaries are agreed before delivery.",
    }).replace(/</g, "\\u003c") }} />

    <section className="section"><div className="container">
      <div className="section-heading"><Eyebrow>Where work gets stuck</Eyebrow><h2>Make recurring exceptions easier to see and resolve.</h2><p>{service.audience} often coordinate records across finance, procurement, carriers and operations. This pilot is scoped around the customer’s approved records and exception rules.</p></div>
      <div className="service-check-grid">{service.painPoints.map((item, index) => <article key={item}><span>0{index + 1}</span><h3>{item}</h3></article>)}</div>
    </div></section>

    <section className="section engine-light"><div className="container">
      <div className="section-heading"><Eyebrow>Operating workflow</Eyebrow><h2>From approved records to an owned next step.</h2><p>Each pilot defines its data access, matching rules, review owners, authorization limits and completion criteria before processing starts.</p></div>
      <div className="home-steps service-workflow-steps">{service.steps.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </div></section>

    <section className="section"><div className="container service-detail-grid">
      <article><Eyebrow>Clear deliverables</Eyebrow><h2>Work your team can inspect and act on.</h2><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></article>
      <aside className="service-detail-panel"><span>PILOT SCOPE AND BOUNDARIES</span><h3>Customer approvals stay with your team.</h3><p>This is a managed service pilot, not a self-serve software product. The customer retains control of financial approvals and source-system records.</p><small>{service.boundaries.join(" ")}</small></aside>
    </div></section>

    <section className="section engine-light"><div className="container service-operating-model">
      <div><Eyebrow>Connected service workflows</Eyebrow><h2>One financial operations system in development.</h2></div>
      <div><p>Freight audit, payables exceptions and supplier/payment reconciliation share recurring patterns: validate records, investigate differences, document decisions and track the next action.</p><p>ZestAI is developing a shared AI-native execution architecture around those patterns. Today, each pilot is scoped to its approved workflow, tools and human review responsibilities; automation and reusable software components are under development.</p><div className="service-related-links">{service.related.map((item) => <Link className="arrow-link" href={item.href} key={item.href}>{item.title} <span aria-hidden="true">↗</span></Link>)}</div></div>
    </div></section>

    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>{service.flagship ? "Flagship customer acquisition pilot" : "Recurring service pilot"}</Eyebrow><h2>Start with one queue and a measurable operating baseline.</h2></div><div><p>For the pilot, agree the invoice or exception volume, review scope, evidence standards and reporting measures. Outcomes are reported from the work completed; savings, credits and recovery are not guaranteed.</p><div className="content-hero-actions"><ButtonLink href={contactHref} variant="dark" analyticsEvent={{ name: "service_cta_click", params: { service_category: service.category, cta_location: "service_page_final_pilot" } }}>Request a Pilot</ButtonLink><ButtonLink href={contactHref} variant="outline" analyticsEvent={{ name: "service_cta_click", params: { service_category: service.category, cta_location: "service_page_final_discuss" } }}>Discuss Your Operations</ButtonLink></div></div></div></section>
  </>;
}

export function serviceMetadata(title: string, description: string, path: string) {
  return metadataFor(title, description, path);
}
