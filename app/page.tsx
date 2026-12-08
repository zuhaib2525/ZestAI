import Link from "next/link";
import { headers } from "next/headers";
import { HeroExperience } from "@/components/hero-experience";
import { ButtonLink, CTA, Eyebrow, SectionHeading } from "@/components/ui";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";
import { articles } from "@/lib/articles";
import { siteConfig } from "@/lib/site";
import { ClientLogoGrid } from "@/components/client-logo-grid";
import { publicContacts } from "@/lib/contacts";

export const metadata = {
  title: "Enterprise AI & Automation Consultancy",
  description: "Zest AI helps businesses connect artificial intelligence, intelligent automation and enterprise systems around the work that matters.",
  ...(siteConfig.origin && siteConfig.indexable ? { alternates: { canonical: "/" } } : {}),
};

const problems = [
  { title: "Work scattered across tools", text: "People repeat the same updates between inboxes, spreadsheets and systems that do not share context." },
  { title: "Good data, hard to use", text: "Important information is locked in documents, policies and records that are difficult to search and act on." },
  { title: "Growing volume, fixed capacity", text: "Teams need a better way to triage, route and prepare work without losing the care that complex decisions require." },
  { title: "AI pilots without a path forward", text: "A promising demonstration still needs the right data, integrations, controls and operating owner to become useful." },
];

