import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 90 is used for the hero banners so they stay sharp on phones and Retina screens
    qualities: [75, 90],
  },
  poweredByHeader: false,
};

export default nextConfig;
