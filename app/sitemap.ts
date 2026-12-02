
import { jobOpenings } from "../data/JobData";
import type { MetadataRoute } from "next";
import { proceduresData } from "@/data/procedure";
import { doctorsData } from "@/data/doctors";
import { servicesData } from "@/data/servicesData";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Include every service page and its related condition pages.
  const serviceUrls = servicesData.flatMap(service => [
    `/services/${service.slug}`,
    ...service.problems.map(problem => `/services/${service.slug}/${problem.slug}`),
  ]);

  // 2. Get all canonical doctor URLs
  const doctorUrls = doctorsData.map(doctor => `/doctor/${doctor.slug}`);

  // 3. Main website pages
  const staticUrls = [
    "",
    "/about-us",
    "/contact",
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
