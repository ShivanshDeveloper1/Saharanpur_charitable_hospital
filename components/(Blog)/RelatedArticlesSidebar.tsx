import Image from 'next/image'
import Link from 'next/link'
import { getSafeImageUrl } from '@/lib/image-utils'

interface Post {
  id: string | number
  title: string
  slug: string
  image: string
  date: string
}

export default function RelatedArticlesSidebar({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0) return null

  return (
    <div className="rounded-2xl border border-medical-line/20 bg-surface p-6 shadow-xs space-y-4">
      <h3 className="type-label text-primary-dark border-b-2 border-primary-dark pb-2">
        Latest Articles
      </h3>

      <div className="space-y-4">
        {posts.map((article) => {
          const safeImage = getSafeImageUrl(article.image)

          return (
            <article
              key={article.id}
              className="flex gap-3 group items-start border-b border-medical-line/10 pb-3.5 last:border-0 last:pb-0"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-medical-blue/20 border border-medical-line/15"
              >
                <Image
                  src={safeImage}
                  alt={article.title || 'Related article'}
                  fill
                  unoptimized={safeImage.startsWith('http')}
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="80px"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <h4 className="type-small font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-accent-red transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h4>
                <span className="mt-1 block text-xs font-medium text-text-muted">
                  {article.date || 'Recent'}
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