const method = [
  { number: "01", title: "Understand", text: "See the work as people do it. Map the process, goals, constraints and points that need human judgement." },
  { number: "02", title: "Shape", text: "Choose a suitable pattern, define success and agree how the system should handle uncertainty." },
  { number: "03", title: "Engineer", text: "Build the integration, workflow and safeguards around the systems your team already uses." },
  { number: "04", title: "Improve", text: "Evaluate with real tasks, support the rollout and evolve the solution with its owners." },
];

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": siteConfig.indexable && siteConfig.origin ? `${siteConfig.origin}/#organization` : undefined,
    name: siteConfig.name,
    description: siteConfig.description,
    ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin } : {}),
    contactPoint: [
      { "@type": "ContactPoint", contactType: "business enquiries", email: publicContacts.enquiry, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "careers", email: publicContacts.careers, availableLanguage: "English" },
      { "@type": "ContactPoint", contactType: "customer support", email: publicContacts.support, availableLanguage: "English" },
    ],
    knowsAbout: ["Artificial intelligence", "Intelligent automation", "Enterprise systems integration", "AI consulting"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    ...(siteConfig.origin && siteConfig.indexable ? { url: siteConfig.origin, publisher: { "@id": `${siteConfig.origin}/#organization` } } : {}),
  };

  return (
    <>
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify([org, website]).replace(/</g, "\\u003c") }} />
      <HeroExperience />

      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <div><Eyebrow>Business first. Intelligence by design.</Eyebrow><h2>Technology should make good work <span className="serif" style={{ color: "#668153", fontStyle: "italic" }}>flow.</span></h2></div>
            <div className="intro-aside"><p>We help business and technology leaders turn operational friction into clear, connected systems. The work starts with understanding the process, then choosing technology that earns its place.</p><ButtonLink href="/about" variant="outline">How we work</ButtonLink></div>
          </div>
          <div className="stat-strip" style={{ marginTop: 64 }}>
            {["Start with the work", "Use AI with intent", "Keep people in control", "Design for operation"].map((item, i) => <div className="stat-item" key={item}><strong>0{i + 1} / {item}</strong><span>{["Business context", "Practical application", "Clear hand-offs", "Long-term ownership"][i]}</span></div>)}
          </div>
        </div>
      </section>

      <section className="section client-home-section">
        <div className="container">
          <div className="client-home-heading"><Eyebrow>Client partners</Eyebrow><h2>Good work is built together.</h2><p>We’re proud to have worked with the organizations below.</p></div>
          <ClientLogoGrid />
          <div className="client-home-link"><ButtonLink href="/work" variant="outline">See selected organizations</ButtonLink></div>
        </div>
      </section>

      <section className="section problem-section">
        <div className="container">
          <SectionHeading label="The work behind the work" title="Complexity is where progress gets stuck." description="We focus on the underlying process: the repeated hand-offs, unclear information and disconnected decisions that slow teams down." light />
          <div className="problem-list">
            {problems.map((problem, index) => <div className="problem-row" key={problem.title}><span>0{index + 1}</span><h3>{problem.title}</h3><p>{problem.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label="What we do" title="One connected practice. Built around your priorities." description="From the first opportunity assessment to production engineering, our services meet teams at the point they need help." />
          <div className="service-grid">
            {services.slice(0, 6).map((service, index) => <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}>
              <span className="service-icon" aria-hidden="true">{["↗", "⌘", "✳", "⌗", "◌", "◎"][index]}</span>
              <div><h3>{service.title}</h3><p>{service.short}</p></div><span className="card-arrow" aria-hidden="true">↗</span>
            </Link>)}
          </div>
          <div style={{ marginTop: 30 }}><ButtonLink href="/services" variant="outline">Explore all capabilities</ButtonLink></div>
        </div>
      </section>

      <section className="section network-section">
        <div className="container network-grid">
          <div className="network-copy"><Eyebrow>People · process · systems</Eyebrow><h2>Automation with a place in the bigger picture.</h2><p>AI is most useful when it fits the whole workflow: the people making decisions, the systems holding context and the rules that keep work moving responsibly.</p><ButtonLink href="/services/ai-agent-development" variant="dark">Explore intelligent agents</ButtonLink></div>
          <div className="network-graphic" role="img" aria-label="Illustration of AI connecting people, operations, data and enterprise systems">
            <div className="network-orbit"><span className="network-node">PEOPLE</span><span className="network-node">OPERATIONS</span><span className="network-node">DATA</span><span className="network-node">SYSTEMS</span><span className="network-core">INTELLIGENCE</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label="Industry context" title="Different industries. The same respect for how work really happens." description="We shape each engagement around the operating context, vocabulary, systems and safeguards that matter to the team." />
          <div className="industries">{industries.map((industry, index) => <div className="industry" key={industry.name}><span>0{index + 1} / Context</span><h3>{industry.name}</h3></div>)}</div>
          <p className="field-help" style={{ marginTop: 16 }}>We bring the right mix of AI, automation and engineering to the challenges teams face every day.</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="container work-panel">
          <div className="work-panel-copy"><div><Eyebrow>Client partners</Eyebrow><h3>Good work is built together.</h3><p>We’ve had the opportunity to work with teams at these organizations.</p></div><Link className="text-link" href="/work">Meet our clients <span aria-hidden="true">↗</span></Link></div>
          <div className="work-art" aria-hidden="true"><span>Intelligence, in context</span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label="A considered process" title="Move forward in clear, testable steps." description="Each stage creates a decision point, so business, engineering and risk owners can see what is being built and why." />
          <div className="method-grid">{method.map((step) => <div className="method-step" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div>
        </div>
      </section>

      <section className="section" style={{ background: "#ebe7dc" }}>
        <div className="container intro-grid">
          <div><Eyebrow>Why Zest AI</Eyebrow><h2>Good technology makes sense to the people who use it.</h2></div>
          <div className="intro-aside"><p>We bring business context into technical decisions. We explain trade-offs plainly, design for the systems already in place and build room for uncertainty, review and change.</p><Link className="text-link" href="/about">Get to know our approach <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading label="Ideas for the work ahead" title="A practical point of view on applied AI." description="Thoughtful guidance for teams choosing, integrating and operating intelligent systems." />
          <div className="insight-list">{articles.map((article) => <Link className="insight-row" href={`/insights/${article.slug}`} key={article.slug}><time dateTime={article.date}>{new Date(`${article.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}</time><h3>{article.title}</h3><span aria-hidden="true">↗</span></Link>)}</div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container work-panel" style={{ background: "#e7e9df" }}>
          <div className="work-panel-copy"><div><Eyebrow>Careers</Eyebrow><h3>Build intelligent systems with us.</h3><p>We are building intelligent systems that redefine how businesses operate. Join us.</p></div><Link className="text-link" href="/careers">Explore careers <span aria-hidden="true">↗</span></Link></div>
          <div className="work-art" aria-hidden="true" style={{ background: "linear-gradient(135deg,#243841,#607566 58%,#c0d68e)" }}><span>People at the centre</span></div>
        </div>
      </section>

      <CTA title="Let’s build something intelligent." />
    </>
  );
}
