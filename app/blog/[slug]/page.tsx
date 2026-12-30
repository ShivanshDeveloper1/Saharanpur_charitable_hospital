import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connectDB } from '@/lib/db'
import BlogPost, { IBlogPost } from '@/models/Blog'
import { SITE } from '@/lib/site'
import BlogContentRenderer from '@/components/(Blog)/BlogContentRenderer'
import RelatedStories, { Post as RelatedStoryItem } from '@/components/(Blog)/RelatedStories'
import SidebarForm from '@/components/(Blog)/SidebarForm'
import RelatedArticlesSidebar from '@/components/(Blog)/RelatedArticlesSidebar'
import { getSafeImageUrl } from '@/lib/image-utils'
import {
  buildBlogMetaTitle,
  estimateWordCount,
  extractTocHeadings,
  formatBritishDate,
} from '@/lib/blog-utils'
import {
  Calendar,
  Clock,
  User,
  ShieldCheck,
  ChevronRight,
  Layers,
  ArrowLeft,
  List,
  RefreshCw,
  Info,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

const DEFAULT_AUTHOR = 'Saharanpur Charitable Hospital Team'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

function getPublicTags(tags?: string[]) {
  return (tags || []).filter((tag) => {
    const normalizedTag = tag.toLowerCase()
    return normalizedTag !== 'auto-generated' && !normalizedTag.startsWith('topic:')
  })
}

function getUniqueKeywords(post: IBlogPost): string[] {
  const seen = new Set<string>()
  const result: string[] = []
  const candidates = [
    post.primaryKeyword,
    ...(post.secondaryKeywords || []),
    ...getPublicTags(post.tags),
  ]

  for (const item of candidates) {
    if (!item || typeof item !== 'string') continue
    const trimmed = item.trim()
    if (!trimmed) continue
    const key = trimmed.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      result.push(trimmed)
    }
  }
  return result
}

async function getPostBySlug(slug: string) {
  try {
    await connectDB()
    const dbPost = await BlogPost.findOne({ slug }).lean()
    if (dbPost) {
      if (!dbPost.isPublished) return null
      return {
        ...dbPost,
        image: getSafeImageUrl(dbPost.image),
        _id: String(dbPost._id),
      } as unknown as IBlogPost
    }
  } catch (err) {
    console.error('[BlogPost Page] MongoDB fetch by slug failed:', err)
  }

  return null
}

