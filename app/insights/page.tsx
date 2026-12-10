import Link from "next/link";
import { CTA, PageHero, SectionHeading } from "@/components/ui";
import { articles } from "@/lib/articles";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Insights on AI-Native Operations", "Practical perspectives on finance operations, freight auditing, security evidence and qualified tax-firm workflows.", "/insights");

export default function InsightsPage() {
  return <>
    <PageHero label="Insights" title={<>Clear thinking for <em>critical operations.</em></>} description="Perspectives on finance, freight, security and tax-firm operations for leaders responsible for getting work done." />
    <section className="section"><div className="container"><SectionHeading label="The reading room" title="Ideas that meet the real work." description="Practical guidance for teams handing recurring operations to an AI-native service partner." />
      <div className="insight-list">{articles.map((article) => <Link className="insight-row" href={`/insights/${article.slug}`} key={article.slug}><time dateTime={article.date}>{new Date(`${article.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}</time><h3>{article.title}</h3><span aria-hidden="true">↗</span></Link>)}</div>
    </div></section>
    <section className="section" style={{ background: "#e8e7df" }}><div className="container intro-grid"><div><SectionHeading label="How we think" title="Make the work easier to own." /></div><div className="intro-aside"><p>AI creates value when it sits inside a well-run operation: the source is clear, the business rules are understood, exceptions have owners and the finished work reaches the right person.</p></div></div></section>
    <CTA />
  </>;
}
