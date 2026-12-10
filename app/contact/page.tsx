import { headers } from "next/headers";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageHero } from "@/components/ui";
import { formEndpointReady } from "@/lib/form-config";
import { publicContacts } from "@/lib/contacts";
import { metadataFor } from "@/lib/site";
import { TrackedEmailLink } from "@/components/tracked-email-link";

export const metadata = metadataFor("Work with ZestAI", "Discuss a scoped pilot for managed invoice reconciliation. Share the work, systems involved and approximate monthly workload.", "/contact");

export default async function ContactPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const ready = formEndpointReady("contact");
  return <>
    <PageHero label="Pilot inquiry" title={<>Give us the work.<br /><em>We’ll focus on the outcome.</em></>} description="Tell us about the document-intensive workflow you want to improve and the volume you handle each month." />
    <section className="page-body"><div className="container contact-grid">
      <aside className="contact-aside"><Eyebrow>Explore a pilot</Eyebrow><h2>Start with one recurring workflow.</h2><p>A good first conversation defines the inputs, exception types, review needs and current baseline.</p><div className="contact-note"><strong>Prefer email?</strong><br /><TrackedEmailLink href={"mailto:" + publicContacts.enquiry} type="business" location="contact_page">{publicContacts.enquiry}</TrackedEmailLink> receives pilot enquiries.</div><div className="contact-note"><strong>Keep sensitive data out</strong><br />Do not include credentials, customer records, invoices or confidential material in this first message.</div><div className="contact-note"><strong>Privacy first</strong><br />We use the information you provide to review and respond to this enquiry. We do not use this form to subscribe you to marketing.</div></aside>
      <div><ContactForm ready={ready} siteKey={ready ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined} nonce={nonce} /></div>
    </div></section>
  </>;
}
