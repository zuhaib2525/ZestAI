import Link from "next/link";
import { ButtonLink, Eyebrow, PageHero } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Managed Customer Support Automation", "See how ZestAI manages routine voice and chat enquiries with human review for sensitive cases.", "/solutions/customer-support");

export default function CustomerSupportPage() {
  return <>
    <PageHero label="Customer operations" title={<>Managed voice and <em>chat support.</em></>} description="We help support teams handle repetitive enquiries and keep people in charge of sensitive cases." />
    <section className="premium-section"><div className="container">
      <div className="premium-section-heading"><div><Eyebrow>How it works</Eyebrow><h2>From enquiry to resolution.</h2></div><p>We agree on the questions, approved information and escalation rules before managing the workflow.</p></div>
      <div className="premium-offer-grid">
        <article><span className="premium-overline">Routine enquiries</span><h3>Automate repeat questions</h3><p>Voice and chat workflows can answer basic questions using approved information and route requests to the right queue.</p></article>
        <article><span className="premium-overline">Human review</span><h3>Escalate sensitive cases</h3><p>Legal, financial and sensitive matters go to people for review, with the conversation context available.</p></article>
      </div>
      <p className="premium-all-work"><Link className="premium-text-link" href="/work">See customer work summaries ↗</Link></p>
    </div></section>
    <section className="premium-cta"><div className="container"><div><Eyebrow>Start a conversation</Eyebrow><h2>Discuss your support workflow.</h2></div><ButtonLink href="/contact?service=customer-operations" variant="dark">Discuss your operation</ButtonLink></div></section>
  </>;
}
