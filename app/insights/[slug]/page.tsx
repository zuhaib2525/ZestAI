import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { CTA, Eyebrow } from "@/components/ui";
import { articles, getArticle } from "@/lib/articles";
import { metadataFor, siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return metadataFor(article.title, article.summary, `/insights/${article.slug}`);
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const articleSchema = {
    "@context": "https://schema.org", "@type": "Article", headline: article.title,
    description: article.summary, datePublished: article.date, dateModified: article.date,
    author: { "@type": "Organization", name: siteConfig.name, ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin } : {}) },
    publisher: { "@type": "Organization", name: siteConfig.name, ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin } : {}) },
    ...(siteConfig.origin && siteConfig.indexable ? { mainEntityOfPage: `${siteConfig.origin}/insights/${article.slug}` } : {}),
  };
  const breadcrumbSchema = siteConfig.origin && siteConfig.indexable ? {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.origin}/` },
      { "@type": "ListItem", position: 2, name: "Insights", item: `${siteConfig.origin}/insights` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${siteConfig.origin}/insights/${article.slug}` },
    ],
  } : null;
  const jsonLd = breadcrumbSchema ? [articleSchema, breadcrumbSchema] : [articleSchema];
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2);

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <section className="page-hero"><div className="container"><Eyebrow light>{article.category}</Eyebrow><h1>{article.title}</h1><p>{article.summary}</p><div className="article-meta" style={{ color: "rgba(255,255,255,.55)", marginTop: 25 }}><time dateTime={article.date}>{new Date(`${article.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" })}</time><span>·</span><span>{article.minutes} min read</span><span>·</span><span>ZestAI</span></div></div></section>
    <section className="page-body"><article className="container article-content">
      {article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
      {article.sources?.length ? <section className="article-sources"><h2>Sources</h2><ul>{article.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} <span aria-hidden="true">↗</span></a></li>)}</ul></section> : null}
      <div className="article-related"><Eyebrow>Continue reading</Eyebrow><div className="insight-list">{related.map((item) => <Link className="insight-row" href={`/insights/${item.slug}`} key={item.slug}><span className="field-help">{item.category}</span><h3>{item.title}</h3><span aria-hidden="true">↗</span></Link>)}</div><p style={{ marginTop: 28 }}><Link className="text-link" href="/insights">All insights <span aria-hidden="true">↗</span></Link></p></div>
    </article></section>
    <CTA title="Bring the idea into your business context." />
  </>;
}
