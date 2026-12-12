import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",

        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        // CV file was renamed; keep old shared links working.
        source: "/resume/Phan-Nguyen-Anh-Khoa-Resume.pdf",
        destination: "/resume/Phan-Nguyen-Anh-Khoa-CV.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
