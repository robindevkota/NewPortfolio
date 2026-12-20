import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The free course is a plain HTML page in public/learn; this gives
  // it a clean address (robindevkota.com/learn/fundamentals).
  async rewrites() {
    return [
      { source: "/learn/fundamentals", destination: "/learn/fundamentals.html" },
    ];
  },
};

export default nextConfig;
