import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "**/globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/demo", destination: "/signup", permanent: false },
      { source: "/waitlist", destination: "/signup", permanent: false },
      { source: "/early-access", destination: "/signup", permanent: false },
    ];
  },
};

export default nextConfig;
