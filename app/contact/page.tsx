import { headers } from "next/headers";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageHero } from "@/components/ui";
import { formEndpointReady } from "@/lib/form-config";
import { publicContacts } from "@/lib/contacts";
import { metadataFor } from "@/lib/site";
import { TrackedEmailLink } from "@/components/tracked-email-link";

export const metadata = metadataFor("Contact ZestAI | Managed AI Operations", "Contact ZestAI about recurring finance, freight, security compliance or qualified tax-firm operations. Call, email or describe the work your team needs handled.", "/contact");

export default async function ContactPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const ready = formEndpointReady("contact");
  return <>
    <PageHero label="Business enquiry" title={<>Put a recurring operation<br /><em>in capable hands.</em></>} description="Tell us what work arrives each month, what your team needs back and who owns the exceptions." />
    <section className="page-body"><div className="container contact-grid">
      <aside className="contact-aside"><Eyebrow>Talk with ZestAI</Eyebrow><h2>One team for recurring operations.</h2><p>Finance and receivables, freight invoice audits, security questionnaires or specialist tax-firm support.</p><div className="contact-note"><strong>Email</strong><br /><TrackedEmailLink href={`mailto:${publicContacts.enquiry}`} type="business" location="contact_page">{publicContacts.enquiry}</TrackedEmailLink></div><div className="contact-note"><strong>Call</strong><br /><a href={`tel:${publicContacts.phoneHref}`}>{publicContacts.phoneDisplay}</a></div><div className="contact-note"><strong>Keep sensitive data out</strong><br />Do not include credentials, customer records, invoices or confidential material in this first message.</div><div className="contact-note"><strong>Privacy first</strong><br />We use the information you provide to review and respond to this enquiry. We do not use this form to subscribe you to marketing.</div></aside>
      <div><ContactForm ready={ready} siteKey={ready ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined} nonce={nonce} /></div>
    </div></section>
  </>;
}
