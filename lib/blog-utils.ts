import { IBlogBlock } from '@/models/Blog'

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

export function stripHtmlTags(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

export function stripMarkdownInline(input: string): string {
  return input
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\s+#+\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function slugifyHeading(text: string): string {
  const cleaned = stripHtmlTags(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
  return cleaned || 'section'
}

export function createIdGenerator(): (text: string, preferredId?: string) => string {
  const usedIds = new Set<string>()
  return (text: string, preferredId?: string) => {
    const base = preferredId?.trim() || slugifyHeading(text)
    if (!usedIds.has(base)) {
      usedIds.add(base)
      return base
    }
    let counter = 2
    while (usedIds.has(`${base}-${counter}`)) {
      counter += 1
    }
    const candidate = `${base}-${counter}`
    usedIds.add(candidate)
    return candidate
  }
}

export function normalizeMarkdownString(raw: string): string {
  if (
    raw.includes('<p>##') ||
    raw.includes('<p>###') ||
    raw.includes('<p>- ') ||
    raw.includes('<p>* ')
  ) {
    return raw
      .replace(/<p>(#{1,6}\s+[^<]+)<\/p>/g, '$1\n\n')
      .replace(/<p>([*-]\s+[^<]+)<\/p>/g, '$1\n\n')
      .replace(/<p>/g, '\n\n')
      .replace(/<\/p>/g, '\n\n')
      .replace(/<br\s*\/?>/g, '\n')
  }
  return raw
}

export function isMarkdownContent(raw: string): boolean {
  return (
    /(^|\n)#{1,6}\s/m.test(raw) ||
    /\|\s*---+\s*\|/.test(raw) ||
    /(^|\n)[-*]\s+\*\*/m.test(raw) ||
    raw.includes('<p>##')
  )
}

export interface TiptapMark {
  type: string
  attrs?: {
    href?: string
    [key: string]: unknown
  }
}

export interface TiptapNode {
  type?: string
  text?: string
  attrs?: {
    level?: number
    src?: string
    alt?: string
    [key: string]: unknown
  }
  marks?: TiptapMark[]
  content?: TiptapNode[]
}

function parseTiptapDoc(content: unknown): { type: 'doc'; content: TiptapNode[] } | null {
  let parsed = content
  if (
    typeof content === 'string' &&
    (content.startsWith('{"type":"doc"') || content.startsWith('{"type": "doc"'))
  ) {
    try {
      parsed = JSON.parse(content)
    } catch {
      return null
    }
  }
  if (
    parsed &&
    typeof parsed === 'object' &&
    (parsed as TiptapNode).type === 'doc' &&
    Array.isArray((parsed as TiptapNode).content)
  ) {
    return parsed as { type: 'doc'; content: TiptapNode[] }
  }
  return null
}

function extractTiptapText(node?: TiptapNode | null): string {
  if (!node) return ''
  if (typeof node.text === 'string') return node.text
  if (Array.isArray(node.content)) {
    return node.content.map((child) => extractTiptapText(child)).join(' ')
  }
  return ''
}

export function extractTocHeadings(
  content: unknown,
  contentHtml?: string
): TocHeading[] {
  const nextId = createIdGenerator()
  const headings: TocHeading[] = []

  // 1. Legacy blocks array
  if (
    Array.isArray(content) &&
    content.length > 0 &&
    ((content[0] as IBlogBlock)?.type || (content[0] as IBlogBlock)?.segments)
  ) {
    for (const block of content as IBlogBlock[]) {
      if (block.type === 'heading') {
        const text = (block.segments?.map((s) => s.text).join('') || '').trim()
        if (text) {
          headings.push({ id: nextId(text), text, level: 2 })
        }
      }
    }
    return headings
  }

  // 2. Tiptap JSON document
  const tiptapDoc = parseTiptapDoc(content)
  if (tiptapDoc) {
    for (const node of tiptapDoc.content) {
      if (node?.type === 'heading') {
        const rawLevel = node.attrs?.level || 2
        if (rawLevel === 2 || rawLevel === 3) {
          const text = extractTiptapText(node).replace(/\s+/g, ' ').trim()
          if (text) {
            headings.push({ id: nextId(text), text, level: rawLevel })
          }
        }
      }
    }
    return headings
  }

  // 3. String content (Markdown or HTML)
  const rawString =
    typeof content === 'string' && content.trim() ? content : contentHtml || ''
  if (!rawString) return headings

  if (isMarkdownContent(rawString)) {
    const normalized = normalizeMarkdownString(rawString)
    const lines = normalized.split(/\r?\n/)
    let inCodeFence = false

    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.startsWith('```')) {
        inCodeFence = !inCodeFence
        continue
      }
      if (inCodeFence) continue

      const match = trimmed.match(/^(#{1,3})\s+(.+?)\s*$/)
      if (match) {
        const hashCount = match[1].length
        const cleanText = stripMarkdownInline(match[2])
        if (cleanText) {
          const level: 2 | 3 = hashCount <= 2 ? 2 : 3
          headings.push({ id: nextId(cleanText), text: cleanText, level })
        }
      }
    }
    return headings
  }

  // 4. Rich HTML
  const headingRegex = /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi
  let match: RegExpExecArray | null
  while ((match = headingRegex.exec(rawString)) !== null) {
    const level = (Number(match[1]) === 3 ? 3 : 2) as 2 | 3
    const attrs = match[2] || ''
    const inner = match[3] || ''
    const text = stripHtmlTags(inner)
    if (!text) continue

    const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i)
    const id = existingIdMatch ? nextId(text, existingIdMatch[1]) : nextId(text)
    headings.push({ id, text, level })
  }

  return headings
}

export function injectHeadingIdsAndWrapTables(html: string): string {
  const nextId = createIdGenerator()

  let updated = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (fullMatch, level: string, attrs: string, inner: string) => {
      const text = stripHtmlTags(inner)
      if (!text) return fullMatch

      const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i)
      if (existingIdMatch) {
        nextId(text, existingIdMatch[1])
        return fullMatch
      }

      const id = nextId(text)
      return `<h${level}${attrs} id="${id}">${inner}</h${level}>`
    }
  )

  if (updated.includes('<table') && !updated.includes('overflow-x-auto')) {
    updated = updated
      .replace(
        /<table/gi,
        '<div class="overflow-x-auto my-7 rounded-xl border border-medical-line/20 shadow-xs"><table'
      )
      .replace(/<\/table>/gi, '</table></div>')
  }

  return updated
}

export function estimateWordCount(content: unknown, contentHtml?: string): number {
  let plainText = ''

  if (
    Array.isArray(content) &&
    content.length > 0 &&
    ((content[0] as IBlogBlock)?.type || (content[0] as IBlogBlock)?.segments)
  ) {
    const parts: string[] = []
    for (const block of content as IBlogBlock[]) {
      if (block.segments) {
        parts.push(block.segments.map((s) => s.text).join(' '))
      }
      if (block.items) {
        parts.push(block.items.join(' '))
      }
    }
    plainText = parts.join(' ')
  } else {
    const tiptapDoc = parseTiptapDoc(content)
    if (tiptapDoc) {
      plainText = extractTiptapText(tiptapDoc)
    } else {
      const rawString =
        typeof content === 'string' && content.trim() ? content : contentHtml || ''
      if (isMarkdownContent(rawString)) {
        plainText = stripMarkdownInline(stripHtmlTags(normalizeMarkdownString(rawString)))
      } else {
        plainText = stripHtmlTags(rawString)
      }
    }
  }

  return plainText
    .split(/\s+/)
    .filter((word) => word.length > 0).length
}

export function formatBritishDate(
  dateVal?: string | Date | null,
  style: 'long' | 'short' = 'long'
): string {
  if (!dateVal) return 'Recent'
  try {
    const d = typeof dateVal === 'string' ? new Date(dateVal) : dateVal
    if (Number.isNaN(d.getTime())) return 'Recent'
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: style === 'long' ? 'long' : 'short',
      year: 'numeric',
    })
  } catch {
    return 'Recent'
  }
}

