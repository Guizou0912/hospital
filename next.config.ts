import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,
  // Proper TypeScript handling
  typescript: {
    // Don't ignore build errors in development
    ignoreBuildErrors: false,
  },
  // Proper ESLint handling
  eslint: {
    // Don't ignore ESLint errors during builds
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
