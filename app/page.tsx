import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { EngagementScope, WorkStories } from "@/components/work-stories";
import { InvoiceWorkflow, PilotOffer } from "@/components/invoice-workflow";
import { metadataFor, siteConfig } from "@/lib/site";
import { publicContacts } from "@/lib/contacts";

export const metadata = metadataFor(
  "Zest AI | AI Native Freight Financial Operations",
  "Zest AI manages freight invoice auditing, rate validation, shipment matching and payment reconciliation with AI and human expertise.",
  "/",
);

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
    ],
    knowsAbout: ["Freight invoice auditing", "Rate validation", "Shipment matching", "Freight payment reconciliation", "Financial exception handling"],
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
    <section className="operations-hero">
      <div className="container operations-hero-inner">
        <div className="operations-hero-copy">
          <Eyebrow light>AI-native financial operations · Freight & logistics</Eyebrow>
          <h1>Complex operations.<br /><em>Verified outcomes.</em></h1>
          <p>Zest AI helps businesses streamline complex freight financial operations through intelligent automation and human expertise. We audit invoices, validate rates and reconcile payments to deliver verified work.</p>
          <div className="premium-actions">
            <ButtonLink href="/contact?service=freight-audit" variant="lime">Request a pilot</ButtonLink>
            <Link className="operations-link" href="#work">Explore our work <span aria-hidden="true">↓</span></Link>
          </div>
        </div>
        <aside className="hero-workflow" aria-label="Financial operations delivery workflow">
          <div className="hero-workflow-head"><span>FINANCIAL OPERATIONS</span><span>DELIVERY WORKFLOW</span></div>
          <div className="hero-workflow-stages">
            <div><small>INPUT</small><strong>Freight bills<br />Rate cards<br />Shipment data</strong></div>
            <b aria-hidden="true">→</b>
            <div className="workflow-focus"><small>EXECUTION</small><strong>AI checks<br />+ human review</strong></div>
            <b aria-hidden="true">→</b>
            <div><small>QUALITY</small><strong>Validation<br />Exceptions<br />Resolution</strong></div>
          </div>
          <div className="hero-workflow-output"><span>✓</span><div><small>RETURNED TO YOU</small><strong>Audited bills and tracked exceptions</strong></div></div>
        </aside>
      </div>
    </section>

    <section className="section premium-work" id="work"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>Selected engagements</Eyebrow><h2>Logistics engagements.</h2></div>
        <p>Freight auditing and financial operations for logistics businesses in India. Explore the work and the delivery process.</p></div>
      <WorkStories />
      <EngagementScope />
      <Link className="premium-text-link premium-all-work" href="/work">Explore all engagements ↗</Link>
    </div></section>


    <section className="section operations-offers" id="services"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>Our services</Eyebrow><h2>What we take off your hands.</h2></div>
        <p>One managed delivery model covers invoice auditing, rate validation, shipment matching and payment reconciliation.</p></div>
      <div className="operations-offer-grid freight-services">
        {[
          ["01", "Freight invoice auditing", "Validate billed charges and flag duplicate invoices, overcharges and unsupported fees.", "/solutions/freight-invoice-audit"],
          ["02", "Rate and contract validation", "Compare lanes, rates, fuel and accessorial charges against approved agreements.", "/solutions/rate-validation"],
          ["03", "Shipment to invoice matching", "Connect shipment references and delivery records to billed line items.", "/solutions/shipment-matching"],
          ["04", "Payment reconciliation", "Match payments and credits to approved freight invoices and track open exceptions.", "/solutions/supplier-payment-reconciliation"],
        ].map(([number, title, copy, href]) => <article key={number} className={number === "01" ? "primary-offer" : undefined}>
          <span className="premium-overline">Service {number}</span><h3>{title}</h3><p>{copy}</p>
          <Link className="premium-text-link" href={href}>Explore service ↗</Link>
        </article>)}
      </div>
    </div></section>

    <InvoiceWorkflow />

    <section className="section measurement-section"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>Measurable delivery</Eyebrow><h2>Know what the work returns.</h2></div>
        <p>Agree a baseline for the pilot and track these measures against reviewed records.</p></div>
      <div className="scope-grid">
        {[
          ["Audit coverage", "Invoices reviewed and total freight spend checked during the period."],
          ["Confirmed discrepancies", "Count and value of validated rate differences, duplicates and unsupported charges."],
          ["Resolution time", "Elapsed time from exception identification to documented resolution."],
          ["Credits received", "Carrier-confirmed credits recorded against the original invoice."],
        ].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
      </div>
    </div></section>

    <section className="section trust-home"><div className="container premium-oversight">
      <div><Eyebrow>Trust and oversight</Eyebrow><h2>Human review is part of delivery.</h2></div>
      <div><p>We agree access, confidentiality, review responsibilities and audit requirements before processing client records. Your team retains authority over financial approvals.</p>
        <Link className="premium-text-link" href="/security">Read about security and data handling ↗</Link></div>
    </div></section>
    <PilotOffer />
  </>;
}
