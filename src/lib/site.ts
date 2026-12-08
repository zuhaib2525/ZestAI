export const siteConfig = {
  name: "Zest AI",
  tagline: "Intelligence that moves business forward.",
  description: "Enterprise AI, intelligent automation and systems integration, designed around the way your business works.",
  origin: (() => {
    const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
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
  const draftPolicyPaths = new Set(["/privacy", "/terms", "/cookies", "/data-processing", "/security", "/accessibility", "/careers/privacy"]);
  return {
    title,
    description,
    ...(siteConfig.origin && siteConfig.indexable ? { alternates: { canonical: path } } : {}),
    ...(!siteConfig.indexable || draftPolicyPaths.has(path) ? { robots: { index: false, follow: false } } : {}),
    openGraph: { title, description, type: "website", ...(siteConfig.origin && siteConfig.indexable ? { url: path } : {}) },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}

export function canonicalUrl(path: string) {
  return siteConfig.origin && siteConfig.indexable ? new URL(path, siteConfig.origin).toString() : undefined;
}
