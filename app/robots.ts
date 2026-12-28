import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Open to every crawler, including AI search and assistants.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/coming-soon" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
