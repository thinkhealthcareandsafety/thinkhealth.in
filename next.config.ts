import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Separate output folder lets a production build run beside the dev server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920],
  },
  async redirects() {
    // Keep every old Wix URL working (permanent 301s protect existing rankings).
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/about-us-1", destination: "/about-us", permanent: true },
      { source: "/blank", destination: "/about-us", permanent: true },
      { source: "/shop", destination: "https://www.buyaedindia.com", permanent: false },
      { source: "/product-page/:slug*", destination: "https://www.buyaedindia.com", permanent: false },
      // Common Wix paths, in case old links or bookmarks exist
      { source: "/book-online", destination: "/trainings", permanent: true },
      { source: "/service-page/:slug*", destination: "/trainings", permanent: true },
      { source: "/blog", destination: "/", permanent: false },
      { source: "/post/:slug*", destination: "/", permanent: false },
      { source: "/category/:slug*", destination: "https://www.buyaedindia.com", permanent: false },
      { source: "/cart", destination: "https://www.buyaedindia.com", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(jpg|jpeg|png|webp|avif|mp4|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
