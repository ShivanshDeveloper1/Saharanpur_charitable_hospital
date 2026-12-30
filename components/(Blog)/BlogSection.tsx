'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getSafeImageUrl } from '@/lib/image-utils'
import { formatBritishDate } from '@/lib/blog-utils'
import { Calendar, Clock, ArrowRight, Search, X, Layers } from 'lucide-react'

export interface BlogPostCardItem {
  id?: string | number
  _id?: string
  title: string
  slug: string
  category: string
  date?: string | Date
  publishedAt?: string | Date
  image?: string
  excerpt?: string
  description?: string
  author?: string
  readTime?: string
  pageType?: string
}

interface BlogSectionProps {
  initialPosts: BlogPostCardItem[]
}

const INITIAL_GRID_COUNT = 9

export default function BlogSection({ initialPosts = [] }: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(INITIAL_GRID_COUNT)

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const post of initialPosts) {
      if (!post.category) continue
      counts.set(post.category, (counts.get(post.category) || 0) + 1)
    }
    return counts
  }, [initialPosts])

  const categories = useMemo(() => {
    return ['All', ...Array.from(categoryCounts.keys())]
  }, [categoryCounts])

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return initialPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory

      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        (post.category && post.category.toLowerCase().includes(query)) ||
        (post.excerpt && post.excerpt.toLowerCase().includes(query))

      return matchesCategory && matchesSearch
    })
  }, [initialPosts, selectedCategory, searchQuery])

  const showFeaturedSpotlight =
    selectedCategory === 'All' &&
    searchQuery.trim() === '' &&
    filteredPosts.length > 0

  const featuredPost = showFeaturedSpotlight ? filteredPosts[0] : null
  const gridPool = showFeaturedSpotlight ? filteredPosts.slice(1) : filteredPosts
  const visibleGridPosts = gridPool.slice(0, visibleCount)
  const remainingCount = Math.max(gridPool.length - visibleGridPosts.length, 0)

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setVisibleCount(INITIAL_GRID_COUNT)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setVisibleCount(INITIAL_GRID_COUNT)
  }

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setVisibleCount(INITIAL_GRID_COUNT)
  }

  return (
    <section
      aria-label="Published health articles"
      className="bg-background py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Search & Filter Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div className="relative w-full sm:max-w-md">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
            />
            <input
              id="blog-search"
              type="search"
              placeholder="Search health topics, treatments, symptoms..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="h-11 w-full rounded-xl border border-medical-line/20 bg-surface pl-10 pr-10 text-sm text-foreground outline-none transition placeholder:text-text-muted focus:border-accent-red focus:ring-4 focus:ring-accent-red/10 [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => handleSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-muted transition-colors hover:bg-medical-blue/35 hover:text-primary-dark"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="type-small text-text-muted font-medium">
            Showing {filteredPosts.length} of {initialPosts.length} articles
          </div>
        </div>

        {/* Categories Bar with Counts */}
        <div
          className="mb-10 flex gap-2 overflow-x-auto border-b border-medical-line/15 pb-4"
          aria-label="Filter articles by category"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category
            const count =
              category === 'All'
                ? initialPosts.length
                : categoryCounts.get(category) || 0

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors ${
                  isActive
                    ? 'bg-accent-red text-white shadow-xs'
                    : 'bg-medical-blue/35 text-primary-dark hover:bg-medical-blue/65'
                }`}
              >
                <span>{category}</span>
                <span
                  className={
                    isActive
                      ? 'text-white/85 font-medium'
                      : 'text-medical-line font-medium'
                  }
                >
                  ({count})
                </span>
              </button>
            )
          })}
        </div>

        {filteredPosts.length > 0 ? (
          <div className="space-y-12">
            {/* Featured Latest Article Spotlight */}
            {featuredPost && (() => {
              const featuredImage = getSafeImageUrl(featuredPost.image)

              return (
                <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-medical-line/20 bg-surface shadow-xs transition-all hover:border-medical-line/40 hover:shadow-md lg:grid-cols-12">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    aria-label={`Read featured article: ${featuredPost.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-medical-blue/15 lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
                  >
                    <Image
                      src={featuredImage}
                      alt={featuredPost.title}
                      fill
                      priority
                      unoptimized={featuredImage.startsWith('http')}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div className="flex flex-wrap items-center gap-2 mb-3.5">
                      <span className="type-label inline-block rounded bg-accent-red px-2.5 py-1 text-white">
                        Latest Guide
                      </span>
                      {featuredPost.category && (
                        <span className="inline-block rounded bg-medical-blue/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">
                          {featuredPost.category}
                        </span>
                      )}
                      {featuredPost.pageType === 'pillar' && (
                        <span className="inline-flex items-center gap-1 rounded border border-medical-line/20 bg-medical-blue/45 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">
                          <Layers className="h-3 w-3" />
                          Core Guide
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-medical-line" />
                        {formatBritishDate(
                          featuredPost.publishedAt || featuredPost.date,
                          'long'
                        )}
                      </span>
                      {featuredPost.readTime && (
                        <>
                          <span aria-hidden="true">•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-medical-line" />
                            {featuredPost.readTime}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="type-h2 text-primary-dark transition-colors group-hover:text-accent-red">
                      <Link href={`/blog/${featuredPost.slug}`}>
                        {featuredPost.title}
                      </Link>
                    </h2>

                    {(featuredPost.excerpt || featuredPost.description) && (
                      <p className="mt-3.5 line-clamp-3 type-body text-text-muted">
                        {featuredPost.excerpt || featuredPost.description}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-medical-line/15 pt-5">
                      <span className="type-small font-medium text-text-muted">
                        By {featuredPost.author || 'Saharanpur Charitable Hospital Team'}
                      </span>

                      <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-accent-red px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })()}

            {/* Blog Grid */}
            {visibleGridPosts.length > 0 && (
              <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {visibleGridPosts.map((post) => {
                  const postKey = String(post._id || post.id || post.slug)
                  const postExcerpt = post.excerpt || post.description || ''
                  const safeImage = getSafeImageUrl(post.image)

                  return (
                    <article
                      key={postKey}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-medical-line/15 bg-surface shadow-xs transition-all hover:border-medical-line/35 hover:shadow-md"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        aria-label={`Read article: ${post.title}`}
                        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-medical-line/10 bg-medical-blue/15"
                      >
                        <Image
                          src={safeImage}
                          alt={post.title}
                          fill
                          unoptimized={safeImage.startsWith('http')}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          {post.category && (
                            <span className="inline-block rounded bg-medical-blue/40 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">
                              {post.category}
                            </span>
                          )}
                          {post.pageType === 'pillar' && (
                            <span className="inline-flex items-center gap-1 rounded border border-medical-line/20 bg-background px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary-dark">
                              <Layers className="h-3 w-3 text-accent-red" />
                              Core Guide
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted mb-2.5">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-medical-line" />
                            {formatBritishDate(post.publishedAt || post.date, 'short')}
                          </span>
                          {post.readTime && (
                            <>
                              <span aria-hidden="true">•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5 text-medical-line" />
                                {post.readTime}
                              </span>
                            </>
                          )}
                        </div>

                        <h2 className="type-h3 text-primary-dark transition-colors group-hover:text-accent-red">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>

                        {postExcerpt && (
                          <p className="mt-3 line-clamp-3 type-small text-text-muted">
                            {postExcerpt}
                          </p>
                        )}

                        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-medical-line/10">
                          <span className="truncate text-xs font-medium text-text-muted">
                            By {post.author || 'Saharanpur Charitable Hospital Team'}
                          </span>

                          <Link
                            href={`/blog/${post.slug}`}
                            className="shrink-0 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-accent-red hover:text-primary-dark transition-colors"
                          >
                            <span>Read</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}

            {/* Load More Button */}
            {remainingCount > 0 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => prev + INITIAL_GRID_COUNT)
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-primary-dark/25 bg-surface px-6 py-3 text-sm font-semibold text-primary-dark shadow-xs transition hover:border-accent-red hover:bg-accent-red hover:text-white"
                >
                  <span>Load More Articles</span>
                  <span className="text-xs opacity-80">
                    ({remainingCount} remaining)
                  </span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-medical-line/15 bg-surface px-5 py-16 text-center">
            <h3 className="type-h3 text-primary-dark">
              No matching articles found
            </h3>
            <p className="mt-2 type-small text-text-muted">
              Try adjusting your search query or selecting a different category.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center rounded-xl bg-accent-red px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:opacity-90"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
