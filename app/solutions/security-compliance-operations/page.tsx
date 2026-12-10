import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Security Questionnaire and Evidence Operations",
  "ZestAI manages customer security questionnaires, organizes approved control evidence, routes uncertain answers to qualified review and tracks recurring requests.",
  "/solutions/security-compliance-operations",
);

export default function SecurityComplianceOperationsPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Security compliance · specialist operations</Eyebrow><h1>Customer security requests,<br /><em>kept moving and in order.</em></h1>
      <p>ZestAI organizes customer questionnaires and recurring evidence requests from your approved security materials. Qualified security professionals review answers that require judgement before they are returned.</p>
      <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Discuss compliance operations</ButtonLink><ButtonLink href="/solutions" variant="outline">Explore all services</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container service-detail-grid">
      <article><Eyebrow>Questionnaires and evidence</Eyebrow><h2>Prepared from the evidence your team approves.</h2><ul><li>Organize policies, control descriptions and supporting evidence</li><li>Draft questionnaire answers from an approved source set</li><li>Trace each answer to its supporting material</li><li>Route new, ambiguous or sensitive questions to a qualified reviewer</li><li>Track customer requests, due dates and recurring updates</li></ul></article>
      <aside className="service-detail-panel"><span>YOU RECEIVE</span><h3>Completed responses with a review trail.</h3><p>See the source behind each answer, the items that need your judgement and the next request on the calendar.</p><small>Final security positions, attestations and customer commitments remain with your authorized security owner.</small></aside>
    </div></section>
    <section className="section engine-light"><div className="container split-cta"><div><Eyebrow>Specialist review</Eyebrow><h2>Support the security team without losing control of the answer.</h2></div><div><p>Your organization controls the approved evidence, response standards and people authorized to approve security statements. ZestAI coordinates preparation and follow-through.</p><ButtonLink href="/contact" variant="dark">Scope a security workflow</ButtonLink></div></div></section>
  </>;
}
