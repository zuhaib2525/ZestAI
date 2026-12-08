import Link from "next/link";
import { CTA, PageHero, SectionHeading } from "@/components/ui";
import { articles } from "@/lib/articles";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Insights on Enterprise AI & Automation", "Practical notes on AI automation, agents, systems integration, implementation and responsible operations.", "/insights");

export default function InsightsPage() {
  return <>
    <PageHero label="Insights" title={<>A clearer view of <em>applied AI.</em></>} description="Thoughtful, practical writing for people choosing, building and operating intelligent systems." />
    <section className="section"><div className="container"><SectionHeading label="The reading room" title="Ideas that meet the real work." description="A growing collection of implementation guidance, engineering considerations and perspectives on change." />
      <div className="insight-list">{articles.map((article) => <Link className="insight-row" href={`/insights/${article.slug}`} key={article.slug}><time dateTime={article.date}>{new Date(`${article.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}</time><h3>{article.title}</h3><span aria-hidden="true">↗</span></Link>)}</div>
    </div></section>
    <section className="section" style={{ background: "#e8e7df" }}><div className="container intro-grid"><div><SectionHeading label="Publication principles" title="Clarity over volume." /></div><div className="intro-aside"><p>We publish a small number of useful articles rather than low-quality keyword pages. Each article should have a clear subject, identifiable authoring responsibility, useful internal links and a review date when its claims can change.</p></div></div></section>
    <CTA />
  </>;
}
