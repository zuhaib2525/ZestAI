import Link from "next/link";
import { Eyebrow } from "@/components/ui";
import { siteConfig } from "@/lib/site";

export function FounderSpotlight({ variant = "compact" }: { variant?: "compact" | "full" }) {
  const compact = variant === "compact";

  return (
    <section id={compact ? undefined : "tanvi-chugh"} className={`founder-spotlight founder-spotlight-${variant}`} aria-labelledby={`founder-title-${variant}`}>
      <div className="founder-emblem" aria-hidden="true">
        <div className="founder-emblem-orbit founder-emblem-orbit-one" />
        <div className="founder-emblem-orbit founder-emblem-orbit-two" />
        <span>TC</span>
        <small>WORK<br />IN MOTION</small>
      </div>
      <div className="founder-spotlight-copy">
        <Eyebrow light>Founder · Tanvi Chugh</Eyebrow>
        <h2 id={`founder-title-${variant}`}>
          {compact ? <>Build from the work <em>people actually do.</em></> : <>A business lens on automation. <em>A builder’s eye for what comes next.</em></>}
        </h2>
        <p>Tanvi Chugh brings deep experience in automation. After working with Morgan Stanley over several years and earning an MBA from the Indian School of Business in Hyderabad, she built ZestAI to help businesses move repetitive work into intelligent, connected flows.</p>
        {!compact ? <p>Her starting point is the work itself: the hand-offs, repeated decisions and missing context that quietly consume a team’s attention. ZestAI pairs automation with clear rules, useful integrations and human judgement—so technology earns its place in the business.</p> : null}
        <div className="founder-credentials" aria-label="Founder background">
          <div><small>Focus</small><strong>Automation</strong></div>
          <div><small>Experience</small><strong>Morgan Stanley</strong></div>
          <div><small>MBA</small><strong>ISB · Hyderabad</strong></div>
        </div>
        {compact ? <Link className="founder-link" href="/about">Meet Tanvi <span aria-hidden="true">↗</span></Link> : null}
        {siteConfig.linkedin ? <a className="founder-link" href={siteConfig.linkedin} target="_blank" rel="noreferrer">Follow ZestAI on LinkedIn <span aria-hidden="true">↗</span></a> : null}
      </div>
    </section>
  );
}
