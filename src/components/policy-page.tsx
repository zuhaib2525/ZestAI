import { PageHero } from "@/components/ui";

export type PolicySection = { heading: string; paragraphs?: string[]; bullets?: string[] };

export function PolicyPage({ title, description, sections }: { title: string; description: string; sections: PolicySection[] }) {
  return <>
    <PageHero label="Company information" title={<>{title}</>} description={description} />
    <section className="page-body"><div className="container">
      <div className="legal-banner"><strong>Configurable launch draft.</strong> This page describes the current website implementation where stated. Replace every bracketed item, confirm actual company practices and obtain qualified legal review before publication. It is not legal advice or an approved policy.</div>
      <article className="body-copy">
        {sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}</section>)}
      </article>
    </div></section>
  </>;
}
