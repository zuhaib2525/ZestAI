import Image from "next/image";
import Link from "next/link";
import { workExamples } from "@/lib/work-examples";

export function ClientMark({ story }: { story: (typeof workExamples)[number] }) {
  return <div className={`case-logo case-logo-${story.id}`}>
    <Image src={story.logo} alt={`${story.name} logo`} width={180} height={100} unoptimized />
  </div>;
}

export function WorkStories() {
  return <div className="case-grid logistics-case-grid">
    {workExamples.map((story) => <article className="case-card" key={story.id}>
      <ClientMark story={story} />
      <div className="case-meta">{story.category}</div>
      <h3>{story.name}</h3>
      <p>{story.description}</p>
      <a className="case-link" href={story.website} target="_blank" rel="noreferrer">Visit company website ↗</a>
    </article>)}
  </div>;
}
