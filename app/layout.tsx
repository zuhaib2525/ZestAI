import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsentManager } from "@/components/consent-manager";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const origin = siteConfig.origin;

export const metadata: Metadata = {
  ...(origin && siteConfig.indexable ? { metadataBase: new URL(origin) } : {}),
  title: {
    default: "Zest AI — Intelligence that moves business forward",
    template: "%s — Zest AI",
  },
  description: "Enterprise AI, intelligent automation and systems integration, designed around the way your business works.",
  applicationName: "Zest AI",
  icons: { icon: "/favicon.svg", apple: "/icon.svg" },
  openGraph: {
    type: "website",
    siteName: "Zest AI",
    title: "Zest AI — Intelligence that moves business forward",
    description: "Enterprise AI, intelligent automation and systems integration, designed around the way your business works.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zest AI — Intelligence that moves business forward",
    description: "Enterprise AI, intelligent automation and systems integration, designed around the way your business works.",
  },
  robots: {
    index: siteConfig.indexable,
    follow: siteConfig.indexable,
    googleBot: { index: siteConfig.indexable, follow: siteConfig.indexable },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101b24",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" nonce={nonce}>{children}</main>
        <SiteFooter />
        <ConsentManager />
      </body>
    </html>
  );
}
