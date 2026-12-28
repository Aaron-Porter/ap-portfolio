export const dynamicParams = false;

// The shared layout keeps the original transitions mounted between these views.
export function generateStaticParams() {
  return [
    { path: [] },
    { path: ["work"] },
    { path: ["about"] },
    { path: ["project", "beach"] },
    { path: ["project", "strictly"] },
    { path: ["project", "thrive"] },
  ];
}

export default function LegacyPortfolioPage() {
  return null;
}
