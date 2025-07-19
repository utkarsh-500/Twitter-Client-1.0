import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)", // Apply to all routes
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "unsafe-none", // Remove same-origin isolation
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "unsafe-none", // Often required in tandem
          },
        ],
      },
    ];
  },
};

export default nextConfig;
