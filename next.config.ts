import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/doctor/dr-jaaveria-fatimah",
        destination: "/doctor/dr-javeria-fatimah",
        permanent: true,
      },
      {
        source: "/services/gynecology",
destination: "/services/gynaecology",
permanent: true,
      }
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  outputFileTracingIncludes: {
    '/api/admin/auto-blog': ['.agents/skills/blog-planning/SKILL.md'],
    '/api/cron/auto-blog': ['.agents/skills/blog-planning/SKILL.md'],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
