import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { WorkStories } from "@/components/work-stories";
import { InvoiceWorkflow, PilotOffer } from "@/components/invoice-workflow";
import { metadataFor, siteConfig } from "@/lib/site";
import { publicContacts } from "@/lib/contacts";

export const metadata = metadataFor(
  "ZestAI | Managed Invoice Processing & Reconciliation",
  "ZestAI delivers managed customer support automation and financial operations, combining AI, human review and responsibility for agreed outcomes.",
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
      { "@type": "ContactPoint", contactType: "customer support", email: publicContacts.support, availableLanguage: "English" },
    ],
    knowsAbout: ["Invoice processing", "Invoice auditing", "Payment reconciliation", "Managed financial operations", "Customer support automation"],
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
          <Eyebrow light>AI native operations</Eyebrow>
          <h1>Invoice processing and reconciliation, <em>managed end to end.</em></h1>
          <p>ZestAI takes ownership of repetitive financial workflows. AI handles the routine work, human reviewers resolve exceptions, and your team receives verified results.</p>
          <div className="premium-actions">
            <ButtonLink href="/contact?service=invoice-reconciliation" variant="lime">Discuss an invoice pilot</ButtonLink>
            <Link className="operations-link" href="#invoice-workflow">See the workflow <span aria-hidden="true">↓</span></Link>
          </div>
        </div>
        <aside className="invoice-visual" aria-label="Invoice processing delivery model">
          <div className="invoice-visual-head"><span>FINANCIAL OPERATIONS</span><span className="status-dot">Managed</span></div>
          <div className="invoice-visual-title">Invoice review</div>
          <div className="invoice-visual-row"><span>01</span><strong>Source records</strong><small>Received</small></div>
          <div className="invoice-visual-row"><span>02</span><strong>Fields and references</strong><small>Validated</small></div>
          <div className="invoice-visual-row"><span>03</span><strong>Payment match</strong><small>Reviewed</small></div>
          <div className="invoice-visual-result"><span aria-hidden="true">✓</span><div><small>DELIVERED</small><strong>Verified result + exceptions</strong></div></div>
        </aside>
      </div>
    </section>

    <section className="section operations-offers" id="services"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>Our services</Eyebrow><h2>One delivery model. Two workflows.</h2></div>
        <p>We manage the agreed work from intake to resolution, combining AI execution, human review and accountable delivery.</p></div>
      <div className="operations-offer-grid">
        <article className="primary-offer"><span className="premium-overline">Primary service · Finance</span><h3>Financial operations</h3>
          <p>Invoice processing, bill auditing, payment matching, reconciliation and exception handling.</p>
          <Link className="premium-text-link" href="/solutions/invoice-processing">Explore financial operations ↗</Link></article>
        <article><span className="premium-overline">Customer operations</span><h3>Voice and chat support</h3>
          <p>Natural voice and chat experiences for routine enquiries, with clear escalation to people for sensitive cases.</p>
          <Link className="premium-text-link" href="/solutions/customer-support">Explore customer operations ↗</Link></article>
      </div>
    </div></section>

    <InvoiceWorkflow />

    <section className="section premium-work" id="work"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>Selected engagements</Eyebrow><h2>Work in practice.</h2></div>
        <p>Explore the work ZestAI supported, the operational challenge and the outcome for each engagement.</p></div>
      <WorkStories />
      <Link className="premium-text-link premium-all-work" href="/work">Explore all engagements ↗</Link>
    </div></section>

    <section className="section trust-home"><div className="container premium-oversight">
      <div><Eyebrow>Trust and oversight</Eyebrow><h2>Human review is part of delivery.</h2></div>
      <div><p>We agree access, confidentiality, review responsibilities and audit requirements before processing client records. Your team retains authority over financial approvals.</p>
        <Link className="premium-text-link" href="/security">Read about security and data handling ↗</Link></div>
    </div></section>
    <PilotOffer />
  </>;
}
