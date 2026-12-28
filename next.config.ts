import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain files for GitHub Pages: every page becomes <path>/index.html.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    // The root layout lives under [locale], so unmatched URLs need their own document.
    globalNotFound: true,
  },
};

export default nextConfig;
