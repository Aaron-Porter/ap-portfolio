import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";
import { publicPaths } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
