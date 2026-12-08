import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Each screen gets a right-sized copy of the photo; 85 keeps the photography crisp.
    qualities: [85],
  },
  experimental: {
    // Animates route changes with React's <ViewTransition> (see app/layout).
    viewTransition: true,
  },
};

export default nextConfig;
