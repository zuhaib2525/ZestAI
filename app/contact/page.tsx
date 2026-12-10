import { headers } from "next/headers";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageHero } from "@/components/ui";
import { formEndpointReady } from "@/lib/form-config";
import { publicContacts } from "@/lib/contacts";
import { metadataFor } from "@/lib/site";
import { TrackedEmailLink } from "@/components/tracked-email-link";

export const metadata = metadataFor("Request a Pilot | ZestAI Financial Operations", "Discuss a pilot for freight invoice auditing and cost recovery, accounts payable exception management, or supplier and payment reconciliation.", "/contact");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const params = await searchParams;
  const requestedService = Array.isArray(params.service) ? params.service[0] : params.service;
  const serviceValues = ["freight-audit", "ap-exceptions", "supplier-reconciliation", "other", "not-sure"] as const;
  const initialService = serviceValues.find((service) => service === requestedService) ?? "not-sure";
  const ready = formEndpointReady("contact");
  return <>
    <PageHero label="Pilot inquiry" title={<>Start with one recurring<br /><em>operations queue.</em></>} description="Tell us what arrives, which records are available and what a complete result looks like. We will discuss scope, readiness and review boundaries with you." />
    <section className="page-body"><div className="container contact-grid">
      <aside className="contact-aside"><Eyebrow>Discuss your operations</Eyebrow><h2>Three services. One focused market.</h2><p>Freight invoice auditing and cost recovery, accounts payable exception management, and supplier and payment reconciliation.</p><div className="contact-note"><strong>Email</strong><br /><TrackedEmailLink href={`mailto:${publicContacts.enquiry}`} type="business" location="contact_page">{publicContacts.enquiry}</TrackedEmailLink></div><div className="contact-note"><strong>Call</strong><br /><a href={`tel:${publicContacts.phoneHref}`}>{publicContacts.phoneDisplay}</a></div><div className="contact-note"><strong>Keep sensitive data out</strong><br />Do not include credentials, customer records, invoices or confidential material in this first message.</div><div className="contact-note"><strong>Pilot scope</strong><br />We confirm service readiness, approved records, data handling, review ownership and boundaries before a pilot starts.</div></aside>
      <div><ContactForm ready={ready} initialService={initialService} siteKey={ready ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined} nonce={nonce} /></div>
    </div></section>
  </>;
}
