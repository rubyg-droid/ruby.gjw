import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Images are served straight from the Unsplash CDN, which already
    // delivers right-sized, modern formats (the URLs carry w/q params).
    // This skips Next's server-side re-optimisation — faster and with no
    // dependency on the optimiser reaching the upstream host.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
