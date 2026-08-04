import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure @swc/helpers is bundled for Vercel if middleware/proxy is re-enabled later.
  outputFileTracingIncludes: {
    "/*": ["node_modules/@swc/helpers/**/*"],
  },
};

export default nextConfig;
