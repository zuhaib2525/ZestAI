import Link from "next/link";
import { headers } from "next/headers";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { WorkStories } from "@/components/work-stories";
import { metadataFor, siteConfig } from "@/lib/site";
import { publicContacts } from "@/lib/contacts";

export const metadata = metadataFor(
  "ZestAI India | Managed AI Automation & Financial Operations",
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
    knowsAbout: ["Customer support automation", "Voice and chat automation", "Managed financial operations", "Freight invoice auditing", "Accounts payable", "Payment reconciliation"],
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
    <section className="premium-hero">
      <div className="container premium-hero-inner">
        <div className="premium-hero-copy">
          <Eyebrow>Managed AI services</Eyebrow>
          <h1>Customer support and finance, <em>run with AI.</em></h1>
          <p>ZestAI is an AI-native services company managing customer support and financial operations from intake to resolution. Automation and human review help teams reduce repetitive work and keep critical operations moving.</p>
          <div className="premium-actions">
            <ButtonLink href="/contact" variant="dark">Discuss your operation</ButtonLink>
            <Link className="premium-text-link" href="#work">See our work <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <aside className="premium-delivery" aria-label="How delivery works">
          <span className="premium-overline">Our delivery model</span>
          <h2>One team accountable for the work.</h2>
          <ol>
            <li><span>01</span> Agree on scope and outcomes</li>
            <li><span>02</span> Automate routine steps</li>
            <li><span>03</span> Review sensitive exceptions</li>
            <li><span>04</span> Report completed work</li>
          </ol>
        </aside>
      </div>
    </section>

    <section className="premium-section premium-offers" id="services"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>What we offer</Eyebrow><h2>Two areas of focus.</h2></div><p>We take ownership of a defined workflow, with clear review points and measures agreed with your team.</p></div>
      <div className="premium-offer-grid">
        <article><span className="premium-overline">01 / Customer operations</span><h3>Voice and chat support</h3><p>Handle routine enquiries with automation. Route sensitive, legal and financial questions to people with the context they need.</p><Link className="premium-text-link" href="/solutions/customer-support">Explore customer support ↗</Link></article>
        <article><span className="premium-overline">02 / Financial operations</span><h3>Bills and reconciliation</h3><p>Streamline invoice review, payment matching and exception handling. Keep decisions and approvals with the right people.</p><Link className="premium-text-link" href="/solutions">Explore financial operations ↗</Link></article>
      </div>
    </div></section>

    <section className="premium-section premium-work" id="work"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>Selected work</Eyebrow><h2>Work in practice.</h2></div><p>See what we supported and how it helped teams across customer support and finance.</p></div>
      <WorkStories />
      <Link className="premium-text-link premium-all-work" href="/work">View all work summaries ↗</Link>
    </div></section>

    <section className="premium-section"><div className="container premium-oversight">
      <div><Eyebrow>Human oversight</Eyebrow><h2>People stay in control.</h2></div>
      <p>We agree which tasks can be automated and which need a person. Sensitive information, legal questions and financial decisions go to human reviewers under the agreed rules. We track completed work and exceptions with your team.</p>
    </div></section>
    <section className="premium-cta"><div className="container">
      <div><Eyebrow>Start a conversation</Eyebrow><h2>Tell us what needs to run better.</h2></div>
      <ButtonLink href="/contact" variant="dark">Discuss your operation</ButtonLink>
    </div></section>
  </>;
}
