/** @type {import('next').NextConfig} */

const withPWA = require("@ducanh2912/next-pwa").default({
  dest: "public",
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,
  swcMinify: true,
  disable: process.env.NODE_ENV === "development",
  workboxOptions: {
    disableDevLogs: true,
    runtimeCaching: [
      // Cache all main pages permanently
      {
        urlPattern: /^https:\/\/dimitrescuwallpapers\.vercel\.app\/$/,
        handler: "NetworkFirst",
        options: {
          cacheName: "main-page-cache",
          expiration: {
            maxEntries: 1,
          },
        },
      },
      // Cache static assets (JS, CSS, images, fonts) permanently
      {
        urlPattern: ({ request }) =>
          ["style", "script", "worker"].includes(request.destination),
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "static-resources",
          expiration: {
            maxEntries: 50,
          },
        },
      },
      {
        urlPattern: ({ request }) => request.destination === "image",
        handler: "CacheFirst",
        options: {
          cacheName: "image-cache",
          expiration: {
            maxEntries: 50,
          },
        },
      },
    ],
  },
});

const nextConfig = {
  webpack(config, { isServer }) {
    // Disable source maps conditionally based on the environment variable
    if (process.env.NEXT_DISABLE_SOURCE_MAPS) {
      config.devtool = false; // Disable source maps
    }
    return config;
  },
  turbopack: {
    resolveExtensions: [".mdx", ".tsx", ".ts", ".jsx", ".js", ".json"],
  },
};

module.exports = withPWA(nextConfig);
