import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { CTA, Eyebrow, PageHero } from "@/components/ui";
import Link from "next/link";
import { getService, services } from "@/lib/services";
import { metadataFor, siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return metadataFor(service.title, `${service.title} for businesses in Malad and Mumbai, with delivery across India. ${service.short}`, `/services/${service.slug}`);
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const serviceSchema = {
    "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.intro,
    provider: { "@type": "Organization", name: siteConfig.name, alternateName: siteConfig.alternateName, ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin } : {}) },
    areaServed: [{ "@type": "Place", name: "Malad, Mumbai", containedInPlace: { "@type": "City", name: "Mumbai" } }, { "@type": "City", name: "Mumbai" }, { "@type": "Country", name: "India" }],
    ...(siteConfig.origin && siteConfig.indexable ? { url: `${siteConfig.origin}/services/${service.slug}` } : {}),
  };
  const breadcrumbSchema = siteConfig.origin && siteConfig.indexable ? {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.origin}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.origin}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${siteConfig.origin}/services/${service.slug}` },
    ],
  } : null;
  const jsonLd = breadcrumbSchema ? [serviceSchema, breadcrumbSchema] : [serviceSchema];

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <PageHero label="Service" title={<>{service.title.split(" ").slice(0, -1).join(" ")} <em>{service.title.split(" ").slice(-1)}</em></>} description={service.intro} />
    <section className="page-body"><div className="container">
      <div className="body-copy"><Eyebrow>Business problem</Eyebrow><h2>Start with what is slowing work down.</h2><p>{service.problem}</p><h2>A solution shaped around your context.</h2><p>{service.solution}</p><h2>How the technology works</h2><p>{service.how}</p></div>
      <div className="service-detail-grid">
        <div className="service-detail-card"><strong>Business applications</strong>{service.applications.map((item) => <p key={item}>↗ {item}</p>)}</div>
        <div className="service-detail-card"><strong>Potential benefits</strong>{service.benefits.map((item) => <p key={item}>↗ {item}</p>)}</div>
        <div className="service-detail-card"><strong>Considerations</strong>{service.limitations.map((item) => <p key={item}>↗ {item}</p>)}</div>
      </div>
      <div className="body-copy"><h2>A clear implementation path</h2><ol><li>Understand the workflow, users, constraints and data.</li><li>Agree on the design, boundaries, evaluation cases and owners.</li><li>Build and test the smallest useful implementation.</li><li>Review real-world behavior, resolve exceptions and plan ongoing support.</li></ol><p>We propose the right level of delivery after we understand the scope. Timelines and outcomes depend on system access, data quality, vendor constraints and the decisions made during discovery.</p></div>
      <div className="body-copy"><Eyebrow>Connected capabilities</Eyebrow><h2>Related AI automation services</h2><ul>{relatedServices.map((item) => <li key={item.slug}><Link className="text-link" href={`/services/${item.slug}`}>{item.title} <span aria-hidden="true">↗</span></Link></li>)}</ul><p>Explore the <Link className="text-link" href="/services">full range of AI automation and software services</Link>, or <Link className="text-link" href="/contact">talk with ZestAI about your workflow</Link>.</p></div>
    </div></section>
    <CTA title={`Talk with us about ${service.title.toLowerCase()}.`} description="Bring your workflow, questions and constraints. We will help you decide what a sensible first step looks like." serviceCategory={service.slug} />
  </>;
}
