import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow inline/served SVG placeholders. Replace with real photos anytime.
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
