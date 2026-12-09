import { headers } from "next/headers";
import { CTA, Eyebrow, PageHero } from "@/components/ui";
import { FounderSpotlight } from "@/components/founder-spotlight";
import { metadataFor, siteConfig } from "@/lib/site";

export const metadata = metadataFor(
  "About ZestAI & Founder Tanvi Chugh",
  "Meet Tanvi Chugh, founder of ZestAI. Her automation experience, several years working with Morgan Stanley and MBA from ISB Hyderabad shape a business-first approach to intelligent workflows.",
  "/about",
);

const principles = [
  ["Start with the work", "Map the task, the people around it and where context gets lost. Choose technology after the problem is clear."],
  ["Give AI the right job", "Use AI where interpretation helps. Keep rules explicit, validate important outputs and make uncertainty visible."],
  ["Design for the whole flow", "Connect the steps before and after the model: permissions, systems, review, exceptions and ownership."],
  ["Leave people in control", "Make it clear what the system did, why it did it and when a person needs to decide."],
];

const founderJourney = [
  { marker: "01", label: "Business foundation", title: "MBA · ISB Hyderabad", text: "Tanvi’s MBA shaped a business-first lens: begin with the outcome, understand the people and process, then decide where technology belongs." },
  { marker: "02", label: "Years at Morgan Stanley", title: "A close view of complex work", text: "Several years with Morgan Stanley gave Tanvi experience in an environment where precision, coordination and dependable systems matter every day." },
  { marker: "03", label: "Building ZestAI", title: "From repetitive work to forward motion", text: "She started ZestAI to bring that perspective to automation: connect the steps around a task, keep important decisions visible and give teams less manual work to carry." },
];

export default async function AboutPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const founder = {
    "@context": "https://schema.org",
    "@type": "Person",
    ...(siteConfig.origin && siteConfig.indexable ? { "@id": `${siteConfig.origin}/about#tanvi-chugh` } : {}),
    name: "Tanvi Chugh",
    jobTitle: "Founder",
    worksFor: { "@type": "Organization", name: siteConfig.name, alternateName: siteConfig.alternateName, ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin } : {}) },
    alumniOf: { "@type": "EducationalOrganization", name: "Indian School of Business", address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" } },
    knowsAbout: ["AI automation", "Business process automation", "Intelligent workflows"],
    description: "Tanvi Chugh brings deep experience in automation, several years working with Morgan Stanley, and an MBA from the Indian School of Business in Hyderabad to her work building ZestAI.",
  };

  return <>
    <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(founder).replace(/</g, "\\u003c") }} />
    <PageHero label="The founder behind ZestAI" title={<>Automation that gives people room to <em>think bigger.</em></>} description="Tanvi Chugh built ZestAI around a question: what could your team do if technology carried the repetitive work between decisions?" />
    <section className="page-body"><div className="container">
      <FounderSpotlight variant="full" />

      <div className="founder-journey">
        <div className="founder-journey-heading"><Eyebrow>The path to ZestAI</Eyebrow><h2>Business insight. Enterprise experience. A company built to make work move.</h2></div>
        <div className="founder-journey-grid">{founderJourney.map((step) => <article className="founder-journey-card" key={step.marker}><span>{step.marker}</span><small>{step.label}</small><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
      </div>

      <div className="founder-manifesto">
        <Eyebrow>A point of view</Eyebrow>
        <p className="founder-manifesto-statement">You shouldn’t need a team of people to keep your tools talking to each other.</p>
        <p>That is the difference between adding another AI tool and designing a better operating flow. Automation should make the work around good decisions quieter, clearer and easier to own.</p>
      </div>

      <div className="intro-grid founder-vision">
        <div><Eyebrow>The idea behind ZestAI</Eyebrow><h2>AI should move the work forward—not make the work harder to trust.</h2></div>
        <div className="intro-aside"><p>ZestAI brings process understanding, automation and systems integration into one practice. We look for work that repeats, context that gets lost and steps that hold a team back.</p><p>Then we design an intelligent workflow around the real operating environment: the tools already in place, the people who own the outcome and the moments that still need human judgement.</p></div>
      </div>

      <div className="founder-approach">
        <div className="founder-approach-heading"><Eyebrow>How we build</Eyebrow><h2>Ambition, with its feet on the floor.</h2><p>Bold about what technology can change. Exacting about how it earns trust.</p></div>
        <div className="method-grid">{principles.map(([title, text], index) => <div className="method-step" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>

      <div className="career-block founder-future"><h2>The future we’re building toward</h2><div><p>Operations should feel less like a relay race between inboxes and more like a connected system with a clear next step. People should be able to see what happened, trust what the system prepared and spend their attention where it changes the outcome.</p><p>That is the work Tanvi started ZestAI to do: make intelligent automation feel less like another tool to manage and more like work finally moving.</p></div></div>
    </div></section>
    <CTA title="Show us where work gets stuck." description="We’ll help you identify the hand-off, repeated task or AI opportunity that could make the biggest difference to your team." />
  </>;
}
