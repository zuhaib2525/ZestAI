import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { ClientLogoGrid } from "@/components/client-logo-grid";
import { ReconciliationDemo } from "@/components/reconciliation-demo";
import { metadataFor, siteConfig } from "@/lib/site";
import { publicContacts } from "@/lib/contacts";

export const metadata = metadataFor(
  "ZestAI | AI-Native Managed Operations",
  "AI-native managed services from India for finance operations, freight invoice auditing and security compliance. Get recurring work completed, reviewed and reported.",
  "/",
);

const serviceLines = [
  {
    number: "01",
    label: "FINANCE OPERATIONS",
    title: "Invoice reconciliation and receivables",
    copy: "Reconcile invoices and payments, investigate discrepancies, coordinate approved overdue-invoice follow-ups and return a reviewed monthly report.",
    deliverable: "Matched records · resolved exceptions · receivables status",
    href: "/solutions/invoice-reconciliation",
  },
  {
    number: "02",
    label: "FREIGHT OPERATIONS",
    title: "Freight invoice auditing",
    copy: "Compare freight bills with rate cards, shipment records and agreed accessorial charges. Document duplicate charges, billing errors and dispute evidence.",
    deliverable: "Audited bills · exceptions · dispute-ready evidence",
    href: "/solutions/freight-invoice-audit",
  },
  {
    number: "03",
    label: "SECURITY COMPLIANCE",
    title: "Questionnaires and evidence operations",
    copy: "Complete customer security questionnaires from approved evidence, route unclear answers for qualified review and keep recurring requests organized.",
    deliverable: "Completed questionnaires · evidence register · review queue",
    href: "/solutions/security-compliance-operations",
  },
];

