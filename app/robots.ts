import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(siteConfig.origin ? { sitemap: `${siteConfig.origin}/sitemap.xml` } : {}),
  };
}
