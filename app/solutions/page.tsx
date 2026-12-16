import Link from "next/link";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Managed Operations", "Explore managed invoice processing, reconciliation and customer operations.", "/solutions");

export default function SolutionsPage() {
  return <>
    <section className="premium-page-intro"><div className="container">
      <Eyebrow>Our services</Eyebrow><h1>Operations, <em>managed end to end.</em></h1>
      <p>One delivery model combines AI execution, human review and accountability for completed work.</p>
    </div></section>
    <section className="section"><div className="container operations-offer-grid">
      <article className="primary-offer"><span className="premium-overline">Primary service · Finance</span><h2>Financial operations</h2><p>Invoice processing, bill auditing, payment matching, reconciliation and exception handling.</p><Link className="premium-text-link" href="/solutions/invoice-processing">Explore invoice processing ↗</Link></article>
      <article><span className="premium-overline">Customer operations</span><h2>Voice and chat support</h2><p>Manage routine enquiries and route sensitive cases to the right people.</p><Link className="premium-text-link" href="/solutions/customer-support">Explore customer operations ↗</Link></article>
    </div></section>
    <section className="premium-cta"><div className="container"><div><Eyebrow>Start with one workflow</Eyebrow><h2>Discuss a pilot.</h2></div><ButtonLink href="/contact?service=invoice-reconciliation">Discuss your operation</ButtonLink></div></section>
  </>;
}
