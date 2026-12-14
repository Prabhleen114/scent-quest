import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "*": ["./src/lib/data/products.json"],
  },
};

export default nextConfig;