export interface BlogFaqItem {
  id: string
  question: string
  answerHtml: string
}

export interface ExtractedFaqSection {
  headingId: string
  headingText: string
  items: BlogFaqItem[]
}

const FAQ_HEADING_PATTERN = /^(frequently asked questions|faqs?|common questions)\b/i

function formatMarkdownInlineToHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      (_, label: string, rawUrl: string) => {
        const url = rawUrl.trim()
        const isSafe =
          url.startsWith('/') ||
          url.startsWith('#') ||
          url.startsWith('https://') ||
          url.startsWith('http://') ||
          url.startsWith('mailto:') ||
          url.startsWith('tel:')
        if (!isSafe) return label
        const externalAttrs = url.startsWith('http')
          ? ' target="_blank" rel="noopener noreferrer"'
          : ''
        return `<a href="${url.replace(/"/g, '&quot;')}"${externalAttrs}>${label}</a>`
      }
    )
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_]+)__/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/_([^_]+)_/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
}

function markdownAnswerToHtml(markdown: string): string {
  const lines = markdown.trim().split(/\r?\n/)
  const htmlParts: string[] = []
  let paragraphLines: string[] = []
  let listType: 'ul' | 'ol' | null = null
  let listItems: string[] = []

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      htmlParts.push(`<p>${formatMarkdownInlineToHtml(paragraphLines.join(' '))}</p>`)
      paragraphLines = []
    }
  }

  const flushList = () => {
    if (listType && listItems.length > 0) {
      const tag = listType
      htmlParts.push(`<${tag}>${listItems.map((li) => `<li>${formatMarkdownInlineToHtml(li)}</li>`).join('')}</${tag}>`)
      listType = null
      listItems = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushParagraph()
      flushList()
      continue
    }

    const ulMatch = line.match(/^[-*]\s+(.+)$/)
    if (ulMatch) {
      flushParagraph()
      if (listType && listType !== 'ul') flushList()
      listType = 'ul'
      listItems.push(ulMatch[1])
      continue
    }

    const olMatch = line.match(/^\d+\.\s+(.+)$/)
    if (olMatch) {
      flushParagraph()
      if (listType && listType !== 'ol') flushList()
      listType = 'ol'
      listItems.push(olMatch[1])
      continue
    }

    flushList()
    paragraphLines.push(line)
  }

  flushParagraph()
  flushList()
  return htmlParts.join('\n')
}

