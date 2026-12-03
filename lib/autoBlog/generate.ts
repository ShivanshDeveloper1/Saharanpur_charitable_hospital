import { generateAndRefineBlog } from '@/lib/(blogs)/ai/ai-blog-service'
import type { GeneratedBlog } from '@/lib/(blogs)/ai/blog-schema'
import { AUTO_BLOG_CONFIG, type AutoBlogTopic } from './topics'

const REQUIRED_FAQ_COUNT = 4
const MAX_ATTEMPTS = 3

export interface AutoBlogGenerationInput {
  topicLabel: string
  topicKey: string
  userBrief?: string
  instructions: string
  context: string
  allowedInternalLinks: string[]
  recentTitles: string[]
}

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length
}

function formatFaqs(faqs: GeneratedBlog['faqs']) {
  return [
    '## Frequently asked questions',
    ...faqs.flatMap((faq) => [`### ${faq.question}`, faq.answer]),
  ].join('\n\n')
}

function validateGeneratedBlog(
  blog: GeneratedBlog,
  expectedTopicKey: string,
  allowedInternalLinks: string[]
) {
  const issues: string[] = []
  const content = blog.content.trim()
  const fullContent = `${content}\n\n${formatFaqs(blog.faqs)}`
  const words = wordCount(fullContent)

  if (!blog.title.trim()) issues.push('Title is required.')
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(blog.slug)) issues.push('Slug must contain lowercase letters, numbers, and hyphens only.')
  if (!blog.excerpt.trim()) issues.push('Excerpt is required.')
  if (!blog.category.trim()) issues.push('Category is required.')
  if (blog.seoTitle.length > 60) issues.push('SEO title must be 60 characters or fewer.')
  if (blog.metaDescription.length < 120 || blog.metaDescription.length > 180) {
    issues.push('Meta description must be between 120 and 180 characters.')
  }
  if (blog.faqs.length !== REQUIRED_FAQ_COUNT) issues.push('Exactly four FAQ items are required.')
  if (/^#\s/m.test(content)) issues.push('Article body must not contain an H1; the page title is the single H1.')
  if (!/^##\s+/m.test(content) || !/^###\s+/m.test(content)) {
    issues.push('Article body must include clear H2 and H3 headings.')
  }
  if (!/when to see a doctor/i.test(content)) issues.push('Include a “When to see a doctor” section.')
  if (!/saharanpur|western uttar pradesh/i.test(content)) {
    issues.push('Include relevant Saharanpur or western Uttar Pradesh context.')
  }
  if (!/general information/i.test(content) || !/not a substitute for.{0,30}doctor/i.test(content)) {
    issues.push('Include the general-information and not-a-substitute-for-doctor disclaimer.')
  }
  if (words < AUTO_BLOG_CONFIG.targetWordCount.min || words > AUTO_BLOG_CONFIG.targetWordCount.max) {
    issues.push(`Article must contain ${AUTO_BLOG_CONFIG.targetWordCount.min}-${AUTO_BLOG_CONFIG.targetWordCount.max} words; got ${words}.`)
  }
  if (!blog.imagePrompt?.trim()) issues.push('An image prompt is required.')
  if (!blog.heroImageAlt.trim()) issues.push('Image alt text is required.')
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(expectedTopicKey) || blog.topicKey !== expectedTopicKey) {
    issues.push('Return the exact application-provided topic key.')
  }
  if (blog.internalLinks.some((link) => !allowedInternalLinks.includes(link))) {
    issues.push('Internal links must use only the verified URLs supplied in context.')
  }

  return { issues, content: fullContent }
}

export async function generateBlog(input: AutoBlogGenerationInput): Promise<{
  blog: GeneratedBlog
  content: string
  topic: AutoBlogTopic
}> {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not configured.')
  if (!AUTO_BLOG_CONFIG.textModel) throw new Error('GEMINI_TEXT_MODEL is not configured.')

  let lastError = 'Gemini did not return a valid blog.'
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const sourceInstructions = AUTO_BLOG_CONFIG.sourceUrls.length
        ? `Use these URLs only as research context. Write original wording and structure; never copy sentences: ${AUTO_BLOG_CONFIG.sourceUrls.join(', ')}`
        : 'No additional source URLs were supplied.'
      const languageInstructions = input.userBrief
        ? 'Follow the language explicitly requested in the user brief. If none is specified, preserve the language of the brief; do not translate it.'
        : `Language: ${AUTO_BLOG_CONFIG.language}.`
      const topicInstructions = input.userBrief
        ? `Use the user's finalized brief as the requested subject and requirements:\n${input.userBrief}\nReturn this exact application-assigned topicKey: ${input.topicKey}. Do not choose or replace the topic.`
        : `Create an article about the selected seed topic "${input.topicLabel}". Return this exact topicKey: ${input.topicKey}.`
      const recentTitleInstructions = `Do not repeat or closely duplicate any of these recent titles: ${input.recentTitles.length ? input.recentTitles.join(' | ') : 'None yet'}.`

      const promptTopic = input.userBrief ? 'the user-provided blog brief' : input.topicLabel
      const blog = await generateAndRefineBlog(promptTopic, 'patient education', {
        model: AUTO_BLOG_CONFIG.textModel,
        instructions: input.instructions,
        context: input.context,
        includeImagePrompt: true,
        includeTopicKey: true,
        extraInstructions: `
${topicInstructions}
${languageInstructions}
Tone: ${input.userBrief ? 'Clear, friendly, and natural in the requested language' : AUTO_BLOG_CONFIG.tone}.
Hospital: ${AUTO_BLOG_CONFIG.hospitalName}, ${AUTO_BLOG_CONFIG.hospitalAddress}.
Target ${AUTO_BLOG_CONFIG.targetWordCount.min}-${AUTO_BLOG_CONFIG.targetWordCount.max} words in the final article, including the FAQ section.
${recentTitleInstructions}
The article body must be Markdown, not HTML. The page template supplies the only H1 from the article title, so do not put any H1 in content. Use a strong introduction and clear H2/H3 structure, including an explicit “When to see a doctor” section and relevant Saharanpur/western Uttar Pradesh context. Include a soft call to contact SCHARI.
Return exactly four distinct FAQ objects. Do not include an FAQ heading or FAQ answers in content; they will be added from the FAQ array.
Include this exact sentence: "This is general information and not a substitute for a doctor's advice."
Medical safety: do not diagnose, name medicines with doses, claim guaranteed cures, invent patient stories, or invent doctor names or quotes. Do not invent statistics or local services.
Use only the verified internal links supplied in context. Return only those relative paths in internalLinks; do not invent URLs.
The imagePrompt must describe a clean medical illustration related to the title: flat or soft 3D, bright calm colors, 16:9, no text, no realistic faces, and no fake doctors or patients. Prefer anatomy, joints, bones, or relevant medical objects.
${sourceInstructions}`,
      })

      const { issues, content } = validateGeneratedBlog(
        blog,
        input.topicKey,
        input.allowedInternalLinks
      )
      if (!issues.length) {
        return {
          blog,
          content,
          topic: { key: input.topicKey, label: input.topicLabel },
        }
      }
      lastError = issues.join(' ')
    } catch (error) {
      lastError = error instanceof Error ? error.message : 'Gemini generation failed.'
    }
  }

  throw new Error(`Could not generate a valid blog after ${MAX_ATTEMPTS} attempts. ${lastError}`)
}
