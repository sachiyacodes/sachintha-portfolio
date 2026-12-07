import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: process.env.NEXT_BUILD_DIR ?? ".next",
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
