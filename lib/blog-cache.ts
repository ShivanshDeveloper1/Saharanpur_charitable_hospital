import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache'
import { connectDB } from '@/lib/db'
import BlogPost from '@/models/Blog'
import { getSafeImageUrl } from '@/lib/image-utils'
import type { BlogPostCardItem } from '@/components/(Blog)/BlogSection'

export const BLOG_CACHE_TAG = 'blogs'
export const BLOG_REVALIDATE_SECONDS = 3600

export interface HomepageBlogItem {
  id: string
  slug: string
  title: string
  image: string
  alt: string
}

const fetchLatestBlogsCached = unstable_cache(
  async (limit: number): Promise<HomepageBlogItem[]> => {
    await connectDB()
    const dbPosts = await BlogPost.find({ isPublished: true })
      .sort({ date: -1, createdAt: -1 })
      .limit(limit)
      .select('title slug image imageAlt')
      .lean<
        Array<{
          _id: unknown
          title: string
          slug: string
          image?: string
          imageAlt?: string
        }>
      >()

    return dbPosts.map((doc) => ({
      id: String(doc._id),
      slug: doc.slug,
      title: doc.title,
      image: getSafeImageUrl(doc.image),
      alt: doc.imageAlt?.trim() || doc.title,
    }))
  },
  ['blogs-latest-homepage'],
  {
    revalidate: BLOG_REVALIDATE_SECONDS,
    tags: [BLOG_CACHE_TAG],
  }
)

const fetchPublishedBlogsCached = unstable_cache(
  async (): Promise<BlogPostCardItem[]> => {
    await connectDB()
    const dbPosts = await BlogPost.find({ isPublished: true })
      .sort({ date: -1, createdAt: -1 })
      .select('title slug category excerpt description image author readTime date publishedAt pageType')
      .lean<
        Array<{
          _id: unknown
          title: string
          slug: string
          category?: string
          excerpt?: string
          description?: string
          image?: string
          author?: string
          readTime?: string
          date?: Date
          publishedAt?: Date
          pageType?: string
        }>
      >()

    return dbPosts.map((doc) => ({
      _id: String(doc._id),
      title: doc.title,
      slug: doc.slug,
      category: doc.category || 'General',
      excerpt: doc.excerpt || doc.description || '',
      image: getSafeImageUrl(doc.image),
      author: doc.author || 'Saharanpur Charitable Hospital Team',
      readTime: doc.readTime || '5 min read',
      date: doc.date ? new Date(doc.date).toISOString() : new Date().toISOString(),
      publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : undefined,
      pageType: doc.pageType || 'article',
    }))
  },
  ['blogs-published-list'],
  {
    revalidate: BLOG_REVALIDATE_SECONDS,
    tags: [BLOG_CACHE_TAG],
  }
)

export async function getCachedLatestBlogs(limit = 3): Promise<HomepageBlogItem[]> {
  try {
    return await fetchLatestBlogsCached(limit)
  } catch (error) {
    console.error('[Blog Cache] Failed to fetch latest blogs for homepage:', error)
    return []
  }
}

export async function getCachedPublishedBlogs(): Promise<BlogPostCardItem[]> {
  try {
    return await fetchPublishedBlogsCached()
  } catch (error) {
    console.error('[Blog Cache] Failed to fetch published blogs:', error)
    return []
  }
}

/**
 * Invalidate cached blog queries and listing pages after a blog is published,
 * edited, unpublished, or deleted.
 */
export function revalidateBlogCache(slug?: string): void {
  revalidateTag(BLOG_CACHE_TAG, { expire: 0 })
  revalidatePath('/blog')
  revalidatePath('/')
  if (slug) {
    revalidatePath(`/blog/${slug}`)
  }
}
