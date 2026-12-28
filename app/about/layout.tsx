import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about", "About - Aaron Porter");

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
