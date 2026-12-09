import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Keep links to the old site's URLs working.
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/resources", destination: "/currency-converter", permanent: true },
    ];
  },
};

export default nextConfig;
