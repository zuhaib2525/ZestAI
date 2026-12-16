import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientMark } from "@/components/work-stories";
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
  return story ? metadataFor(story.name, story.work, `/work/${slug}`) : {};
}

export default async function EngagementPage({ params }: Props) {
  const { slug } = await params;
  const story = workExamples.find(({ id }) => id === slug);
  if (!story) notFound();
  return <>
    <section className="premium-page-intro case-intro"><div className="container">
      <Link className="premium-text-link" href="/work">← All engagements</Link>
      <div className="case-intro-mark"><ClientMark story={story} /></div>
      <Eyebrow>{story.category}</Eyebrow>
      <h1>{story.name}</h1>
      <p>{story.title}</p>
    </div></section>
    <section className="section"><div className="container case-detail-grid">
      {[["The challenge", story.problem], ["Work performed", story.work], ["Outcome", story.outcome], ["Human oversight", story.review]].map(([label, text], index) =>
        <article key={label}><span className="premium-overline">0{index + 1}</span><h2>{label}</h2><p>{text}</p></article>
      )}
    </div><div className="container case-source"><a className="premium-text-link" href={story.website} target="_blank" rel="noreferrer">Visit {story.name}’s website ↗</a></div></section>
    <section className="premium-cta"><div className="container">
      <div><Eyebrow>Start a conversation</Eyebrow><h2>Discuss your workflow.</h2></div>
      <ButtonLink href={story.category === "Financial operations" ? "/contact?service=invoice-reconciliation" : "/contact?service=customer-operations"}>Discuss a pilot ↗</ButtonLink>
    </div></section>
  </>;
}
