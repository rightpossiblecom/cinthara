import type { MetadataRoute } from "next";
import { publicPaths, site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths().map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