// Generate dynamic SEO metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Article Not Found | Saharanpur Charitable Hospital',
      description: 'The requested health article could not be found.',
      robots: { index: false, follow: false },
    }
  }

  if (!post.isPublished) {
    return {
      title: `[Draft] ${post.title}`,
      robots: { index: false, follow: false },
    }
  }

  const metaTitle = buildBlogMetaTitle(post.title, post.seoTitle)
  const metaDescription =
    post.metaDescription ||
    post.excerpt ||
    post.description ||
    'Read patient health guides from the Saharanpur Charitable Hospital team.'
  const canonicalUrl = post.canonicalUrl || `${SITE.url}/blog/${post.slug}`
  const imageUrl = post.image?.startsWith('http')
    ? post.image
    : post.image?.startsWith('/')
    ? `${SITE.url}${post.image}`
    : `${SITE.url}/blog/Hero.avif`

  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      type: 'article',
      publishedTime: post.publishedAt
        ? new Date(post.publishedAt).toISOString()
        : post.date
        ? new Date(post.date).toISOString()
        : undefined,
      modifiedTime: post.updatedAt ? new Date(post.updatedAt).toISOString() : undefined,
      authors: [post.author || DEFAULT_AUTHOR],
      tags: getPublicTags(post.tags),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.imageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Fetch parent pillar info if this is a cluster page
  let parentPillar: { title: string; slug: string } | null = null
  if (post.pageType === 'cluster' && post.pillarSlug) {
    try {
      await connectDB()
      const pillarDoc = await BlogPost.findOne({ slug: post.pillarSlug })
        .select('title slug')
        .lean<{ title: string; slug: string } | null>()
      if (pillarDoc) {
        parentPillar = {
          title: pillarDoc.title,
          slug: pillarDoc.slug,
        }
      }
    } catch {
      // ignore
    }
  }

  // Fetch child cluster articles if this is a pillar page
  let clusterPages: { title: string; slug: string; excerpt: string }[] = []
  if (post.pageType === 'pillar') {
    try {
      await connectDB()
      const clusters = await BlogPost.find({
        isPublished: true,
        pageType: 'cluster',
        pillarSlug: post.slug,
      })
        .select('title slug excerpt')
        .limit(6)
        .lean<Array<{ title: string; slug: string; excerpt?: string }>>()

      clusterPages = clusters.map((c) => ({
        title: c.title,
        slug: c.slug,
        excerpt: c.excerpt || '',
      }))
    } catch {
      // ignore
    }
  }

  // Fetch latest articles for sidebar (excluding current post)
  let latestPosts: {
    id: string
    title: string
    slug: string
    image: string
    date: string
  }[] = []
  try {
    await connectDB()
    const dbRecents = await BlogPost.find({ isPublished: true, slug: { $ne: slug } })
      .sort({ date: -1, createdAt: -1 })
      .limit(6)
      .select('title slug image date createdAt')
      .lean<
        Array<{
          _id: unknown
          title: string
          slug: string
          image?: string
          date?: Date
          createdAt?: Date
        }>
      >()

    if (dbRecents.length > 0) {
      latestPosts = dbRecents.map((p) => ({
        id: String(p._id),
        title: p.title,
        slug: p.slug,
        image: getSafeImageUrl(p.image),
        date: formatBritishDate(p.date || p.createdAt, 'short'),
      }))
    }
  } catch {
    latestPosts = []
  }

  // Fetch recommended stories for bottom section
  let relatedStories: RelatedStoryItem[] = []
  try {
    await connectDB()
    const query: { isPublished: boolean; slug: { $ne: string }; category?: string } = {
      isPublished: true,
      slug: { $ne: slug },
    }
    if (post.category) {
      query.category = post.category
    }
    const dbStories = await BlogPost.find(query)
      .sort({ date: -1 })
      .limit(3)
      .select('title slug image category date author readTime verifiedBy')
      .lean<
        Array<{
          _id: unknown
          title: string
          slug: string
          image?: string
          category?: string
          date?: Date
          author?: string
          readTime?: string
          verifiedBy?: string
        }>
      >()

    if (dbStories.length > 0) {
      relatedStories = dbStories.map((s) => ({
        id: String(s._id),
        title: s.title,
        slug: s.slug,
        image: getSafeImageUrl(s.image),
        category: s.category,
        date: formatBritishDate(s.date, 'short'),
        author: s.author || DEFAULT_AUTHOR,
        readTime: s.readTime,
        verifiedBy: s.verifiedBy,
      }))
    }
  } catch {
    relatedStories = []
  }

  // Dates, TOC & Word Count
  const publishedDateRaw = post.publishedAt || post.date
  const publishedIso = publishedDateRaw ? new Date(publishedDateRaw).toISOString() : undefined
  const modifiedIso = post.updatedAt ? new Date(post.updatedAt).toISOString() : undefined
  const hasUpdatedDate = Boolean(
    publishedIso &&
      modifiedIso &&
      modifiedIso.slice(0, 10) !== publishedIso.slice(0, 10)
  )

  const formattedPublishedDate = formatBritishDate(publishedDateRaw, 'long')
  const formattedUpdatedDate = hasUpdatedDate
    ? formatBritishDate(post.updatedAt, 'long')
    : null

  const tocHeadings = extractTocHeadings(post.content, post.contentHtml)
  const wordCount = estimateWordCount(post.content, post.contentHtml)
  const keywords = getUniqueKeywords(post)

  // JSON-LD Structured Data (@graph with MedicalWebPage + BlogPosting + BreadcrumbList)
  const canonicalUrl = post.canonicalUrl || `${SITE.url}/blog/${post.slug}`
  const imageUrl = post.image?.startsWith('http')
    ? post.image
    : post.image?.startsWith('/')
    ? `${SITE.url}${post.image}`
    : `${SITE.url}/blog/Hero.avif`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['MedicalWebPage', 'BlogPosting'],
        '@id': `${canonicalUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        headline: post.title,
        description: post.metaDescription || post.excerpt || post.description,
        image: [imageUrl],
        url: canonicalUrl,
        inLanguage: 'en-IN',
        articleSection: post.category || 'Healthcare',
        ...(wordCount > 0 ? { wordCount } : {}),
        ...(keywords.length > 0 ? { keywords: keywords.join(', ') } : {}),
        ...(publishedIso ? { datePublished: publishedIso } : {}),
        ...(modifiedIso ? { dateModified: modifiedIso } : {}),
        author: {
          '@type': 'Organization',
          name: post.author || DEFAULT_AUTHOR,
          url: SITE.url,
        },
        ...(post.verifiedBy
          ? {
              reviewedBy: {
                '@type': 'Person',
                name: post.verifiedBy,
              },
            }
          : {}),
        publisher: {
          '@type': 'Hospital',
          '@id': `${SITE.url}/#hospital`,
          name: SITE.name,
          url: SITE.url,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE.url}/icon.png`,
          },
        },
        medicalAudience: {
          '@type': 'MedicalAudience',
          audienceType: 'Patients',
        },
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
          ...(parentPillar
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: parentPillar.title,
                  item: `${SITE.url}/blog/${parentPillar.slug}`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: post.title,
                  item: canonicalUrl,
                },
              ]
            : [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: post.title,
                  item: canonicalUrl,
                },
              ]),
        ],
      },
    ],
  }

  const hasFeaturedImage =
    post.image && (post.image.startsWith('http') || post.image.startsWith('/'))
  const summaryText = post.excerpt || post.description

  return (
    <main className="bg-background text-foreground min-h-screen py-8 lg:py-12">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Breadcrumb Navigation */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 type-small text-text-muted"
        >
          <Link href="/" className="hover:text-accent-red transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-text-muted/60" />
          <Link href="/blog" className="hover:text-accent-red transition-colors">
            Health Guides
          </Link>

          {parentPillar && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-text-muted/60" />
              <Link
                href={`/blog/${parentPillar.slug}`}
                className="font-medium text-medical-line hover:text-accent-red transition-colors"
              >
                {parentPillar.title}
              </Link>
            </>
          )}

          <ChevronRight className="h-3.5 w-3.5 text-text-muted/60" />
          <span className="font-medium text-primary-dark truncate max-w-xs sm:max-w-md">
            {post.title}
          </span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ================= LEFT MAIN CONTENT (8 COLS) ================= */}
          <article className="lg:col-span-8 min-w-0">
            {/* Category Tag & Archetype Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="type-label inline-block rounded bg-accent-red px-3 py-1 text-white">
                {post.category || 'Healthcare'}
              </span>

              {post.pageType === 'pillar' && (
                <span className="type-label inline-flex items-center gap-1.5 rounded border border-medical-line/25 bg-medical-blue/40 px-2.5 py-1 text-primary-dark">
                  <Layers className="h-3.5 w-3.5" />
                  Core Guide
                </span>
              )}

              {post.pageType === 'cluster' && parentPillar && (
                <Link
                  href={`/blog/${parentPillar.slug}`}
                  className="inline-flex items-center gap-1.5 rounded border border-medical-line/25 bg-medical-blue/30 px-2.5 py-1 text-xs font-semibold text-primary-dark transition-colors hover:bg-medical-blue/55"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Series: {parentPillar.title}</span>
                </Link>
              )}
            </div>

            {/* Primary Article H1 */}
            <h1 className="type-h1 mt-4 text-primary-dark">
              {post.title}
            </h1>

            {/* Author & Meta Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-medical-line/15 py-3.5 type-small text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-medical-line shrink-0" />
                <span>
                  By{' '}
                  <strong className="font-semibold text-primary-dark">
                    {post.author || DEFAULT_AUTHOR}
                  </strong>
                </span>
              </span>

              <span className="text-medical-line/40" aria-hidden="true">•</span>

              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-medical-line shrink-0" />
                <time dateTime={publishedIso}>{formattedPublishedDate}</time>
              </span>

              {formattedUpdatedDate && (
                <>
                  <span className="text-medical-line/40" aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-medical-line shrink-0" />
                    <span>
                      Updated <time dateTime={modifiedIso}>{formattedUpdatedDate}</time>
                    </span>
                  </span>
                </>
              )}

              <span className="text-medical-line/40" aria-hidden="true">•</span>

              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-medical-line shrink-0" />
                <span>{post.readTime || '5 min read'}</span>
              </span>

              {post.verifiedBy && (
                <>
                  <span className="text-medical-line/40" aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1.5 rounded border border-medical-line/25 bg-medical-blue/40 px-2.5 py-0.5 text-xs font-semibold text-primary-dark">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    Reviewed by {post.verifiedBy}
                  </span>
                </>
              )}
            </div>

            {/* Key Summary Box (AEO / GEO quick-answer block) */}
            {summaryText && (
              <div className="mt-6 max-w-[68ch] rounded-xl border-l-4 border-primary-dark bg-medical-blue/25 p-5">
                <p className="type-label text-primary-dark">Key Summary</p>
                <p className="type-lead mt-2 text-foreground/90">
                  {summaryText}
                </p>
              </div>
            )}

            {/* Featured Image */}
            {hasFeaturedImage && (
              <div className="relative my-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-medical-line/15 bg-surface shadow-xs">
                <img
                  src={post.image}
                  alt={post.imageAlt || post.title}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
            )}

            {/* Auto "In This Article" Table of Contents (SSR) */}
            {tocHeadings.length >= 2 && (
              <nav
                aria-label="Table of contents"
                className="mb-9 max-w-[68ch] rounded-2xl border border-medical-line/20 bg-surface p-5 sm:p-6 shadow-xs"
              >
                <div className="flex items-center gap-2 border-b border-medical-line/15 pb-3">
                  <List className="h-4 w-4 text-accent-red shrink-0" />
                  <h2 className="type-label text-primary-dark">In This Article</h2>
                </div>
                <ul className="mt-3.5 space-y-2">
                  {tocHeadings.map((heading) => (
                    <li
                      key={heading.id}
                      className={heading.level === 3 ? 'pl-5' : undefined}
                    >
                      <a
                        href={`#${heading.id}`}
                        className={`type-small inline-flex items-baseline gap-2 transition-colors hover:text-accent-red ${
                          heading.level === 2
                            ? 'font-semibold text-primary-dark'
                            : 'font-normal text-text-muted'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={
                            heading.level === 2
                              ? 'h-1.5 w-1.5 shrink-0 rounded-full bg-accent-red translate-y-[-1px]'
                              : 'h-1 w-1 shrink-0 rounded-full bg-medical-line/60 translate-y-[-1px]'
                          }
                        />
                        <span>{heading.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Main Rich-Text Content (HTML, Markdown, Tiptap JSON, Legacy Blocks) */}
            <BlogContentRenderer
              content={post.content}
              contentHtml={post.contentHtml}
            />

            {/* Pillar Page: Cluster Sub-topics */}
            {post.pageType === 'pillar' && clusterPages.length > 0 && (
              <section className="mt-12 max-w-[68ch] rounded-2xl border border-medical-line/20 bg-surface p-6 sm:p-8 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <Layers className="h-5 w-5 text-accent-red shrink-0" />
                  <h2 className="type-h3 text-primary-dark">
                    Articles in This Guide
                  </h2>
                </div>
                <p className="type-small text-text-muted mb-6">
                  Explore focused articles on related conditions, procedures, and care:
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {clusterPages.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/blog/${c.slug}`}
                      className="group block rounded-xl border border-medical-line/15 bg-background p-4 transition-all hover:border-accent-red/40 hover:shadow-xs"
                    >
                      <h3 className="type-small font-semibold text-primary-dark group-hover:text-accent-red transition-colors">
                        {c.title}
                      </h3>
                      {c.excerpt && (
                        <p className="mt-1.5 line-clamp-2 type-small text-text-muted">
                          {c.excerpt}
                        </p>
                      )}
                      <span className="mt-3 inline-flex items-center text-xs font-semibold text-accent-red">
                        Read article →
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Factual Medical Education Notice */}
            <aside
              aria-label="Medical information notice"
              className="mt-10 max-w-[68ch] rounded-2xl border border-medical-line/20 bg-medical-blue/20 p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
                <div className="space-y-2">
                  <p className="type-label text-primary-dark">
                    Patient Education Notice
                  </p>
                  <p className="type-small text-foreground/90">
                    This article is written by the Saharanpur Charitable Hospital team for general patient education and does not replace an in-person consultation with a qualified doctor. If you have symptoms or need personalised advice, please consult a clinician directly.
                  </p>
                </div>
              </div>
            </aside>
          </article>

          {/* ================= RIGHT SIDEBAR (4 COLS) ================= */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-8">
            <SidebarForm />
            <RelatedArticlesSidebar posts={latestPosts} />
          </aside>
        </div>

        {/* ================= BOTTOM RECOMMENDED STORIES SECTION ================= */}
        <RelatedStories stories={relatedStories} />
      </div>
    </main>
  )
}
