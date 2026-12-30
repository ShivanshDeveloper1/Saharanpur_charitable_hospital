import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import type { Metadata } from 'next'
import { ChevronRight } from 'lucide-react'
import BlogSection, { BlogPostCardItem } from '@/components/(Blog)/BlogSection'
import { connectDB } from '@/lib/db'
import BlogPost from '@/models/Blog'
import { SITE } from '@/lib/site'
import { getSafeImageUrl } from '@/lib/image-utils'

export const dynamic = 'force-dynamic'

const PAGE_TITLE = 'Health Guides & Articles | Saharanpur Charitable Hospital'
const PAGE_DESCRIPTION =
  'Explore patient education guides, treatment information, and preventative health articles written by the Saharanpur Charitable Hospital team.'
const HERO_IMAGE_URL = `${SITE.url}/blog/Hero.avif`

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE.url}/blog`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE.url}/blog`,
    type: 'website',
    images: [
      {
        url: HERO_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: 'Health Guides & Articles at Saharanpur Charitable Hospital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [HERO_IMAGE_URL],
  },
}

async function getPublishedBlogs(): Promise<BlogPostCardItem[]> {
  try {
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

    if (dbPosts && dbPosts.length > 0) {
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
    }
  } catch (error) {
    console.error('[Blog Listing] MongoDB fetch failed:', error)
  }

  return []
}

export default async function BlogPage() {
  const posts = await getPublishedBlogs()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['CollectionPage', 'Blog'],
        '@id': `${SITE.url}/blog#blog`,
        url: `${SITE.url}/blog`,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: 'en-IN',
        publisher: {
          '@type': 'Hospital',
          '@id': `${SITE.url}/#hospital`,
          name: SITE.name,
          url: SITE.url,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE.url}/blog#articles`,
        numberOfItems: posts.length,
        itemListElement: posts.slice(0, 50).map((post, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE.url}/blog/${post.slug}`,
          name: post.title,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Health Guides',
            item: `${SITE.url}/blog`,
          },
        ],
      },
    ],
  }

  return (
    <main className="bg-background text-foreground">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Hero Banner */}
      <section className="relative flex min-h-[48vh] items-center overflow-hidden sm:min-h-[52vh]">
        <div className="absolute inset-0">
          <Image
            src="/blog/Hero.avif"
            alt="Patient health guides and articles"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Brand-colored Overlay */}
        <div className="absolute inset-0 bg-primary-dark/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-medical-line/40" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          {/* Visible Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 type-small text-white/80"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/60" />
            <span className="font-medium text-white">Health Guides</span>
          </nav>

          <div className="max-w-3xl">
            <span className="type-label mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white backdrop-blur-xs">
              Patient Health Education
            </span>

            <h1 className="type-display text-white">
              Health Guides &amp; <span className="text-accent-red">Articles</span>
            </h1>

            <p className="type-lead mt-5 max-w-2xl text-white/90">
              {PAGE_DESCRIPTION}
            </p>

            <div className="mt-6 h-1 w-20 rounded-full bg-accent-red" />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Blog Listing Grid */}
      <BlogSection initialPosts={posts} />
    </main>
  )
}
