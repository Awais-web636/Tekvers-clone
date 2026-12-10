import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.tekvers.com" },
      { protocol: "https", hostname: "tekvers.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "zallo.ai" },
    ],
  },
};

export default nextConfig;
