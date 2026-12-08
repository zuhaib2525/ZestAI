import { headers } from "next/headers";
import { CareersForm } from "@/components/careers-form";
import { CTA, Eyebrow, PageHero } from "@/components/ui";
import { formEndpointReady } from "@/lib/form-config";
import { publicContacts } from "@/lib/contacts";
import { metadataFor } from "@/lib/site";
import { TrackedEmailLink } from "@/components/tracked-email-link";

export const metadata = metadataFor("Careers at Zest AI", "Join a team building intelligent systems that redefine how businesses operate. Explore our culture and share a general application.", "/careers");

export default async function CareersPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const ready = formEndpointReady("careers");
  return <>
    <PageHero label="Careers" title={<>Build systems that make work <em>more human.</em></>} description="We are building intelligent systems that redefine how businesses operate. Join us." />
    <section className="page-body"><div className="container">
      <div className="intro-grid"><div><Eyebrow>Why join us</Eyebrow><h2 style={{ font: "400 clamp(42px, 6vw, 76px)/.98 var(--serif)", margin: "20px 0 0" }}>Make thoughtful technology useful in the real world.</h2></div><div className="intro-aside"><p>Our work brings engineering, AI, operations and business thinking together. We value clear communication, curiosity, craft and care for the people who will live with what we build.</p><p>We want a culture where people can question assumptions, learn from testing and take responsibility for the quality of their work.</p></div></div>
      <div className="career-block" style={{ marginTop: 85 }}><h2>How we work</h2><div><ul><li>Work from a real customer or operational need.</li><li>Make complicated ideas understandable to others.</li><li>Build with accessibility, security and privacy in mind.</li><li>Test assumptions and share what did not work.</li><li>Respect different perspectives and disciplines.</li></ul></div></div>
      <div className="career-block"><h2>Opportunities</h2><div><p>Open positions will be listed here after role scope, employment location, compensation and application process are confirmed. No vacancies are listed at this time.</p><div className="position-row"><strong>AI and machine learning engineering</strong><span>Future opportunity area</span></div><div className="position-row"><strong>Automation and software engineering</strong><span>Future opportunity area</span></div><div className="position-row"><strong>Product, consulting and business development</strong><span>Future opportunity area</span></div><div className="position-row"><strong>Internships</strong><span>Future opportunity area</span></div></div></div>
      <div style={{ marginTop: 80 }}><Eyebrow>General application</Eyebrow><h2 style={{ font: "400 clamp(35px,5vw,57px)/1 var(--serif)", margin: "17px 0 13px" }}>Tell us a little about your work.</h2><p className="field-help" style={{ marginBottom: 28 }}>The form checks your details before submission. If online delivery is unavailable, email <TrackedEmailLink href={`mailto:${publicContacts.careers}`} type="careers" location="careers_page">{publicContacts.careers}</TrackedEmailLink> directly.</p><CareersForm ready={ready} siteKey={ready ? process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY : undefined} nonce={nonce} /></div>
    </div></section>
    <CTA title="Curious about the work?" description="We are happy to talk about the kinds of problems we are building for." />
  </>;
}
