import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/agentic-workspace-reimagined",
  assetPrefix: "/agentic-workspace-reimagined",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
