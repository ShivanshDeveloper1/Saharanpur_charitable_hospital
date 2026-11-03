
import { navData } from "@/data/NavbarData";
import type { MetadataRoute } from "next";

const base = "https://www.schari.in";

export default function sitemap(): MetadataRoute.Sitemap {

  // 1. Get all service URLs
  const serviceUrls = navData
    .find(item => item.label === "Services")
    ?.children
    ?.map(item => item.href)
    .filter((href): href is string => Boolean(href)) ?? [];

  // 2. Get all doctor URLs
  const doctorUrls = navData
    .find(item => item.label === "Doctors")
    ?.children
    ?.filter(item => item.href?.startsWith("/doctor/"))
    .map(item => item.href!) ?? [];

  // 3. Main website pages
  const staticUrls = [
    "",
    "/about-us",
    "/contact",
    "/services",
    "/blog",
  ];

  // 4. Combine all URLs and remove duplicates
  const allUrls = [
    ...staticUrls,
    ...serviceUrls,
    ...doctorUrls,
  ];

  const uniqueUrls = [...new Set(allUrls)];

  // 5. Generate sitemap
  return uniqueUrls.map(path => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}
