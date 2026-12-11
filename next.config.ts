import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Arcline",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
