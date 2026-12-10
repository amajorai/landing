import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  webpack(config) {
    config.resolve.fallback = { ...config.resolve.fallback, encoding: false };
    return config;
  },
  typedRoutes: true,
  transpilePackages: ["shiki"],
  images: {
    remotePatterns: [
      // legacy S3 regional endpoints like s3-us-west-2.amazonaws.com
      {
        protocol: "https",
        hostname: "s3-*.amazonaws.com",
        pathname: "**",
      },
      // virtual-hosted–style buckets: bucket.s3.amazonaws.com
      {
        protocol: "https",
        hostname: "*.s3.amazonaws.com",
        pathname: "**",
      },
      // regional virtual-hosted–style buckets: bucket.s3.us-west-2.amazonaws.com
      {
        protocol: "https",
        hostname: "*.s3.*.amazonaws.com",
        pathname: "**",
      },
      // Keep Unsplash just in case, merging with user request to be safe, but primarily user request
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      // Favicon/avatar service for project logos
      {
        protocol: "https",
        hostname: "unavatar.io",
        pathname: "/**",
      },
    ],
    localPatterns: [
      {
        pathname: "/api/og",
        search: "?**",
      },
    ],
  },
  async redirects() {
    return [
      // Short and old spellings of the Update Night product page.
      {
        source: "/update-night",
        destination: "/products/update-night",
        permanent: true,
      },
      {
        source: "/updatenight",
        destination: "/products/update-night",
        permanent: true,
      },
      {
        source: "/products/updatenight",
        destination: "/products/update-night",
        permanent: true,
      },
      // Backstage's brand kit now lives on its own site.
      {
        source: "/brand/backstage/:file*",
        destination: "https://backstage.amajor.ai/brand",
        permanent: false,
      },
      {
        source: "/brand/backstage-logo.:ext(svg|png)",
        destination: "/brand/backstage-icon.:ext",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Link",
            value: '</.well-known/api-catalog>; rel="api-catalog"',
          },
        ],
      },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
