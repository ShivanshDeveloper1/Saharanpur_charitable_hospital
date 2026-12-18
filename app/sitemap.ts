
import { jobOpenings } from "../data/JobData";
import type { MetadataRoute } from "next";
import { proceduresData } from "@/data/procedure";
import { doctorsData } from "@/data/doctors";
import { servicesData } from "@/data/servicesData";
import { SITE_URL } from "@/lib/site";
import { connectDB } from "@/lib/db";
import BlogPost from "@/models/Blog";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL.replace(/\/+$/, "");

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
    "/services",
    "/about-us",
    "/contact",
    "/blog",
    "/jobs",
    "/book-appointment",
  ];

  const jobUrls = jobOpenings.map(job => `/jobs/${job.slug}`);
  const procedureUrls = proceduresData.map(procedure => `/procedure/${procedure.slug}`);

  let publishedBlogs: Array<{ slug: string; updatedAt?: Date; publishedAt?: Date }> = [];
  try {
    await connectDB();
    publishedBlogs = await BlogPost.find({ isPublished: true })
      .select("slug updatedAt publishedAt")
      .lean();
  } catch {
    publishedBlogs = [];
  }

  // 4. Combine all URLs and remove duplicates
  const allUrls = [
    ...staticUrls,
    ...serviceUrls,
    ...doctorUrls,
    ...jobUrls,
    ...procedureUrls,
  ];

  const uniqueUrls = new Map<string, Date | undefined>();
  for (const path of new Set(allUrls)) uniqueUrls.set(path, undefined);
  for (const post of publishedBlogs) {
    uniqueUrls.set(
      `/blog/${post.slug}`,
      post.updatedAt || post.publishedAt || undefined
    );
  }

  // 5. Generate sitemap
  return Array.from(uniqueUrls, ([path, lastModified]) => ({
    url: `${baseUrl}${path}`,
    ...(lastModified ? { lastModified } : {}),
  }));
}
