import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.origin) return [];
  const stablePages = ["", "/about", "/services", "/industries", "/work", "/careers", "/contact", "/support", "/insights"];
  return [
    ...stablePages.map((path) => ({ url: `${siteConfig.origin}${path || "/"}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...services.map(({ slug }) => ({ url: `${siteConfig.origin}/services/${slug}`, changeFrequency: "monthly" as const, priority: 0.65 })),
    ...articles.map(({ slug, date }) => ({ url: `${siteConfig.origin}/insights/${slug}`, lastModified: new Date(`${date}T12:00:00Z`), changeFrequency: "yearly" as const, priority: 0.55 })),
  ];
}
