import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { publicContacts } from "@/lib/contacts";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { TrackedEmailLink } from "@/components/tracked-email-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-intro">
          <Link className="brand" href="/" aria-label="ZestAI home">
            <span className="brand-mark" aria-hidden="true" />
            <span>ZEST</span><small>AI</small>
          </Link>
          <h2>The future of services is AI-native.</h2>
          <p>{siteConfig.description}</p>
          <p>{siteConfig.addressDisplay}</p>
          <Link className="text-link" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
        </div>
        <nav className="footer-column" aria-label="Explore">
          <strong>Explore</strong>
          <Link href="/solutions">Solutions</Link>
          <Link href="/technology">Technology</Link>
          <Link href="/demo">Demo</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/work">Work</Link>
          <Link href="/about">Company</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/careers">Careers</Link>
          {siteConfig.linkedin ? <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> : null}
          {siteConfig.googleBusinessProfile ? <a href={siteConfig.googleBusinessProfile} target="_blank" rel="noreferrer">Google Business Profile</a> : null}
        </nav>
        <nav className="footer-column" aria-label="Policies and contact">
          <strong>Information</strong>
          <Link href="/contact">Contact</Link>
          <Link href="/support">Support</Link>
          <TrackedEmailLink href={`mailto:${publicContacts.support}`} type="support" location="footer">{publicContacts.support}</TrackedEmailLink>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cookies">Cookies</Link>
          <CookieSettingsButton />
          <Link href="/security">Security</Link>
          <Link href="/accessibility">Accessibility</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
        <span>AI designed around people, process and purpose.</span>
      </div>
    </footer>
  );
}
