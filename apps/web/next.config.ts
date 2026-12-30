import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@sahanbyte/shared", "@sahanbyte/validation"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
