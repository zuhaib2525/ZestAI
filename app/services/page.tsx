import Link from "next/link";
import { CTA, PageHero, SectionHeading } from "@/components/ui";
import { metadataFor } from "@/lib/site";
import { services } from "@/lib/services";

export const metadata = metadataFor("AI Automation Services in Mumbai & India", "Looking for an AI automation agency? Explore workflow automation, customer support automation, AI agents and custom software for Mumbai and India businesses.", "/services");

export default function ServicesPage() {
  return <>
    <PageHero label="Services" title={<>Intelligence that fits <em>the way you work.</em></>} description="AI automation, systems integration and engineering services for teams ready to improve how business gets done." />
    <section className="section"><div className="container">
      <SectionHeading label="Capabilities" title="From a first question to a system in operation." description="Choose a focused service or bring us a wider transformation challenge. We shape the work around your operating context." />
      <div className="service-grid">{services.map((service, index) => <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}><span className="service-icon" aria-hidden="true">{["↗", "⌘", "✳", "⌗", "◌", "◎", "⌘", "⇄", "✦", "▤", "↗", "◈"][index]}</span><div><h3>{service.title}</h3><p>{service.short}</p></div><span className="card-arrow" aria-hidden="true">↗</span></Link>)}</div>
    </div></section>
    <section className="section" style={{ background: "#e8e7df" }}><div className="container intro-grid"><div><SectionHeading label="Our approach" title="We make limits part of the design." /></div><div className="intro-aside"><p>Every service includes an honest look at data readiness, system dependencies, review needs and operational ownership. Potential benefits depend on the process and implementation; we do not promise a specific financial result.</p></div></div></section>
    <CTA />
  </>;
}
