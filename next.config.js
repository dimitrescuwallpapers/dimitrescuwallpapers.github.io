/** @type {import('next').NextConfig} */

const basePath = process.env.BASE_PATH || "";
const siteUrl = (process.env.SITE_URL || `https://dimitrescuwallpapers.github.io${basePath}`).replace(/\/$/, "");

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
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: basePath || undefined,
  env: {
    SITE_URL: siteUrl,
    SITE_ORIGIN: new URL(siteUrl).origin,
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  webpack(config) {
    if (process.env.NEXT_DISABLE_SOURCE_MAPS) {
      config.devtool = false;
    }
    return config;
  },
  turbopack: {
    resolveExtensions: [".mdx", ".tsx", ".ts", ".jsx", ".js", ".json"],
  },
};

module.exports = withPWA(nextConfig);
