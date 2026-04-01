import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  async rewrites() {
    return [
      {
        source: '/ajeetydv-api/:path*', // Your desired public path
        destination: '/api/:path*',  // The actual Next.js API path
      },
    ];
  },
};

export default nextConfig;
