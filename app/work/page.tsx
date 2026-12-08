import { ClientLogoGrid } from "@/components/client-logo-grid";
import { Eyebrow, PageHero } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Organizations We've Worked With | Zest AI", "Meet a selection of organizations we’ve worked with across industries.", "/work");

export default function WorkPage() {
  return <>
    <PageHero label="Client partners" title={<>Organizations we’ve <em>worked with.</em></>} description="A selection of teams and organizations we’ve worked with across different industries." />
    <section className="page-body"><div className="container">
      <div className="client-work-intro"><Eyebrow>Our clients</Eyebrow><h2>Different teams. Shared ambition.</h2><p>Every collaboration begins with understanding the people, processes and priorities behind the business.</p></div>
      <ClientLogoGrid />
    </div></section>
    <section className="cta-band"><div className="container cta-grid"><div><Eyebrow>Start with the problem</Eyebrow><h2>Let’s make your next project matter.</h2></div><a className="button" href="/contact">Discuss your project <span aria-hidden="true">↗</span></a></div></section>
  </>;
}
