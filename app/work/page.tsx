import Link from "next/link";
import { WorkStories } from "@/components/work-stories";
import { Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Selected Work | ZestAI", "Explore ZestAI's customer support and financial operations engagements and the work they supported.", "/work");

export default function WorkPage() {
  return <>
    <section className="premium-page-intro"><div className="container">
      <Eyebrow>Selected work</Eyebrow>
      <h1>Work in <em>practice.</em></h1>
      <p> A brief look at the operations we supported and how the work helped each team.</p>
    </div></section>
    <section className="premium-section premium-work"><div className="container">
      <WorkStories detailed />
      <p className="case-disclosure">Summaries are based on ZestAI’s account of the engagements. Client names identify past work and do not imply endorsement.</p>
    </div></section>
    <section className="premium-cta"><div className="container">
      <div><Eyebrow>Start a conversation</Eyebrow><h2>Discuss your operation.</h2></div>
      <Link className="button button-dark" href="/contact">Get in touch ↗</Link>
    </div></section>
  </>;
}
