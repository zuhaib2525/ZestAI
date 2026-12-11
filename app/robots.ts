import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { siteConfig } from "@/lib/site";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host")?.split(":")[0]?.toLowerCase();
  const canonicalHost = siteConfig.origin ? new URL(siteConfig.origin).hostname.toLowerCase() : undefined;
  if (!siteConfig.indexable || !siteConfig.origin || !canonicalHost || host !== canonicalHost) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: "OAI-SearchBot", allow: "/", disallow: "/api/" },
      { userAgent: "Google-Extended", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${siteConfig.origin}/sitemap.xml`,
  };
}
