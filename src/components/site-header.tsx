"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/solutions", label: "Services" },
  { href: "/how-it-works", label: "Our approach" },
  { href: "/work", label: "Our work" },
  { href: "/about", label: "Company" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="ZestAI home">
        <span className="brand-mark" aria-hidden="true" />
        <span>ZEST</span><small>AI</small>
      </Link>
      <button
        className="nav-toggle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpenForPath(open ? null : pathname)}
      >
        <span aria-hidden="true">{open ? "×" : "☰"}</span>
      </button>
      <nav id="primary-navigation" className="nav" data-open={open} aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpenForPath(null)} aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
        <Link className="nav-cta" href="/contact?service=freight-audit" onClick={() => setOpenForPath(null)}>Request a pilot <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
