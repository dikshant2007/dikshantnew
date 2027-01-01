import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile Three.js packages for compatibility
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/portfolio.html",
        },
      ],
    };
  },
};

export default nextConfig;
