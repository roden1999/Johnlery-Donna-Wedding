import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  images: { qualities: [75, 92] },
  turbopack: {
    root: process.env.NEXT_STAGING_ROOT
      ? path.resolve(process.cwd(), "..")
      : process.cwd(),
  },
};

export default nextConfig;
