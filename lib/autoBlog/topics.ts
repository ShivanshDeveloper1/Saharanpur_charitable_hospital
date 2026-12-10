import { createHash } from 'node:crypto'

const configuredLanguage = (process.env.AUTO_BLOG_LANGUAGE || 'English').trim().toLowerCase()

if (configuredLanguage !== 'english' && configuredLanguage !== 'hinglish') {
  throw new Error('AUTO_BLOG_LANGUAGE must be either English or Hinglish.')
}

export const AUTO_BLOG_TOPICS = [
  { key: 'knee-pain', label: 'Knee pain and joint replacement' },
  { key: 'pregnancy-gynaecology', label: 'Pregnancy care and gynaecology' },
  { key: 'child-health', label: 'Child health and vaccination' },
  { key: 'fracture-bone-health', label: 'Fracture and bone health' },
  { key: 'womens-health-pcos', label: "Women's health and PCOS" },
] as const

export interface AutoBlogTopic {
  key: string
  label: string
}

export function chooseAutoBlogTopic(recentTopicKeys: string[]): AutoBlogTopic {
  const topicCounts = new Map<string, number>()
  for (const key of recentTopicKeys) {
    topicCounts.set(key, (topicCounts.get(key) || 0) + 1)
  }

  return AUTO_BLOG_TOPICS.reduce((leastUsed, topic) =>
    (topicCounts.get(topic.key) || 0) < (topicCounts.get(leastUsed.key) || 0)
      ? topic
      : leastUsed
  )
}

export function createAutoBlogTopicKey(brief: string) {
  const normalizedBrief = brief
    .normalize('NFKC')
    .trim()
    .toLocaleLowerCase('en')
    .replace(/\s+/g, ' ')
  const readablePart = normalizedBrief
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
    .replace(/-+$/g, '')
  const digest = createHash('sha256').update(normalizedBrief).digest('hex').slice(0, 10)

  return `${readablePart || 'topic'}-${digest}`
}

export const AUTO_BLOG_CONFIG = {
  hospitalName: 'Saharanpur Charitable Hospital (SCHARI)',
  hospitalAddress: 'Jail Chungi, Dehradun Road, Saharanpur',
  tone: 'Simple, friendly Indian English',
  targetWordCount: { min: 900, max: 1300 },
  language: configuredLanguage === 'hinglish' ? 'Hinglish' : 'English',
  textModel: process.env.GEMINI_TEXT_MODEL?.trim() || 'gemini-3.8-flash',
  imageModel: process.env.GEMINI_IMAGE_MODEL?.trim() || 'gemini-nano-banana-2.1',
  sourceUrls: [] as string[],
}
