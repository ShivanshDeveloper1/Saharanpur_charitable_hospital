import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCachedLatestBlogs } from "@/lib/blog-cache";

const BlogHomePage = async () => {
  const posts = await getCachedLatestBlogs(3);

  if (posts.length === 0) {
    return null;
  }

  const [featuredBlog, ...sideBlogs] = posts;

  return (
    <section
      aria-labelledby="latest-blogs-heading"
      className="w-full bg-background py-12 px-4 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 id="latest-blogs-heading" className="type-h2 text-primary-dark">
            Latest Blogs
          </h2>

          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 rounded-lg border border-accent-red bg-surface px-4 py-2 type-small font-medium text-accent-red transition-colors hover:bg-accent-red hover:text-text-light"
          >
            <span>View All Blogs</span>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-red text-text-light transition-colors group-hover:bg-surface group-hover:text-accent-red">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Featured Card (7 Columns) */}
          <article
            className={
              sideBlogs.length > 0 ? "lg:col-span-7 flex" : "lg:col-span-12 flex"
            }
          >
            <Link
              href={`/blog/${featuredBlog.slug}`}
              className="group relative w-full min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-primary-darker flex flex-col justify-end p-6 sm:p-8 shadow-sm"
            >
              <Image
                src={featuredBlog.image}
                alt={featuredBlog.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Dark Bottom Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="relative z-10 space-y-3">
                <h3 className="type-h3 text-text-light max-w-xl">
                  {featuredBlog.title}
                </h3>

                <div className="inline-flex items-center gap-2.5 type-small font-medium text-accent-red">
                  <span>Continue Reading</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-red text-text-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </article>

          {/* Right Stacked Cards (5 Columns) */}
          {sideBlogs.length > 0 && (
            <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
              {sideBlogs.map((blog) => (
                <article key={blog.id} className="flex flex-1">
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="group flex flex-col sm:flex-row items-stretch bg-surface rounded-2xl p-3 sm:p-4 gap-4 shadow-sm hover:shadow-md transition-shadow flex-1 w-full"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-full sm:w-44 h-44 sm:h-auto sm:min-h-[140px] shrink-0 rounded-xl overflow-hidden bg-background">
                      <Image
                        src={blog.image}
                        alt={blog.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Text Content */}
                    <div className="flex min-w-0 flex-col justify-center py-1 pr-2">
                      <h3 className="type-body font-medium text-foreground leading-snug line-clamp-2 mb-4 group-hover:text-accent-red transition-colors">
                        {blog.title}
                      </h3>

                      <div className="inline-flex items-center gap-2.5 type-small font-medium text-accent-red mt-auto sm:mt-0">
                        <span>Continue Reading</span>
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-red text-text-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogHomePage;
