import type { Metadata } from "next";

export const siteUrl = new URL("https://aaronporter.io");
export const siteDescription = "Aaron Porter designs products & systems to empower human agency.";

export function pageMetadata(
  path: string,
  title: string,
  description = siteDescription,
): Metadata {
  const image = path === "/" || path === "/projects/fable" ? "/og.png" : "/og-photo.jpg";
  const social = { title, description, images: [image] };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...social, type: "website", url: path },
    twitter: { ...social, card: "summary_large_image" },
    robots: { "max-image-preview": "large" },
  };
}
