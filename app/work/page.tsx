import Link from "next/link";
import { EngagementScope, WorkStories } from "@/components/work-stories";
import { Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Selected Work | ZestAI", "Explore the logistics businesses ZestAI has served in India.", "/work");

export default function WorkPage() {
  return <>
    <section className="premium-page-intro"><div className="container">
      <Eyebrow>Selected work</Eyebrow>
      <h1>Logistics in <em>practice.</em></h1>
      <p> ZestAI has served these logistics businesses in India. Explore our freight financial control workflow to see how we deliver.</p>
    </div></section>
    <section className="premium-section premium-work"><div className="container">
      <WorkStories />
      <EngagementScope />
      <p className="premium-all-work"><Link className="premium-text-link" href="/solutions/freight-invoice-audit">Explore the freight audit workflow ↗</Link></p>
    </div></section>
    <section className="premium-cta"><div className="container">
      <div><Eyebrow>Start a conversation</Eyebrow><h2>Discuss your operation.</h2></div>
      <Link className="button button-dark" href="/contact">Get in touch ↗</Link>
    </div></section>
  </>;
}
