"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteUrl } from "@/lib/metadata";

export function PortfolioAnalytics({ paths }: { paths: string[] }) {
  const pathname = usePathname();
  const [live, setLive] = useState(false);

  // Production builds also run on localhost and deployment-specific URLs.
  useEffect(() => {
    setLive(window.location.origin === siteUrl.origin);
  }, []);

  if (!live || !paths.includes(pathname)) return null;

  // This GA4 stream already measures history changes, including Next.js navigation.
  return <GoogleAnalytics gaId="G-ELSCWK4ZGJ" />;
}
