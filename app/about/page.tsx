import { CTA, Eyebrow, PageHero } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("About Zest AI", "The vision, principles and engineering approach behind Zest AI’s business-first AI and automation practice.", "/about");

const principles = [
  ["Business before technology", "Start with the people, process and outcome. Choose a technology pattern only after the work is understood."],
  ["Useful intelligence", "Use AI for the parts of work that benefit from flexible interpretation. Keep rules, permissions and critical decisions explicit."],
  ["Engineering for reality", "Design for existing systems, data conditions, failures and the team that will operate the result."],
  ["Trust through clarity", "Make assumptions, limits, human review and information flows understandable to the people accountable for them."],
];

export default function AboutPage() {
  return <>
    <PageHero label="About" title={<>Technology with <em>business sense.</em></>} description="Zest AI is a working brand for an AI automation and enterprise technology consultancy, built around a simple belief: intelligence should help people do meaningful work better." />
    <section className="page-body"><div className="container">
      <div className="intro-grid"><div><Eyebrow>Our vision</Eyebrow><h2 style={{ font: "400 clamp(43px, 7vw, 80px)/.98 var(--serif)", margin: "20px 0 0" }}>A more thoughtful way to move work forward.</h2></div><div className="intro-aside"><p>We see a future where intelligent systems handle repetitive coordination, make useful knowledge easier to reach and leave people with more time for judgement, creativity and care.</p><p>Our mission is to help organisations make that future practical: one workflow, one integration and one well-governed decision at a time.</p></div></div>
      <div style={{ marginTop: 100 }}><Eyebrow>How we think</Eyebrow><h2 style={{ font: "400 clamp(38px, 5vw, 64px)/.98 var(--serif)", maxWidth: 740, margin: "20px 0 45px" }}>The right solution respects the complexity of the work.</h2>
        <div className="method-grid">{principles.map(([title, text], index) => <div className="method-step" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>
      <div className="career-block" style={{ marginTop: 100 }}><h2>Our approach to AI</h2><div><p>AI is a tool, not a strategy by itself. We consider the task, data, users, error tolerance and operating model before proposing a model or agent. We prefer constrained systems that can show where their information came from and when to ask a person.</p><p>When a deterministic rule, a clearer process or a better search experience is more reliable, that is the better engineering choice.</p></div></div>
      <div className="career-block"><h2>Engineering principles</h2><div><ul><li>Server-side validation and least-privilege integrations.</li><li>Human review for uncertain or consequential actions.</li><li>Clear ownership, monitoring and rollback plans.</li><li>Performance, accessibility and privacy built into delivery decisions.</li><li>Evaluation with representative tasks before production use.</li></ul></div></div>
      <div className="career-block"><h2>Leadership</h2><div><p>Leadership biographies, company history, team size and credentials will be published after the founder supplies and verifies those details. No biography or certification is assumed here.</p></div></div>
      <div className="callout" style={{ marginTop: 60 }}>Zest AI is a provisional brand identity. The final legal entity, brand clearance, leadership information and contact details must be confirmed before publication.</div>
    </div></section>
    <CTA title="Bring us the work that needs to move." />
  </>;
}
