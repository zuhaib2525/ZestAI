import { headers } from "next/headers";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, PageHero } from "@/components/ui";
import { formEndpointReady } from "@/lib/form-config";
import { publicContacts } from "@/lib/contacts";
import { metadataFor } from "@/lib/site";
import { TrackedEmailLink } from "@/components/tracked-email-link";

export const metadata = metadataFor("Contact | Discuss Your AI Automation Project", "Tell us about the workflow, system or AI opportunity you are exploring. We will help you identify a sensible next step.", "/contact");

export default async function ContactPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const ready = formEndpointReady("contact");
  return <>
    <PageHero label="Contact" title={<>Let’s build something <em>intelligent.</em></>} description="Tell us what is slowing work down. We will help you work out what to improve first." />
    <section className="page-body"><div className="container contact-grid">
      <aside className="contact-aside"><Eyebrow>Start a conversation</Eyebrow><h2>Bring the challenge. We will bring thoughtful questions.</h2><p>Share the context you can. We will use it to understand whether the problem is a fit and what a sensible first step could be.</p><div className="contact-note"><strong>Based in Malad, Mumbai</strong><br />ZestAI works with businesses in Mumbai and across India.</div><div className="contact-note"><strong>Prefer email?</strong><br /><TrackedEmailLink href={`mailto:${publicContacts.enquiry}`} type="business" location="contact_page">{publicContacts.enquiry}</TrackedEmailLink> receives project enquiries.</div><div className="contact-note"><strong>Already know what you need?</strong><br />Tell us about the systems involved, who uses the workflow and what a better outcome would look like. Please do not include credentials, customer records or confidential material.</div><div className="contact-note"><strong>Privacy first</strong><br />We use the information you provide to review and respond to this enquiry. We do not use this form to subscribe you to marketing.</div></aside>
      <div><ContactForm ready={ready} siteKey={ready ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined} nonce={nonce} /></div>
    </div></section>
  </>;
}
