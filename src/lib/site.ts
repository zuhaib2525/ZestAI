export const siteConfig = {
  name: "ZestAI",
  alternateName: "ZestAI",
  searchAliases: ["Zest AI", "ZestAI India"],
  legalName: "Zest Technologies Private Limited",
  linkedin: "https://www.linkedin.com/company/zestai-in/",
  googleBusinessProfile: "https://share.google/1iUpUGoufZE2HlvwB",
  founder: "Pooja Sriram",
  cin: "U72200MH2005PTC153924",
  address: {
    streetAddress: "Office No. 202, Ijmima Complex, Malad Mindspace Backroad, Mindspace",
    addressLocality: "Malad West",
    addressRegion: "Mumbai, Maharashtra",
    postalCode: "400064",
    addressCountry: "IN",
  },
  addressDisplay: "Office No. 202, Ijmima Complex, Malad Mindspace Backroad, Malad, Mindspace, Malad West, Mumbai, Maharashtra 400064, India",
  registeredOffice: {
    streetAddress: "305, Trade Centre, Bandra Kurla Complex, Bandra East",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400051",
    addressCountry: "IN",
  },
  registeredOfficeDisplay: "305, Trade Centre, Bandra Kurla Complex, Bandra East, Mumbai, Maharashtra, India 400051",
  tagline: "AI-native financial operations for global supply chains.",
  description: "ZestAI, founded by Pooja Sriram and operating under Zest Technologies Private Limited, is building AI-native financial operations for global supply chains, starting with freight invoice auditing and cost recovery.",
  origin: (() => {
    const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    const value = !configured || configured.includes("YOUR-VERIFIED-DOMAIN")
      ? (process.env.NODE_ENV === "production" ? "https://www.zestai.in" : undefined)
      : configured;
    if (!value || value.includes("YOUR-VERIFIED-DOMAIN")) return undefined;
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" && process.env.NODE_ENV === "production") return undefined;
      if (url.hostname.toLowerCase() === "zestai.in") url.hostname = "www.zestai.in";
      return url.origin;
    } catch {
      return undefined;
    }
  })(),
  // Vercel previews remain noindex; the production site is crawlable by default.
  indexable: process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview",
};

export function metadataFor(title: string, description: string, path: string) {
  const absoluteTitle = path === "/" ? title : `${title} | ZestAI`;
  return {
    title: { absolute: absoluteTitle },
    description,
    ...(siteConfig.origin && siteConfig.indexable ? { alternates: { canonical: path } } : {}),
    ...(!siteConfig.indexable ? { robots: { index: false, follow: false } } : {}),
    openGraph: { title: absoluteTitle, description, type: "website", siteName: siteConfig.alternateName, images: ["/opengraph-image"], ...(siteConfig.origin && siteConfig.indexable ? { url: path } : {}) },
    twitter: { card: "summary_large_image" as const, title: absoluteTitle, description, images: ["/opengraph-image"] },
  };
}

export function canonicalUrl(path: string) {
  return siteConfig.origin && siteConfig.indexable ? new URL(path, siteConfig.origin).toString() : undefined;
}
