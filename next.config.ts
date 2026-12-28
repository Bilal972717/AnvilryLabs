import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Re-audit plan: speed page targets "shopify speed optimization".
      {
        source: "/services/website-speed-optimization",
        destination: "/services/shopify-speed-optimization",
        permanent: true,
      },
      // GCC and multi-market pages folded into the Shopify page's Dubai section.
      {
        source: "/services/shopify-gcc",
        destination: "/services/shopify-development#dubai",
        permanent: true,
      },
      {
        source: "/services/shopify-multi-market",
        destination: "/services/shopify-development",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
