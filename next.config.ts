import type { NextConfig } from "next";

const SERVICE_SLUG_REDIRECTS: Record<string, string> = {
  // American English -> lowercase British English.
  // Next.js redirects() matches case-insensitively, so "orthopedics" covers both
  // /services/orthopedics and /services/Orthopedics (same for "pediatrics").
  // Never put same-spelling case-only redirects (e.g. Orthopaedics -> orthopaedics)
  // here or it will cause an infinite redirect loop; uppercase-to-lowercase is
  // handled safely via permanentRedirect() in app/services/[slug].
  orthopedics: "orthopaedics",
  pediatrics: "paediatrics",
};

const serviceSlugRedirectRules = Object.entries(SERVICE_SLUG_REDIRECTS).flatMap(
  ([fromSlug, toSlug]) => [
    {
      source: `/services/${fromSlug}`,
      destination: `/services/${toSlug}`,
      statusCode: 301,
    },
    {
      source: `/services/${fromSlug}/:path*`,
      destination: `/services/${toSlug}/:path*`,
      statusCode: 301,
    },
  ]
);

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
      },
      // Specific child-page renames (placed before wildcard rules to avoid multi-hop chains)
      {
        source: "/services/orthopaedics/sports-injury-arthritis-saharanpur",
        destination: "/services/orthopaedics/ligament-tears",
        statusCode: 301,
      },
      {
        source: "/services/orthopedics/sports-injury-arthritis-saharanpur",
        destination: "/services/orthopaedics/ligament-tears",
        statusCode: 301,
      },
      {
        source: "/services/gynaecology/pregnancy-care",
        destination: "/services/gynaecology/high-risk-pregnancy",
        permanent: true,
      },
      {
        source: "/services/general-surgery/gallbladder-surgery",
        destination: "/services/general-surgery/hernia-gallstones",
        permanent: true,
      },
      {
        source: "/procedure/removal-orthopedic-plates",
        destination: "/procedure/removal-orthopaedic-plates",
        statusCode: 301,
      },
      // Scalable map-based redirects for service roots and all nested child pages
      ...serviceSlugRedirectRules,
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
