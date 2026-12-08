import { CTA, PageHero, SectionHeading } from "@/components/ui";
import { industries } from "@/lib/industries";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Industries | Applied AI & Automation", "Explore industry contexts for AI, intelligent automation and enterprise systems integration.", "/industries");

export default function IndustriesPage() {
  return <>
    <PageHero label="Industry context" title={<>Every business has its own <em>operating logic.</em></>} description="Good automation understands the language, systems and responsibilities of the people doing the work. We adapt our approach to that context." />
    <section className="section"><div className="container"><SectionHeading label="Where capabilities can apply" title="Built for the realities of different kinds of work." description="These are contexts where our capabilities may be useful. Listing an industry does not imply a past client engagement or sector-specific credential." />
      <div className="industries">{industries.map((industry, index) => <article className="industry" key={industry.name}><span>0{index + 1} / Context</span><h3>{industry.name}</h3><p className="field-help" style={{ marginTop: 10 }}>{industry.description}</p></article>)}</div>
    </div></section>
    <section className="section" style={{ background: "#e8e7df" }}><div className="container intro-grid"><div><SectionHeading label="One principle across every sector" title="Make the process legible before automating it." /></div><div className="intro-aside"><p>We begin with process owners and users, understand what the system must protect, and shape the integration so people can see where information came from and what happens next.</p></div></div></section>
    <CTA />
  </>;
}
