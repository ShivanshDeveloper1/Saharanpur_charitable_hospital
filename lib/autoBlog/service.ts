import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { connectDB } from '@/lib/db'
import { SITE } from '@/lib/site'
import BlogPost from '@/models/Blog'
import { acquireAutoBlogLock, releaseAutoBlogLock } from '@/models/AutoBlogGenerationLock'
import { resolveAutoBlogContext } from './context'
import { generateAndUploadCover, createImagePromptFromTitle } from './image'
import { generateBlog } from './generate'
import { AUTO_BLOG_TOPICS, chooseAutoBlogTopic, createAutoBlogTopicKey } from './topics'

const IST_OFFSET_MINUTES = 330
const GENERATION_LOCK_KEY = 'auto-blog-generation'
const GENERATION_LOCK_LEASE_MS = 8 * 60 * 1000
const BLOG_INSTRUCTIONS_PATH = path.join(
  process.cwd(),
  '.agents',
  'skills',
  'blog-planning',
  'SKILL.md'
)

function getIstDayBounds(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const getPart = (type: 'year' | 'month' | 'day') => Number(parts.find((part) => part.type === type)?.value)
  const start = new Date(Date.UTC(getPart('year'), getPart('month') - 1, getPart('day')) - IST_OFFSET_MINUTES * 60_000)
  return { start, end: new Date(start.getTime() + 24 * 60 * 60 * 1000) }
}

function topicKeyFromTags(tags: string[] = []) {
  return tags.find((tag) => tag.startsWith('topic:'))?.slice('topic:'.length) || ''
}

function getReadTime(content: string) {
  const minutes = Math.max(1, Math.ceil(content.trim().split(/\s+/).filter(Boolean).length / 200))
  return `${minutes} min read`
}

function normalizeTags(tags: string[]) {
  return [...new Set(tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean))]
}

export async function findTodaysAutoBlog() {
  await connectDB()
  const { start, end } = getIstDayBounds()
  return BlogPost.findOne({
    isPublished: false,
    tags: 'auto-generated',
    $or: [
      { createdAt: { $gte: start, $lt: end } },
      { date: { $gte: start, $lt: end } },
    ],
  })
    .sort({ createdAt: -1, date: -1 })
    .select('title slug createdAt date')
    .lean()
}

export async function generateAndSaveDraft(userBrief?: string) {
  await connectDB()
  const lockToken = await acquireAutoBlogLock(GENERATION_LOCK_KEY, GENERATION_LOCK_LEASE_MS)

  try {
    const recentPosts = await BlogPost.find({})
      .sort({ createdAt: -1, date: -1 })
      .limit(50)
      .select('title tags createdAt date')
      .lean()

    const recentTitles = recentPosts.map((post) => String(post.title || '')).filter(Boolean)
    const recentTopicKeys = recentPosts.map((post) => topicKeyFromTags(post.tags || [])).filter(Boolean)
    const brief = userBrief?.trim() || ''
    const topic = brief
      ? { key: createAutoBlogTopicKey(brief), label: brief }
      : chooseAutoBlogTopic(recentTopicKeys)
    const context = await resolveAutoBlogContext(brief || topic.label)
    const instructions = await readFile(BLOG_INSTRUCTIONS_PATH, 'utf8')
    const { blog, content } = await generateBlog({
      topicLabel: topic.label,
      topicKey: topic.key,
      userBrief: brief || undefined,
      instructions,
      context: context.instructionsContext,
      allowedInternalLinks: context.allowedInternalLinks,
      recentTitles,
    })

    let slug = blog.slug
    let suffix = 2
    while (await BlogPost.exists({ slug })) {
      slug = `${blog.slug}-${suffix}`
      suffix += 1
    }

    const errors: string[] = []
    let image = ''
    try {
      image = await generateAndUploadCover(blog.imagePrompt || createImagePromptFromTitle(blog.title))
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Cover image generation failed.'
      console.error('[AutoBlog] Cover image generation failed:', message)
      errors.push(message)
    }

    const tags = normalizeTags([
      ...blog.tags,
      'auto-generated',
      `topic:${topic.key}`,
    ])
    const now = new Date()
    const post = await BlogPost.create({
      title: blog.title,
      slug,
      excerpt: blog.excerpt,
      description: blog.excerpt,
      content,
      contentHtml: content,
      image,
      imageAlt: blog.heroImageAlt,
      category: blog.category,
      categorySlug: blog.category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''),
      author: 'Clinical Team',
      verifiedBy: '',
      readTime: getReadTime(content),
      date: now,
      seoTitle: blog.seoTitle,
      metaDescription: blog.metaDescription,
      primaryKeyword: blog.primaryKeyword,
      secondaryKeywords: blog.secondaryKeywords,
      internalLinks: blog.internalLinks,
      canonicalUrl: `${SITE.url}/blog/${slug}`,
      pageType: 'article',
      pillarSlug: '',
      relatedSlugs: [],
      tags,
      isPublished: false,
      publishedAt: null,
    })

    return {
      id: String(post._id),
      title: post.title,
      slug: post.slug,
      image: post.image,
      topic: topic.label,
      createdAt: post.createdAt || post.date,
      errors,
    }
  } finally {
    await releaseAutoBlogLock(GENERATION_LOCK_KEY, lockToken)
  }
}

export async function getAutoBlogDashboardData() {
  await connectDB()

  const drafts = await BlogPost.find({ isPublished: false, tags: 'auto-generated' })
    .sort({ createdAt: -1, date: -1 })
    .select('title slug excerpt image imageAlt createdAt date tags')
    .lean()

  const recent = await BlogPost.find({ tags: 'auto-generated' })
    .sort({ createdAt: -1, date: -1 })
    .limit(20)
    .select('title tags createdAt date')
    .lean()

  const recentTopicEntries = recent.map((post) => ({
    title: String(post.title || ''),
    topicKey: topicKeyFromTags(post.tags || []),
    generatedAt: post.createdAt || post.date,
  }))
  const latestTopicKey = recentTopicEntries.map((entry) => entry.topicKey).find(Boolean)
  const latestIndex = AUTO_BLOG_TOPICS.findIndex((topic) => topic.key === latestTopicKey)
  const upcomingTopics = Array.from({ length: 3 }, (_, index) =>
    AUTO_BLOG_TOPICS[(latestIndex + 1 + index + AUTO_BLOG_TOPICS.length) % AUTO_BLOG_TOPICS.length]
  )

  return {
    topics: AUTO_BLOG_TOPICS,
    upcomingTopics,
    recentTopics: recentTopicEntries,
    drafts: drafts.map((draft) => ({
      id: String(draft._id),
      title: draft.title,
      slug: draft.slug,
      excerpt: draft.excerpt || '',
      image: draft.image || '',
      imageAlt: draft.imageAlt || '',
      createdAt: draft.createdAt || draft.date,
    })),
  }
}

export function isAutoGeneratedDraft(post: { isPublished?: boolean; tags?: string[] }) {
  return !post.isPublished && (post.tags || []).includes('auto-generated')
}
