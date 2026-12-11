import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { ClientLogoGrid } from "@/components/client-logo-grid";
import { ReconciliationDemo } from "@/components/reconciliation-demo";
import { metadataFor, siteConfig } from "@/lib/site";
import { publicContacts } from "@/lib/contacts";

export const metadata = metadataFor(
  "ZestAI India | Freight Invoice Auditing & Cost Recovery",
  "ZestAI, founded by Pooja Sriram under Zest Technologies Private Limited, is building AI-native financial operations for global supply chains. Start with a freight invoice auditing and cost recovery pilot.",
  "/",
);

const serviceLines = [
  {
    number: "01",
    label: "FLAGSHIP · FREIGHT OPERATIONS",
    title: "Freight Invoice Auditing and Cost Recovery",
    copy: "Validate freight rates, verify surcharges, detect duplicate charges and track authorized carrier disputes, credits and recovery status.",
    deliverable: "Validated bills · documented exceptions · recovery tracking",
    href: "/solutions/freight-invoice-audit",
  },
  {
    number: "02",
    label: "ACCOUNTS PAYABLE",
    title: "Accounts Payable Exception Management",
    copy: "Validate invoices, match purchase orders and delivery records, investigate supplier discrepancies and return approval-ready documentation.",
    deliverable: "Validated invoices · investigated exceptions · evidence packets",
    href: "/solutions/accounts-payable-exception-management",
  },
  {
    number: "03",
    label: "SUPPLIER FINANCE",
    title: "Supplier and Payment Reconciliation",
    copy: "Reconcile supplier statements and payments, track credit notes, investigate outstanding balances and report open exceptions.",
    deliverable: "Matched payments · tracked credits · balance investigations",
    href: "/solutions/supplier-payment-reconciliation",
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
    alternateName: siteConfig.searchAliases,
    legalName: siteConfig.legalName,
    ...(siteConfig.origin && siteConfig.indexable ? {
      url: `${siteConfig.origin}/`,
      logo: { "@type": "ImageObject", url: `${siteConfig.origin}/icon.svg`, width: 512, height: 512 },
    } : {}),
    sameAs: [siteConfig.linkedin, siteConfig.googleBusinessProfile],
    identifier: { "@type": "PropertyValue", propertyID: "CIN", value: siteConfig.cin },
    address: [siteConfig.registeredOffice, siteConfig.address].map((address) => ({
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      addressRegion: address.addressRegion,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry,
    })),
    email: publicContacts.enquiry,
    telephone: publicContacts.phoneDisplay,
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      ...(siteConfig.origin ? { "@id": `${siteConfig.origin}/about#pooja-sriram`, url: `${siteConfig.origin}/about#pooja-sriram` } : {}),
      name: siteConfig.founder,
    },
    contactPoint: [
      { "@type": "ContactPoint", contactType: "business enquiries", email: publicContacts.enquiry, telephone: publicContacts.phoneDisplay, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "careers", email: publicContacts.careers, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "customer support", email: publicContacts.support, availableLanguage: "English" },
    ],
    knowsAbout: ["AI-native financial operations", "Global supply chains", "Freight invoice auditing", "Accounts payable exception management", "Supplier statement reconciliation", "Payment reconciliation"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": siteConfig.origin ? `${siteConfig.origin}/#website` : undefined,
    name: siteConfig.name,
    alternateName: [...siteConfig.searchAliases, "zestai.in"],
    ...(siteConfig.origin && siteConfig.indexable ? { url: `${siteConfig.origin}/` } : {}),
    publisher: siteConfig.origin ? { "@id": `${siteConfig.origin}/#organization` } : undefined,
  };

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, website]).replace(/</g, "\\u003c") }} />
    <section className="home-hero">
      <div className="home-hero-grid" aria-hidden="true" />
      <div className="container home-hero-layout">
        <div className="home-hero-copy">
          <Eyebrow light>AI-native financial operations · global supply chains</Eyebrow>
          <h1>Complex operations.<br /><em>Verified outcomes.</em></h1>
          <p>We execute critical financial and logistics operations through intelligent technology and human expertise. From freight invoice auditing to supplier reconciliation, we deliver completed work rather than another software tool.</p>
          <p className="home-hero-focus">ZestAI is building AI-native financial operations for global supply chains.</p>
          <div className="content-hero-actions">
            <ButtonLink href="/contact?service=freight-audit" variant="lime">Request a Pilot</ButtonLink>
            <ButtonLink href="/contact?service=freight-audit" variant="outline">Discuss Your Operations</ButtonLink>
          </div>
          <Link className="hero-text-link" href="/solutions/freight-invoice-audit">Explore the flagship freight audit pilot <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-operation-visual" role="img" aria-label="A managed business workflow moves from approved inputs through AI-assisted processing and human review to completed work">
          <div className="visual-label-row"><span>FINANCIAL OPERATIONS</span><span>PILOT WORKFLOW</span></div>
          <div className="visual-flow">
            <div className="visual-node"><small>INPUT</small><strong>Freight bills<br />Rate cards<br />Shipment data</strong><span className="visual-file-mark">▤</span></div>
            <span className="visual-connector" aria-hidden="true">→</span>
            <div className="visual-node visual-node-engine"><small>EXECUTION · IN DEVELOPMENT</small><strong>Shared<br />AI-native<br />architecture</strong><span className="visual-engine-mark" aria-hidden="true"><i /><i /><i /><i /></span></div>
            <span className="visual-connector" aria-hidden="true">→</span>
            <div className="visual-node"><small>QUALITY</small><strong>Validation<br />Human review<br />Resolution</strong><span className="visual-check-mark">✓</span></div>
          </div>
          <div className="visual-output"><span className="visual-output-dot" /><div><small>RETURNED TO YOU</small><strong>Audited bills and tracked exceptions</strong></div><span aria-hidden="true">↗</span></div>
          <p className="visual-footnote">Pilot scope · agreed rules · accountable review</p>
        </div>
      </div>
      <a className="hero-downlink" href="#services"><span>Explore the three service workflows</span><b aria-hidden="true">↓</b></a>
    </section>

    <section className="section client-proof-section"><div className="container">
      <div className="section-heading"><Eyebrow>Selected client relationships</Eyebrow><h2>Relationships built across different teams.</h2><p>These marks identify prior client relationships only. ZestAI does not imply endorsement, a current affiliation or a particular service scope.</p></div>
      <ClientLogoGrid />
      <p className="client-relationship-note">Names and marks identify past client relationships and do not imply endorsement.</p>
    </div></section>

    <section className="section services-section" id="services"><div className="container">
      <div className="section-heading"><Eyebrow>Three connected service workflows</Eyebrow><h2>One operating system in development.<br /><em>Three recurring services.</em></h2><p>Start with freight invoice auditing and cost recovery. Accounts payable exception management and supplier reconciliation extend the same financial operations focus.</p></div>
      <div className="service-lines-grid">{serviceLines.map((service) => <article className="service-line-card" key={service.number}>
        <div className="service-line-head"><span>{service.number}</span><small>{service.label}</small></div>
        <h3>{service.title}</h3><p>{service.copy}</p>
        <div className="service-line-output"><span>YOU RECEIVE</span><strong>{service.deliverable}</strong></div>
        <Link className="arrow-link" href={service.href}>Explore this service <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
      <div className="specialist-service-note"><div><Eyebrow>Pilot status</Eyebrow><h3>New engagements start with a defined pilot.</h3><p>Scope, data readiness, review responsibilities and delivery boundaries are agreed before work begins. The shared execution architecture and reusable software components are in development.</p></div><Link className="arrow-link" href="/technology">How the shared architecture is developing <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section operating-model-section"><div className="container">
      <div className="section-heading"><Eyebrow>Operating model</Eyebrow><h2>Recurring service revenue. Measurable work.</h2><p>Each engagement is scoped around recurring workload, review boundaries and a reporting cadence. We measure completed work and exception status without promising savings or recovery.</p></div>
      <div className="model-grid">
        <article><span>01 / SCOPE</span><h3>One defined queue</h3><p>Agree the invoice volume, source records, exception categories and customer reviewers.</p><small>Scoped pilot plan</small></article>
        <article><span>02 / EXECUTION</span><h3>Human-led, technology-enabled</h3><p>Apply approved rules and intelligent tools where ready; keep human review and customer decisions explicit.</p><small>Shared architecture in development</small></article>
        <article className="model-zest"><span>03 / OUTCOME</span><h3>Visible operating results</h3><p>Track validated invoices, exceptions investigated, disputes authorized and credits recorded.</p><small>Recurring service scope</small></article>
      </div>
    </div></section>

    <section className="section demo-home-section" id="demo"><div className="container">
      <div className="section-heading"><Eyebrow>Illustrative workflow example</Eyebrow><h2>See how a payment match can move to review.</h2><p>Explore sample matching decisions, why an exception is flagged and what review notes can contain. These are illustrative records, not customer results.</p></div>
      <ReconciliationDemo /><div className="demo-page-link"><Link className="arrow-link" href="/demo">Open the full workflow example <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section how-section"><div className="container">
      <div className="section-heading"><Eyebrow>Pilot delivery, end to end</Eyebrow><h2>Clear ownership from intake to report.</h2><p>Each pilot agrees the records, workflow steps, review owners and acceptance criteria required to complete the work.</p></div>
      <div className="home-steps">{deliverySteps.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><Link className="arrow-link" href="/how-it-works">See how a pilot is scoped <span aria-hidden="true">↗</span></Link>
    </div></section>

    <section className="section founder-home-section"><div className="container founder-spotlight">
      <div className="founder-emblem" aria-hidden="true"><span>PS</span><i className="founder-emblem-orbit founder-emblem-orbit-one" /><i className="founder-emblem-orbit founder-emblem-orbit-two" /><small>ZESTAI · FOUNDER</small></div>
      <div className="founder-spotlight-copy"><Eyebrow light>Founded by Pooja Sriram</Eyebrow><h2>Built for the work <em>businesses need done.</em></h2><p>Pooja Sriram founded ZestAI to build AI-native financial operations for global supply chains. Operating under Zest Technologies Private Limited, the company starts with freight invoice auditing and cost recovery, with connected accounts payable and supplier reconciliation workflows.</p><Link className="founder-link" href="/about">Meet the founder <span aria-hidden="true">↗</span></Link></div>
    </div></section>

    <section className="section final-cta-section"><div className="container final-cta">
      <div><Eyebrow>Start with freight auditing</Eyebrow><h2>Build a clear baseline for every freight bill.</h2><p>Tell us the shipment volume, source records, charge rules and team responsible for carrier disputes. Pilot scope and authorization are agreed before work begins.</p></div>
      <div className="final-cta-actions"><ButtonLink href="/contact?service=freight-audit" variant="lime">Request a Pilot</ButtonLink><ButtonLink href="/contact?service=freight-audit" variant="outline">Discuss Your Operations</ButtonLink><a className="arrow-link arrow-link-light" href={`mailto:${publicContacts.enquiry}`}>{publicContacts.enquiry}</a></div>
    </div></section>
  </>;
}
