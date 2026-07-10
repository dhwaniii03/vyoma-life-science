import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      // Add external image hostnames here if needed, e.g.:
      // { protocol: "https", hostname: "example.com" },
    ],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
