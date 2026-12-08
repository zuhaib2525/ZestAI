"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="not-found"><div><div className="eyebrow" style={{ justifyContent: "center" }}>Something went wrong</div><h1>We could not load that page.</h1><p>Please try again. If the issue continues, return to the home page and start again.</p><button className="button button-dark" onClick={() => reset()}>Try again <span aria-hidden="true">↗</span></button></div></section>;
}