const deliverySteps = [
  ["01", "Scope the queue", "Agree the recurring tasks, approved inputs, boundaries and service levels."],
  ["02", "Run the workflow", "Use AI-assisted processing and business rules to move work through the agreed steps."],
  ["03", "Review exceptions", "Route judgement calls to the right person and record the resolution."],
  ["04", "Return completed work", "Deliver reviewed outputs, supporting evidence and a concise operating report."],
];

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": siteConfig.origin ? `${siteConfig.origin}/#organization` : undefined,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin, logo: siteConfig.origin + "/icon.svg" } : {}),
    sameAs: [siteConfig.linkedin, siteConfig.googleBusinessProfile],
    email: publicContacts.enquiry,
    telephone: publicContacts.phoneDisplay,
    description: siteConfig.description,
    founder: { "@type": "Person", name: "Tanvi Chugh", url: siteConfig.origin ? `${siteConfig.origin}/about#tanvi-chugh` : undefined },
    contactPoint: [
      { "@type": "ContactPoint", contactType: "business enquiries", email: publicContacts.enquiry, telephone: publicContacts.phoneDisplay, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "careers", email: publicContacts.careers, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "customer support", email: publicContacts.support, availableLanguage: "English" },
    ],
    knowsAbout: ["AI-native managed services", "Invoice reconciliation", "Accounts receivable operations", "Freight invoice auditing", "Security compliance operations", "Tax firm operations support"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.alternateName,
    alternateName: [siteConfig.name, "zestai.in"],
    ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin } : {}),
  };

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, website]).replace(/</g, "\\u003c") }} />
    <section className="home-hero">
      <div className="home-hero-grid" aria-hidden="true" />
      <div className="container home-hero-layout">
        <div className="home-hero-copy">
          <Eyebrow light>AI-native managed services · Mumbai, India</Eyebrow>
          <h1>Critical work,<br /><em>handled end to end.</em></h1>
          <p>ZestAI runs recurring finance, freight and security-compliance operations with AI-assisted workflows and accountable human review. Your team gets completed work, reviewed exceptions and clear reporting.</p>
          <p className="home-hero-focus">A managed service for the work that keeps coming back.</p>
          <div className="content-hero-actions">
            <ButtonLink href="/contact" variant="lime">Discuss your operation</ButtonLink>
            <ButtonLink href="/solutions" variant="outline">Explore services</ButtonLink>
          </div>
          <Link className="hero-text-link" href="/demo">See an invoice workflow example <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-operation-visual" role="img" aria-label="A managed business workflow moves from approved inputs through AI-assisted processing and human review to completed work">
          <div className="visual-label-row"><span>MANAGED OPERATIONS</span><span>MONTHLY DELIVERY</span></div>
          <div className="visual-flow">
            <div className="visual-node"><small>INPUT</small><strong>Invoices<br />Shipment data<br />Evidence</strong><span className="visual-file-mark">▤</span></div>
            <span className="visual-connector" aria-hidden="true">→</span>
            <div className="visual-node visual-node-engine"><small>EXECUTION</small><strong>AI<br />Workflows</strong><span className="visual-engine-mark" aria-hidden="true"><i /><i /><i /><i /></span></div>
            <span className="visual-connector" aria-hidden="true">→</span>
            <div className="visual-node"><small>QUALITY</small><strong>Rules<br />Review<br />Resolution</strong><span className="visual-check-mark">✓</span></div>
          </div>
          <div className="visual-output"><span className="visual-output-dot" /><div><small>RETURNED TO YOU</small><strong>Completed work and a clear report</strong></div><span aria-hidden="true">↗</span></div>
          <p className="visual-footnote">AI-assisted processing · accountable human review</p>
        </div>
      </div>
      <a className="hero-downlink" href="#services"><span>Explore managed services</span><b aria-hidden="true">↓</b></a>
    </section>

    <section className="section client-proof-section"><div className="container">
      <div className="section-heading"><Eyebrow>Selected client relationships</Eyebrow><h2>Experience with established organizations.</h2><p>Our work spans teams in financial services, consumer products, real estate and specialist business services.</p></div>
      <ClientLogoGrid />
      <p className="client-relationship-note">Names and marks identify past client relationships and do not imply endorsement.</p>
    </div></section>

    <section className="section services-section" id="services"><div className="container">
      <div className="section-heading"><Eyebrow>Managed service lines</Eyebrow><h2>One operating partner.<br /><em>Focused, recurring work.</em></h2><p>We take responsibility for a defined business workflow, use AI to move it forward and return reviewed work your team can act on.</p></div>
      <div className="service-lines-grid">{serviceLines.map((service) => <article className="service-line-card" key={service.number}>
        <div className="service-line-head"><span>{service.number}</span><small>{service.label}</small></div>
        <h3>{service.title}</h3><p>{service.copy}</p>
        <div className="service-line-output"><span>YOU RECEIVE</span><strong>{service.deliverable}</strong></div>
        <Link className="arrow-link" href={service.href}>Explore this service <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
      <div className="specialist-service-note"><div><Eyebrow>Specialist operations</Eyebrow><h3>Tax preparation support for qualified firms</h3><p>Document organization, workpaper preparation and workflow administration under a qualified tax professional’s direction.</p></div><Link className="arrow-link" href="/solutions/tax-operations">Explore tax-firm support <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section operating-model-section"><div className="container">
      <div className="section-heading"><Eyebrow>How the service is sold</Eyebrow><h2>Recurring capacity. Completed outcomes.</h2><p>Set the operating scope and cadence once. ZestAI runs the agreed workflow each month and returns work at the volume and service level your team needs.</p></div>
      <div className="model-grid">
        <article><span>01 / SCOPE</span><h3>One defined workflow</h3><p>Agree the inputs, workload, review owner, service levels and acceptance rules.</p><small>Monthly delivery plan</small></article>
        <article><span>02 / EXECUTION</span><h3>AI built into delivery</h3><p>Automate repetitive processing and keep business rules and human judgement in the loop.</p><small>Managed by ZestAI</small></article>
        <article className="model-zest"><span>03 / OUTCOME</span><h3>Work returned complete</h3><p>Receive reconciled records, audited bills, completed evidence or a reviewed report.</p><small>Recurring service fees</small></article>
      </div>
    </div></section>

    <section className="section demo-home-section" id="demo"><div className="container">
      <div className="section-heading"><Eyebrow>Interactive workflow example</Eyebrow><h2>See invoice reconciliation move from records to review.</h2><p>Explore matching decisions, see why exceptions are routed and download a sample report.</p></div>
      <ReconciliationDemo /><div className="demo-page-link"><Link className="arrow-link" href="/demo">Open the full workflow example <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section how-section"><div className="container">
      <div className="section-heading"><Eyebrow>Delivery, end to end</Eyebrow><h2>Clear ownership from intake to report.</h2><p>One operating partner coordinates the systems, workflow and review required to complete the work.</p></div>
      <div className="home-steps">{deliverySteps.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><Link className="arrow-link" href="/how-it-works">See how a managed service works <span aria-hidden="true">↗</span></Link>
    </div></section>

    <section className="section founder-home-section"><div className="container founder-spotlight">
      <div className="founder-emblem" aria-hidden="true"><span>TC</span><i className="founder-emblem-orbit founder-emblem-orbit-one" /><i className="founder-emblem-orbit founder-emblem-orbit-two" /><small>ZESTAI · FOUNDER</small></div>
      <div className="founder-spotlight-copy"><Eyebrow light>Founded by Tanvi Chugh</Eyebrow><h2>Built for the work <em>businesses need done.</em></h2><p>Tanvi brings experience at Morgan Stanley and studies at the Indian School of Business, Hyderabad, to ZestAI’s operations-first approach to AI-native services.</p><div className="founder-credentials"><div><small>Professional experience</small><strong>Morgan Stanley</strong></div><div><small>Education</small><strong>ISB Hyderabad</strong></div></div><Link className="founder-link" href="/about">Meet the founder <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section final-cta-section"><div className="container final-cta">
      <div><Eyebrow>Give us the recurring work</Eyebrow><h2>Get the operation off your team’s plate.</h2><p>Share the workflow, monthly volume and outcome your team needs. We’ll talk through the right service line and scope.</p></div>
      <div className="final-cta-actions"><ButtonLink href="/contact" variant="lime">Talk with ZestAI</ButtonLink><a className="arrow-link arrow-link-light" href={`tel:${publicContacts.phoneHref}`}>{publicContacts.phoneDisplay}</a><a className="arrow-link arrow-link-light" href={`mailto:${publicContacts.enquiry}`}>{publicContacts.enquiry}</a></div>
    </div></section>
  </>;
}
