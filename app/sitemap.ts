import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...Object.keys(projects).map((slug) => `/projects/${slug}`), "/about"];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
