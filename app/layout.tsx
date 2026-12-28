import type { Metadata } from "next";
import { FloatingNav } from "@/components/SiteChrome";
import { pageMetadata, siteUrl } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  ...pageMetadata("/", "Aaron Porter - Designer & Technologist"),
  icons: { icon: { url: "/favicon.png", type: "image/png", sizes: "196x196" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <FloatingNav />
      </body>
    </html>
  );
}
