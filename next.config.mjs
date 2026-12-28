import stylexPlugin from "@stylexswc/nextjs-plugin";

const withStyleX = stylexPlugin({
  rsOptions: {
    dev: process.env.NODE_ENV !== "production",
  },
});

export default withStyleX({
  reactStrictMode: true,
  poweredByHeader: false,
  redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www[.]aaronporter[.]io" }],
        destination: "https://aaronporter.io/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    // Keep fine type in the portfolio artwork legible at common display widths.
    deviceSizes: [640, 750, 1024, 1104, 1536, 2048, 2256],
    imageSizes: [128, 256, 512],
    qualities: [75, 90],
    formats: ["image/webp"],
  },
});
