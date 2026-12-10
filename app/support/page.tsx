import { headers } from "next/headers";
import { SupportForm } from "@/components/support-form";
import { Eyebrow, PageHero } from "@/components/ui";
import { formEndpointReady } from "@/lib/form-config";
import { publicContacts } from "@/lib/contacts";
import { metadataFor } from "@/lib/site";
import { TrackedEmailLink } from "@/components/tracked-email-link";

export const metadata = metadataFor("ZestAI Support", "Contact the ZestAI support team by form, email or phone. Share the page or service request that needs attention.", "/support");

export default async function SupportPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const ready = formEndpointReady("support");
  return <>
    <PageHero label="Support" title={<>Let’s get you <em>unstuck.</em></>} description="Tell us what you need help with. We’ll make sure the right person has the context to respond." />
    <section className="page-body"><div className="container contact-grid support-grid">
      <aside className="contact-aside"><Eyebrow>Support desk</Eyebrow><h2>Clear details help us move faster.</h2><p>Share the issue, what you expected to happen and what happened instead. Please leave passwords, access tokens and sensitive records out of the form.</p><div className="contact-note"><strong>Email</strong><br /><TrackedEmailLink href={`mailto:${publicContacts.support}`} type="support" location="support_page">{publicContacts.support}</TrackedEmailLink></div><div className="contact-note"><strong>Call</strong><br /><a href={`tel:${publicContacts.phoneHref}`}>{publicContacts.phoneDisplay}</a></div><div className="contact-note"><strong>What happens next?</strong><br />Your request is routed to the support inbox. If online delivery is unavailable, the form will show the direct address.</div></aside>
      <div><SupportForm ready={ready} siteKey={ready ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined} nonce={nonce} /></div>
    </div></section>
  </>;
}
