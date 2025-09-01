import type { NextConfig } from "next";
import redirects from './config/redirects'
import rewrites from "./config/rewrites";

const nextConfig: NextConfig = {
  async redirects() {
    return redirects;
  },
  async rewrites() {
    return rewrites;
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'drreddys.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'drreddys.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  productionBrowserSourceMaps: true,
  experimental: {
    serverSourceMaps: true,
  },
};

export default nextConfig;