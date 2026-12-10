import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Potential Expansion Areas | ZestAI",
  "Invoice reconciliation is a proposed starting point. Logistics document operations and customer operations are possible areas for future validation, not current ZestAI services.",
  "/industries",
);

export default function IndustriesPage() {
  return <>
    <header className="content-hero content-hero-compact"><div className="container content-hero-inner">
      <Eyebrow light>Possible future directions</Eyebrow><h1>Expand only after<br /><em>the first workflow is proven.</em></h1>
      <p>ZestAI is exploring invoice reconciliation as a proposed initial focus. These adjacent areas are ideas for customer discovery, not established capabilities or active services.</p>
    </div></header>
    <section className="section"><div className="container">
      <div className="future-grid">
        <article><span>Potential area 01</span><h2>Logistics document operations</h2><p>Investigate repetitive document checks, record matching and exception follow-up where a customer can define an accepted outcome.</p></article>
        <article><span>Potential area 02</span><h2>Customer operations</h2><p>Investigate one narrow, document-heavy workflow only after discovery confirms a real buyer, existing budget and safe review process.</p></article>
      </div>
      <div className="industry-current-note"><Eyebrow>Current focus</Eyebrow><p>Managed invoice reconciliation is also a hypothesis. Customer discovery will determine whether it is the right first market.</p><ButtonLink href="/solutions/invoice-reconciliation" variant="dark">Explore the proposed focus</ButtonLink></div>
    </div></section>
  </>;
}
