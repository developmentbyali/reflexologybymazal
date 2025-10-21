import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Note: static `output: 'export'` was removed because some API routes require dynamic behavior.
  // Use the default server build so API routes and dynamic behavior continue to work.
  trailingSlash: true,
  images: {
    // allow common remote image hosts used in posts
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/**' }
    ],
    // disable Next's Image Optimization API for static export
    unoptimized: true,
  },
  // distDir left as default to keep server build behavior
  compress: true,
  poweredByHeader: false,
  generateEtags: true,

  reactStrictMode: true,
};

export default nextConfig;
