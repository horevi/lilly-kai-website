import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const paths = ["", "/about", "/treatments", "/retreats", "/circles", "/book", "/shop", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
