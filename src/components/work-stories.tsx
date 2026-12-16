import Image from "next/image";
import Link from "next/link";
import { auditWork, workExamples } from "@/lib/work-examples";
import { Eyebrow } from "@/components/ui";

export function ClientMark({ story }: { story: (typeof workExamples)[number] }) {
  return <div className={`case-logo case-logo-${story.id}`}>
    <Image src={story.logo} alt={`${story.name} logo`} width={180} height={100} unoptimized />
  </div>;
}

export function WorkStories() {
  return <div className="engagement-list">
    {workExamples.map((story, index) => <article className="engagement-row" key={story.id}>
      <div className="engagement-identity">
        <span className="engagement-number">0{index + 1} / SELECTED WORK</span>
        <ClientMark story={story} />
        <span className="premium-overline">{story.category}</span>
        <h3>{story.name}</h3>
      </div>
      <div className="engagement-copy">
        <h4>Freight auditing and financial operations</h4>
        <p>Zest AI supported {story.name} with freight auditing and financial operations. {story.context}</p>
        <Link className="premium-text-link" href={`/work/${story.id}`}>Explore the engagement ↗</Link>
      </div>
    </article>)}
  </div>;
}

export function EngagementScope() {
  return <div className="engagement-scope">
    <div className="premium-section-heading"><div><Eyebrow>Delivery scope</Eyebrow><h2>What the work involves.</h2></div>
      <p>Our freight financial control workflow connects audit findings to evidence and reviewed results.</p></div>
    <div className="scope-grid">{auditWork.map(([title, copy], index) => <article key={title}>
      <span className="premium-overline">0{index + 1}</span><h3>{title}</h3><p>{copy}</p>
    </article>)}</div>
    <p className="case-disclosure">For invoice reference fields, see the <a className="premium-text-link" href="https://documents.gs1us.org/adobe/assets/deliver/urn%3Aaaid%3Aaem%3Abe9b2f04-5dd0-4c9e-9bc5-2aafddce141f/Guideline-GS1-US-Motor-Carrier-Invoice-Guide-X12-210.pdf" target="_blank" rel="noreferrer">GS1 US freight invoice guide ↗</a>.</p>
  </div>;
}
