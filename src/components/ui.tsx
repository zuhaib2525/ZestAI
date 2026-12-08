import Link from "next/link";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`eyebrow${light ? " eyebrow-light" : ""}`}>{children}</div>;
}

export function SectionHeading({ label, title, description, light = false }: { label: string; title: string; description?: string; light?: boolean }) {
  return (
    <div className="section-heading">
      <Eyebrow light={light}>{label}</Eyebrow>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function ButtonLink({ href, children, variant = "dark" }: { href: string; children: React.ReactNode; variant?: "dark" | "lime" | "outline" }) {
  return <Link className={`button button-${variant}`} href={href}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function PageHero({ label, title, description }: { label: string; title: React.ReactNode; description: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Eyebrow light>{label}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function CTA({ title = "Let’s build something intelligent.", description = "Tell us what is slowing work down. We’ll help you work out what to improve first." }: { title?: string; description?: string }) {
  return (
    <section className="cta-band">
      <div className="container cta-grid">
        <div>
          <Eyebrow>Start a conversation</Eyebrow>
          <h2>{title}</h2>
          <p className="field-help" style={{ marginTop: 18, maxWidth: 480 }}>{description}</p>
        </div>
        <ButtonLink href="/contact">Discuss your project</ButtonLink>
      </div>
    </section>
  );
}
