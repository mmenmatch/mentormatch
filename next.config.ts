import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Only init in dev
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}

const nextConfig: NextConfig = {
  basePath: "/app",
  assetPrefix: "/app",

  // Skip the type check during build (it was running out of memory on Webflow Cloud).
  // Run `npx tsc --noEmit` locally before pushing instead.
  typescript: {
    ignoreBuildErrors: true,
  },
   outputFileTracingExcludes: {
    '*': ['./public/pyq-data/**'],
  },

  async headers() {
    return [
      {
        // Allow Clarity's replay server to fetch your static assets
        source: "/_next/static/:path*", // basePath "/app" is prepended automatically
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
    ];
  },
};

export default nextConfig;