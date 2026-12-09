export const siteConfig = {
  name: "Zest AI",
  tagline: "Let people think. Let systems move.",
  description: "Zest AI designs intelligent automation and connected workflows around the way business actually works.",
  origin: (() => {
    const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    const value = !configured || configured.includes("YOUR-VERIFIED-DOMAIN")
      ? (process.env.NODE_ENV === "production" ? "https://www.zestai.in" : undefined)
      : configured;
    if (!value || value.includes("YOUR-VERIFIED-DOMAIN")) return undefined;
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" && process.env.NODE_ENV === "production") return undefined;
      return url.origin;
    } catch {
      return undefined;
    }
  })(),
  // Preview deployments stay out of search until the production owner opts in.
  indexable: process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_INDEXING_ENABLED === "true",
};

export function metadataFor(title: string, description: string, path: string) {
  const restrictedIndexPaths = new Set(["/privacy", "/terms", "/cookies", "/data-processing", "/security", "/accessibility", "/careers/privacy"]);
  return {
    title,
    description,
    ...(siteConfig.origin && siteConfig.indexable ? { alternates: { canonical: path } } : {}),
    ...(!siteConfig.indexable || restrictedIndexPaths.has(path) ? { robots: { index: false, follow: false } } : {}),
    openGraph: { title, description, type: "website", ...(siteConfig.origin && siteConfig.indexable ? { url: path } : {}) },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}

export function canonicalUrl(path: string) {
  return siteConfig.origin && siteConfig.indexable ? new URL(path, siteConfig.origin).toString() : undefined;
}
