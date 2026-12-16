import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientMark, EngagementScope } from "@/components/work-stories";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { workExamples } from "@/lib/work-examples";
import { metadataFor } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return workExamples.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const story = workExamples.find(({ id }) => id === slug);
  return story ? metadataFor(`${story.name} | Freight Financial Operations`, story.context, `/work/${slug}`) : {};
}

export default async function EngagementPage({ params }: Props) {
  const { slug } = await params;
  const story = workExamples.find(({ id }) => id === slug);
  if (!story) notFound();
  return <>
    <section className="premium-page-intro case-intro"><div className="container">
      <Link className="premium-text-link" href="/work">← All engagements</Link>
      <div className="case-intro-mark"><ClientMark story={story} /></div>
      <Eyebrow>{story.category}</Eyebrow><h1>{story.name}</h1>
      <p>Zest AI supported {story.name} with freight auditing and financial operations.</p>
    </div></section>
    <section className="section"><div className="container">
      <div className="premium-oversight engagement-context">
        <div><Eyebrow>Operating context</Eyebrow><h2>Connecting shipment activity to financial control.</h2></div>
        <div><p>{story.context}</p><a className="premium-text-link" href={story.website} target="_blank" rel="noreferrer">Visit {story.name}’s website ↗</a></div>
      </div>
      <EngagementScope />
    </div></section>
    <section className="section engine-light"><div className="container">
      <Eyebrow>Measurement</Eyebrow><h2>How results are measured.</h2>
      <div className="scope-grid">
        <article><h3>Audit coverage</h3><p>Invoices reviewed and value of spend checked against the agreed scope.</p></article>
        <article><h3>Confirmed exceptions</h3><p>Validated discrepancies by type and value, with supporting evidence.</p></article>
        <article><h3>Resolution</h3><p>Open and resolved items, cycle time and credits confirmed by the carrier.</p></article>
      </div>
    </div></section>
    <section className="premium-cta"><div className="container"><div><Eyebrow>Start a conversation</Eyebrow><h2>Discuss your freight audit.</h2></div>
      <ButtonLink href="/contact?service=freight-audit">Request a pilot ↗</ButtonLink></div></section>
  </>;
}
