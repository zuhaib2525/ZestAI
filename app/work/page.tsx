import { ClientLogoGrid } from "@/components/client-logo-grid";
import { Eyebrow, PageHero } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Selected Client Relationships | ZestAI", "Explore selected organizations ZestAI has supported across finance, consumer products, real estate and specialist business services.", "/work");

export default function WorkPage() {
  return <>
    <PageHero label="Selected client relationships" title={<>Experience built with <em>established organizations.</em></>} description="A selection of organizations ZestAI has supported through past business engagements." />
    <section className="page-body"><div className="container">
      <div className="client-work-intro"><Eyebrow>Selected experience</Eyebrow><h2>Trusted to contribute behind the scenes.</h2><p>Our work spans teams in financial services, consumer products, real estate and specialist business services. Names and marks are displayed for identification only and do not imply endorsement.</p></div>
      <ClientLogoGrid />
    </div></section>
    <section className="cta-band"><div className="container cta-grid"><div><Eyebrow>Recurring operations</Eyebrow><h2>Give us a workflow to own.</h2></div><a className="button" href="/contact">Discuss your operation <span aria-hidden="true">↗</span></a></div></section>
  </>;
}
