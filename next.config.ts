import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root so Next doesn't infer it from a parent-directory
  // lockfile (silences the multiple-lockfiles warning).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
