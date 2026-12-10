import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Tax Preparation Operations Support for Qualified Firms",
  "ZestAI supports qualified tax firms with tax document organization, workpaper preparation and recurring workflow administration under professional direction.",
  "/solutions/tax-operations",
);

export default function TaxOperationsPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Tax firm operations · India delivery</Eyebrow><h1>More capacity for tax teams.<br /><em>Clear professional oversight.</em></h1>
      <p>ZestAI supports qualified tax firms with recurring preparation operations: organizing approved source documents, preparing workpapers and keeping client workflows moving under the direction of the firm’s tax professionals.</p>
      <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Discuss tax-firm operations</ButtonLink><ButtonLink href="/solutions" variant="outline">Explore all services</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container service-detail-grid">
      <article><Eyebrow>Operational support</Eyebrow><h2>Keep preparation work organized through the season.</h2><ul><li>Sort and organize client-approved source documents</li><li>Prepare workpapers and structured information for professional review</li><li>Track missing information and client follow-up tasks</li><li>Maintain a queue of work status, owner and next action</li><li>Return organized files and hand-offs to the supervising tax firm</li></ul></article>
      <aside className="service-detail-panel"><span>PROFESSIONAL CONTROL</span><h3>Your tax professional remains in charge.</h3><p>The qualified firm controls tax advice, review, client authorization and filing. ZestAI provides workflow and preparation support under that direction.</p><small>Client consent, approved systems, access and cross-border data handling are agreed before work begins.</small></aside>
    </div></section>
    <section className="section engine-light"><div className="container split-cta"><div><Eyebrow>Recurring seasonal work</Eyebrow><h2>Add capacity around a defined tax workflow.</h2></div><div><p>Tell us the jurisdiction, type of work, seasonal volume, supervising professional, approved systems and review requirements.</p><ButtonLink href="/contact" variant="dark">Discuss qualified-firm support</ButtonLink></div></div></section>
  </>;
}