export function extractFaqFromHtml(html: string): {
  mainHtml: string
  faqSection: ExtractedFaqSection | null
} {
  const h2Regex = /<h2([^>]*)>([\s\S]*?)<\/h2>/gi
  let h2Match: RegExpExecArray | null
  let faqHeadingStart = -1
  let faqHeadingEnd = -1
  let faqHeadingText = ''
  let faqHeadingAttrs = ''

  while ((h2Match = h2Regex.exec(html)) !== null) {
    const text = stripHtmlTags(h2Match[2] || '')
    if (FAQ_HEADING_PATTERN.test(text)) {
      faqHeadingStart = h2Match.index
      faqHeadingEnd = h2Match.index + h2Match[0].length
      faqHeadingText = text
      faqHeadingAttrs = h2Match[1] || ''
      break
    }
  }

  if (faqHeadingStart === -1) {
    return { mainHtml: html, faqSection: null }
  }

  // Find next <h2> after the FAQ heading
  const rest = html.slice(faqHeadingEnd)
  const nextH2Match = rest.match(/<h2\b/i)
  const faqSectionEnd = nextH2Match?.index !== undefined
    ? faqHeadingEnd + nextH2Match.index
    : html.length

  const faqBody = html.slice(faqHeadingEnd, faqSectionEnd)
  const existingH2Id = faqHeadingAttrs.match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1]
  const headingId = existingH2Id || slugifyHeading(faqHeadingText)

  // Try <h3> questions first; fall back to <h4> if no <h3> exists
  const parseQuestions = (tag: 'h3' | 'h4'): BlogFaqItem[] => {
    const qRegex = new RegExp(`<${tag}([^>]*)>([\\s\\S]*?)<\\/${tag}>`, 'gi')
    const matches: Array<{
      start: number
      end: number
      attrs: string
      question: string
    }> = []

    let m: RegExpExecArray | null
    while ((m = qRegex.exec(faqBody)) !== null) {
      const question = stripHtmlTags(m[2] || '')
      if (!question) continue
      matches.push({
        start: m.index,
        end: m.index + m[0].length,
        attrs: m[1] || '',
        question,
      })
    }

    const nextId = createIdGenerator()
    const items: BlogFaqItem[] = []
    for (let i = 0; i < matches.length; i += 1) {
      const current = matches[i]
      const answerEnd = i + 1 < matches.length ? matches[i + 1].start : faqBody.length
      const answerHtml = faqBody.slice(current.end, answerEnd).trim()
      if (!answerHtml) continue
      const existingId = current.attrs.match(/\bid\s*=\s*["']([^"']+)["']/i)?.[1]
      const id = existingId ? nextId(current.question, existingId) : nextId(current.question)
      items.push({ id, question: current.question, answerHtml })
    }
    return items
  }

  let items = parseQuestions('h3')
  if (items.length === 0) {
    items = parseQuestions('h4')
  }

  if (items.length === 0) {
    return { mainHtml: html, faqSection: null }
  }

  const mainHtml = `${html.slice(0, faqHeadingStart)}${html.slice(faqSectionEnd)}`.trim()
  return {
    mainHtml,
    faqSection: {
      headingId,
      headingText: faqHeadingText,
      items,
    },
  }
}

