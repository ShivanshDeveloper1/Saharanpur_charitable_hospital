
import { navData } from "@/data/NavbarData";
import { jobOpenings } from "../data/JobData";
import type { MetadataRoute } from "next";
import { proceduresData } from "@/data/procedure";
import { doctorsData } from "@/data/doctors";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {

  // 1. Get all service URLs
  const serviceUrls = navData
    .find(item => item.label === "Services")
    ?.children
    ?.map(item => item.href)
    .filter((href): href is string => Boolean(href)) ?? [];

  // 2. Get all canonical doctor URLs
  const doctorUrls = doctorsData.map(doctor => `/doctor/${doctor.slug}`);

  // 3. Main website pages
  const staticUrls = [
    "",
    "/about-us",
    "/contact",
    "/services",
    "/blog",
    "/jobs",
    "/book-appointment"
  ];

  const jobUrls = jobOpenings.map(job => `/jobs/${job.slug}`);
  const procedureUrls = proceduresData.map(procedure => `/procedure/${procedure.slug}`);

  // 4. Combine all URLs and remove duplicates
  const allUrls = [
    ...staticUrls,
    ...serviceUrls,
    ...doctorUrls,
    ...jobUrls,
    ...procedureUrls,
  ];

  const uniqueUrls = [...new Set(allUrls)];

  // 5. Generate sitemap
  return uniqueUrls.map(path => ({
    url: `${SITE_URL}${path}`,
  }));
}
