import Link from "next/link";
import { workExamples } from "@/lib/work-examples";

export function WorkStories({ detailed = false }: { detailed?: boolean }) {
  return <div className={detailed ? "case-grid case-grid-detailed" : "case-grid"}>
    {workExamples.map((story) => <article className="case-card" id={story.id} key={story.id}>
      <div className="case-meta"><span>{story.category}</span><span className="case-dot" aria-hidden="true" /></div>
      <h3>{story.name}</h3>
      <h4>{story.title}</h4>
      <p>{story.work}</p>
      <div className="case-impact"><strong>How it helped</strong><p>{story.impact}</p></div>
      {!detailed && <Link className="case-link" href={`/work#${story.id}`}>See work summary <span aria-hidden="true">↗</span></Link>}
    </article>)}
  </div>;
}
