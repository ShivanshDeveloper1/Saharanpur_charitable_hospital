import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'
import { getSafeImageUrl } from '@/lib/image-utils'

export interface Post {
  id: string | number
  title: string
  slug: string
  image: string
  category?: string
  date?: string
  author?: string
  readTime?: string
  verifiedBy?: string
}

export default function RelatedStories({ stories }: { stories: Post[] }) {
  if (!stories || stories.length === 0) return null

  return (
    <section className="mt-16 border-t border-medical-line/20 pt-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <h2 className="type-h2 text-primary-dark">
            Recommended Health Articles
          </h2>
          <p className="type-small text-text-muted mt-1.5">
            Explore related patient health guides by our hospital team.
          </p>
        </div>
        <Link
          href="/blog"
          className="inline-flex text-xs font-bold uppercase tracking-wider text-accent-red hover:text-primary-dark transition-colors"
        >
          View All Articles →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => {
          const safeImage = getSafeImageUrl(story.image)

          return (
            <article
              key={story.id}
              className="group flex flex-col justify-between rounded-2xl border border-medical-line/15 bg-surface p-4 transition-all duration-300 hover:border-medical-line/35 hover:shadow-md"
            >
              <div>
                <Link
                  href={`/blog/${story.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-medical-blue/20 block mb-4 border border-medical-line/10"
                >
                  <Image
                    src={safeImage}
                    alt={story.title || 'Health article'}
                    fill
                    unoptimized={safeImage.startsWith('http')}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </Link>

                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-block rounded bg-medical-blue/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">
                    {story.category || 'Healthcare'}
                  </span>
                  <span className="text-xs font-medium text-text-muted">
                    {story.readTime || '5 min read'}
                  </span>
                </div>

                <h3 className="type-h3 text-foreground group-hover:text-accent-red transition-colors line-clamp-2">
                  <Link href={`/blog/${story.slug}`}>{story.title}</Link>
                </h3>
              </div>

              <div className="mt-4 border-t border-medical-line/10 pt-3 flex items-center justify-between gap-2 type-small text-text-muted">
                <span className="truncate font-medium">
                  {story.author || 'Saharanpur Charitable Hospital Team'}
                </span>

                {story.verifiedBy && (
                  <span className="shrink-0 inline-flex items-center gap-1 rounded border border-medical-line/25 bg-medical-blue/40 px-2 py-0.5 text-[11px] font-semibold text-primary-dark">
                    <ShieldCheck className="h-3 w-3" />
                    Reviewed
                  </span>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
