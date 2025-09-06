import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Rewrite imports like `import { motion } from "framer-motion"` to deep, named imports
    // which avoids `export *` usage in client boundaries.
    optimizePackageImports: ["framer-motion"],
  },
  // Ensure ESM packages are transpiled for compatibility
  transpilePackages: ["framer-motion"],
};

export default nextConfig;
