import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // allow common remote image hosts used in posts
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/**' }
    ],
  },
};

export default nextConfig;
