import type { NextConfig } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bgdb.ir";
const hostname = new URL(siteUrl).hostname;

const nextConfig: NextConfig = {
  // output: "standalone",
  /* config options here */
  eslint: {
    ignoreDuringBuilds: true
  },
  typescript: {
    ignoreBuildErrors: true
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname,
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
