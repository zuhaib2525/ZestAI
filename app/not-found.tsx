import Link from "next/link";

export default function NotFound() {
  return <section className="not-found"><div><div className="eyebrow" style={{ justifyContent: "center" }}>404 / Not found</div><h1>This page took a different path.</h1><p>The address may be out of date, or the page may have moved.</p><Link className="button button-dark" href="/">Return home <span aria-hidden="true">↗</span></Link></div></section>;
}
