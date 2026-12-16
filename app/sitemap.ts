import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { workExamples } from "@/lib/work-examples";
import { articles } from "@/lib/articles";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("host")?.split(":")[0]?.toLowerCase();
  const canonicalHost = siteConfig.origin ? new URL(siteConfig.origin).hostname.toLowerCase() : undefined;
  if (!siteConfig.indexable || !siteConfig.origin || !canonicalHost || host !== canonicalHost) return [];
  const stablePages = ["", "/solutions", "/solutions/invoice-processing", "/solutions/rate-validation", "/solutions/shipment-matching", "/solutions/freight-invoice-audit", "/solutions/accounts-payable-exception-management", "/solutions/supplier-payment-reconciliation", "/technology", "/demo", "/how-it-works", "/about", "/industries", "/work", "/careers", "/contact", "/support", "/insights", "/privacy", "/terms", "/cookies", "/data-processing", "/security", "/accessibility", "/careers/privacy"];
  return [
    ...stablePages.map((path) => ({ url: `${siteConfig.origin}${path || "/"}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...workExamples.map(({ id }) => ({ url: `${siteConfig.origin}/work/${id}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...articles.map(({ slug, date }) => ({ url: `${siteConfig.origin}/insights/${slug}`, lastModified: new Date(`${date}T12:00:00Z`), changeFrequency: "yearly" as const, priority: 0.55 })),
  ];
}
