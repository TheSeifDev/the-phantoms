import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/flagship",
        destination: "/graduation",
        permanent: true,
      },
      {
        source: "/flagship/:path*",
        destination: "/graduation/:path*",
        permanent: true,
      },
      {
        source: "/team",
        destination: "/about#team",
        permanent: true,
      },
      {
        source: "/memories",
        destination: "/about#memories",
        permanent: true,
      },
      {
        source: "/process",
        destination: "/services#process",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
