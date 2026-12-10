import Link from "next/link";
import { CTA, PageHero, SectionHeading } from "@/components/ui";
import { articles } from "@/lib/articles";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Insights on Supply-Chain Financial Operations", "Practical perspectives on freight invoice auditing, accounts payable exceptions, supplier reconciliation and AI-native service delivery.", "/insights");

export default function InsightsPage() {
  return <>
    <PageHero label="Insights" title={<>Clear thinking for <em>supply-chain finance.</em></>} description="Perspectives on freight auditing, payable exceptions and supplier reconciliation for leaders responsible for verified financial operations." />
    <section className="section"><div className="container"><SectionHeading label="The reading room" title="Ideas that meet the real work." description="Practical guidance for teams evaluating recurring financial operations and AI-native service delivery." />
      <div className="insight-list">{articles.map((article) => <Link className="insight-row" href={`/insights/${article.slug}`} key={article.slug}><time dateTime={article.date}>{new Date(`${article.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}</time><h3>{article.title}</h3><span aria-hidden="true">↗</span></Link>)}</div>
    </div></section>
    <section className="section" style={{ background: "#e8e7df" }}><div className="container intro-grid"><div><SectionHeading label="How we think" title="Make the work easier to own." /></div><div className="intro-aside"><p>AI creates value when it sits inside a well-run operation: the source is clear, the business rules are understood, exceptions have owners and the finished work reaches the right person.</p></div></div></section>
    <CTA />
  </>;
}
