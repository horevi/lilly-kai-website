import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { siteUrl } from "@/lib/site";

const paths = ["", "/about", "/treatments", "/retreats", "/circles", "/book", "/shop", "/contact", "/journal"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paths.map((path) => ({ url: `${siteUrl}${path}` })),
    ...articles.map((article) => ({ url: `${siteUrl}/journal/${article.slug}`, lastModified: article.updated })),
  ];
}