export function extractFaqFromMarkdown(markdown: string): {
  mainMarkdown: string
  faqSection: ExtractedFaqSection | null
} {
  const lines = markdown.split(/\r?\n/)
  const nextHeadingId = createIdGenerator()
  let inCodeFence = false
  let faqLineStart = -1
  let faqHeadingText = ''
  let faqHeadingId = ''
  let faqLineEnd = lines.length

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim()
    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence
      continue
    }
    if (inCodeFence) continue

    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+?)\s*$/)
    if (!headingMatch) continue

    const hashCount = headingMatch[1].length
    const cleanText = stripMarkdownInline(headingMatch[2])
    const generatedId = nextHeadingId(cleanText)

    if (faqLineStart === -1 && hashCount === 2 && FAQ_HEADING_PATTERN.test(cleanText)) {
      faqLineStart = i
      faqHeadingText = cleanText
      faqHeadingId = generatedId
      continue
    }

    if (faqLineStart !== -1 && hashCount <= 2) {
      faqLineEnd = i
      break
    }
  }

  if (faqLineStart === -1) {
    return { mainMarkdown: markdown, faqSection: null }
  }

  const faqLines = lines.slice(faqLineStart + 1, faqLineEnd)
  const items: BlogFaqItem[] = []
  let currentQuestion = ''
  let currentAnswerLines: string[] = []
  const nextQuestionId = createIdGenerator()

  const flushItem = () => {
    if (!currentQuestion) return
    const answerHtml = markdownAnswerToHtml(currentAnswerLines.join('\n'))
    if (answerHtml) {
      items.push({
        id: nextQuestionId(currentQuestion),
        question: currentQuestion,
        answerHtml,
      })
    }
    currentQuestion = ''
    currentAnswerLines = []
  }

  for (const line of faqLines) {
    const qMatch = line.trim().match(/^###\s+(.+?)\s*$/)
    if (qMatch) {
      flushItem()
      currentQuestion = stripMarkdownInline(qMatch[1])
      continue
    }
    if (currentQuestion) {
      currentAnswerLines.push(line)
    }
  }
  flushItem()

  if (items.length === 0) {
    return { mainMarkdown: markdown, faqSection: null }
  }

  const mainLines = [...lines.slice(0, faqLineStart), ...lines.slice(faqLineEnd)]
  return {
    mainMarkdown: mainLines.join('\n').trim(),
    faqSection: {
      headingId: faqHeadingId || slugifyHeading(faqHeadingText),
      headingText: faqHeadingText,
      items,
    },
  }
}

export function buildBlogMetaTitle(title: string, seoTitle?: string): string {
  const explicitSeoTitle = seoTitle?.trim()
  if (explicitSeoTitle) return explicitSeoTitle

  const cleanTitle = title.trim()
  const suffix = ' | Saharanpur Charitable Hospital'
  const withSuffix = `${cleanTitle}${suffix}`

  if (withSuffix.length <= 70) return withSuffix
  if (cleanTitle.length <= 70) return cleanTitle

  const truncated = cleanTitle.slice(0, 67)
  const lastSpace = truncated.lastIndexOf(' ')
  const cutPoint = lastSpace > 30 ? lastSpace : 67
  return `${truncated.slice(0, cutPoint).trimEnd()}...`
}
