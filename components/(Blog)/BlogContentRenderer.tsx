import React from 'react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { IBlogBlock } from '@/models/Blog'
import BlogFaqSection from '@/components/(Blog)/BlogFaqSection'
import {
  TiptapNode,
  createIdGenerator,
  extractFaqFromHtml,
  extractFaqFromMarkdown,
  injectHeadingIdsAndWrapTables,
  isMarkdownContent,
  normalizeMarkdownString,
} from '@/lib/blog-utils'

interface BlogContentRendererProps {
  content: unknown
  contentHtml?: string
}

const HEADING_H2_CLASS =
  'font-[family-name:var(--font-heading)] mt-11 mb-4 pb-2.5 border-b-2 border-medical-blue text-primary-dark font-bold tracking-[-0.02em] leading-[1.25] text-[clamp(1.375rem,1.15rem+0.9vw,1.75rem)] scroll-mt-24 text-balance'

const HEADING_H3_CLASS =
  'font-[family-name:var(--font-heading)] mt-8 mb-3 text-medical-line font-semibold tracking-[-0.015em] leading-[1.35] text-[clamp(1.125rem,1.02rem+0.45vw,1.35rem)] scroll-mt-24 text-balance'

const HEADING_H4_CLASS =
  'font-[family-name:var(--font-heading)] mt-6 mb-2 text-foreground font-semibold text-[1.0625rem] leading-[1.4]'

const PARAGRAPH_CLASS =
  'my-4 first:mt-0 text-[1.0625rem] leading-[1.8] text-foreground/90'

const LINK_CLASS =
  'text-accent-red font-medium underline decoration-accent-red/40 underline-offset-4 transition-colors hover:text-primary-dark hover:decoration-primary-dark'

const UL_CLASS =
  'my-5 list-disc list-outside pl-6 space-y-2.5 text-[1.0625rem] leading-[1.75] text-foreground/90 marker:text-accent-red marker:font-semibold'

const OL_CLASS =
  'my-5 list-decimal list-outside pl-6 space-y-2.5 text-[1.0625rem] leading-[1.75] text-foreground/90 marker:text-accent-red marker:font-semibold'

const BLOCKQUOTE_CLASS =
  'my-7 rounded-r-xl border-l-4 border-primary-dark bg-medical-blue/25 px-5 py-4 italic text-[1.0625rem] leading-[1.75] text-foreground/90'

function extractReactText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node)
  }
  if (Array.isArray(node)) {
    return node.map(extractReactText).join('')
  }
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode }
    return extractReactText(props.children)
  }
  return ''
}

function renderTiptapInline(nodes?: TiptapNode[]): React.ReactNode {
  if (!Array.isArray(nodes)) return null

  return nodes.map((c, i) => {
    if (!c) return null
    if (c.type === 'hardBreak') return <br key={i} />

    let content: React.ReactNode = c.text ?? ''
    if (Array.isArray(c.marks)) {
      for (const mark of c.marks) {
        if (mark.type === 'bold') {
          content = (
            <strong className="font-semibold text-primary-dark">
              {content}
            </strong>
          )
        } else if (mark.type === 'italic') {
          content = <em className="italic">{content}</em>
        } else if (mark.type === 'underline') {
          content = <u className="underline underline-offset-4">{content}</u>
        } else if (mark.type === 'link') {
          const href = mark.attrs?.href || '#'
          const isInternal = href.startsWith('/') || href.startsWith('#')
          content = isInternal ? (
            <Link href={href} className={LINK_CLASS}>
              {content}
            </Link>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              {content}
            </a>
          )
        }
      }
    }

    return <React.Fragment key={i}>{content}</React.Fragment>
  })
}

function renderTiptapListItemContent(item?: TiptapNode): React.ReactNode {
  if (!Array.isArray(item?.content)) return null
  return item.content.map((child, idx) => {
    if (child?.type === 'paragraph') {
      return (
        <span key={idx} className={idx > 0 ? 'mt-1.5 block' : undefined}>
          {renderTiptapInline(child.content)}
        </span>
      )
    }
    if (child?.type === 'bulletList') {
      return (
        <ul key={idx} className="mt-2 list-disc list-outside pl-5 space-y-1.5 marker:text-accent-red">
          {child.content?.map((subItem, sIdx) => (
            <li key={sIdx} className="leading-[1.75]">
              {renderTiptapListItemContent(subItem)}
            </li>
          ))}
        </ul>
      )
    }
    if (child?.type === 'orderedList') {
      return (
        <ol key={idx} className="mt-2 list-decimal list-outside pl-5 space-y-1.5 marker:text-accent-red">
          {child.content?.map((subItem, sIdx) => (
            <li key={sIdx} className="leading-[1.75]">
              {renderTiptapListItemContent(subItem)}
            </li>
          ))}
        </ol>
      )
    }
    return null
  })
}

function renderTiptapNode(
  node: TiptapNode | undefined,
  index: number,
  nextId: (text: string) => string
): React.ReactNode {
  if (!node) return null

  switch (node.type) {
    case 'heading': {
      const level = node.attrs?.level || 2
      const plainText = (node.content?.map((c) => c.text || '').join('') || '')
        .replace(/\s+/g, ' ')
        .trim()
      const inlineContent = renderTiptapInline(node.content)

      if (level <= 2) {
        return (
          <h2 key={index} id={nextId(plainText)} className={HEADING_H2_CLASS}>
            {inlineContent}
          </h2>
        )
      }
      if (level === 3) {
        return (
          <h3 key={index} id={nextId(plainText)} className={HEADING_H3_CLASS}>
            {inlineContent}
          </h3>
        )
      }
      return (
        <h4 key={index} className={HEADING_H4_CLASS}>
          {inlineContent}
        </h4>
      )
    }
    case 'paragraph': {
      return (
        <p key={index} className={PARAGRAPH_CLASS}>
          {renderTiptapInline(node.content)}
        </p>
      )
    }
    case 'bulletList': {
      return (
        <ul key={index} className={UL_CLASS}>
          {node.content?.map((item, i) => (
            <li key={i} className="leading-[1.75]">
              {renderTiptapListItemContent(item)}
            </li>
          ))}
        </ul>
      )
    }
    case 'orderedList': {
      return (
        <ol key={index} className={OL_CLASS}>
          {node.content?.map((item, i) => (
            <li key={i} className="leading-[1.75]">
              {renderTiptapListItemContent(item)}
            </li>
          ))}
        </ol>
      )
    }
    case 'blockquote': {
      return (
        <blockquote key={index} className={BLOCKQUOTE_CLASS}>
          {node.content?.map((child, cIdx) =>
            child?.type === 'paragraph' ? (
              <p key={cIdx} className={cIdx > 0 ? 'mt-3' : undefined}>
                {renderTiptapInline(child.content)}
              </p>
            ) : null
          )}
        </blockquote>
      )
    }
    case 'horizontalRule': {
      return <hr key={index} className="my-9 border-medical-line/20" />
    }
    case 'table': {
      return (
        <div
          key={index}
          className="my-7 overflow-x-auto rounded-xl border border-medical-line/20 shadow-xs"
        >
          <table className="min-w-full border-collapse text-left text-sm">
            <tbody>
              {node.content?.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-medical-line/15 last:border-b-0">
                  {row.content?.map((cell, cIdx) => {
                    const isHeader = cell?.type === 'tableHeader'
                    const CellTag = isHeader ? 'th' : 'td'
                    return (
                      <CellTag
                        key={cIdx}
                        className={
                          isHeader
                            ? 'bg-medical-blue/35 px-4 py-3 font-semibold text-primary-dark border-r border-medical-line/20 last:border-r-0'
                            : 'bg-surface px-4 py-3 text-foreground/90 leading-relaxed border-r border-medical-line/15 last:border-r-0'
                        }
                      >
                        {cell.content?.map((p, pIdx) =>
                          p?.type === 'paragraph' ? (
                            <span key={pIdx}>{renderTiptapInline(p.content)}</span>
                          ) : null
                        )}
                      </CellTag>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    case 'image': {
      return (
        <figure
          key={index}
          className="my-7 overflow-hidden rounded-xl bg-surface border border-medical-line/15 shadow-xs"
        >
          <img
            src={node.attrs?.src}
            alt={node.attrs?.alt || 'Article image'}
            className="w-full h-auto object-cover max-h-[520px]"
            loading="lazy"
          />
          {node.attrs?.alt && (
            <figcaption className="px-4 py-2.5 text-center type-small text-text-muted border-t border-medical-line/10 bg-background">
              {node.attrs.alt}
            </figcaption>
          )}
        </figure>
      )
    }
    default:
      return null
  }
}

export default function BlogContentRenderer({ content, contentHtml }: BlogContentRendererProps) {
  const nextId = createIdGenerator()

  // 1. Legacy blocks array: [{ type: 'paragraph', segments: [...] }, ...]
  if (Array.isArray(content) && content.length > 0 && (content[0].type || content[0].segments)) {
    return (
      <div className="max-w-[68ch] text-foreground font-sans text-[1.0625rem] leading-[1.8]">
        {content.map((block: IBlogBlock, index: number) => {
          if (block.type === 'paragraph' && block.segments) {
            return (
              <p key={index} className={PARAGRAPH_CLASS}>
                {block.segments.map((segment, sIndex) => {
                  if (segment.isLink && segment.slug) {
                    const href = segment.slug.startsWith('/')
                      ? segment.slug
                      : segment.slug.startsWith('http')
                      ? segment.slug
                      : `/blog/${segment.slug}`
                    const isExternal = href.startsWith('http')
                    return isExternal ? (
                      <a
                        key={sIndex}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={LINK_CLASS}
                      >
                        {segment.text}
                      </a>
                    ) : (
                      <Link key={sIndex} href={href} className={LINK_CLASS}>
                        {segment.text}
                      </Link>
                    )
                  }
                  return <span key={sIndex}>{segment.text}</span>
                })}
              </p>
            )
          }

          if (block.type === 'heading') {
            const headingText = (block.segments?.map((s) => s.text).join('') || '').trim()
            return (
              <h2 key={index} id={nextId(headingText)} className={HEADING_H2_CLASS}>
                {headingText}
              </h2>
            )
          }

          if (block.type === 'list' && block.items) {
            return (
              <ul key={index} className={UL_CLASS}>
                {block.items.map((item, iIndex) => (
                  <li key={iIndex} className="leading-[1.75]">
                    {item}
                  </li>
                ))}
              </ul>
            )
          }

          return null
        })}
      </div>
    )
  }

  // 2. Tiptap JSON document: { type: 'doc', content: [...] }
  let parsedContent = content
  if (
    typeof content === 'string' &&
    (content.startsWith('{"type":"doc"') || content.startsWith('{"type": "doc"'))
  ) {
    try {
      parsedContent = JSON.parse(content)
    } catch {
      // not valid JSON
    }
  }

  if (
    parsedContent &&
    typeof parsedContent === 'object' &&
    (parsedContent as TiptapNode).type === 'doc' &&
    Array.isArray((parsedContent as TiptapNode).content)
  ) {
    const docNodes = (parsedContent as TiptapNode).content || []
    return (
      <div className="max-w-[68ch] text-foreground font-sans text-[1.0625rem] leading-[1.8]">
        {docNodes.map((node, i) => renderTiptapNode(node, i, nextId))}
      </div>
    )
  }

  // 3. String content (HTML or Markdown)
  const rawString = typeof content === 'string' && content.trim() ? content : contentHtml || ''

  if (!rawString) {
    return (
      <div className="py-6 italic text-text-muted type-body">
        No content available for this article yet.
      </div>
    )
  }

  if (isMarkdownContent(rawString)) {
    const cleanedString = normalizeMarkdownString(rawString)
    const { mainMarkdown, faqSection } = extractFaqFromMarkdown(cleanedString)

    return (
      <>
        <div className="max-w-[68ch] text-foreground font-sans text-[1.0625rem] leading-[1.8]">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h2 id={nextId(extractReactText(children))} className={HEADING_H2_CLASS}>
                  {children}
                </h2>
              ),
              h2: ({ children }) => (
                <h2 id={nextId(extractReactText(children))} className={HEADING_H2_CLASS}>
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 id={nextId(extractReactText(children))} className={HEADING_H3_CLASS}>
                  {children}
                </h3>
              ),
              h4: ({ children }) => <h4 className={HEADING_H4_CLASS}>{children}</h4>,
              p: ({ children }) => <p className={PARAGRAPH_CLASS}>{children}</p>,
              strong: ({ children }) => (
                <strong className="font-semibold text-primary-dark">{children}</strong>
              ),
              ul: ({ children }) => <ul className={UL_CLASS}>{children}</ul>,
              ol: ({ children }) => <ol className={OL_CLASS}>{children}</ol>,
              li: ({ children }) => <li className="leading-[1.75]">{children}</li>,
              hr: () => <hr className="my-9 border-medical-line/20" />,
              blockquote: ({ children }) => (
                <blockquote className={`${BLOCKQUOTE_CLASS} [&>p]:my-0 [&>p+p]:mt-3`}>
                  {children}
                </blockquote>
              ),
              a: ({ href, children }) => {
                const safeHref = href || '#'
                const isInternal = safeHref.startsWith('/') || safeHref.startsWith('#')
                if (isInternal) {
                  return (
                    <Link href={safeHref} className={LINK_CLASS}>
                      {children}
                    </Link>
                  )
                }
                return (
                  <a
                    href={safeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}
                  >
                    {children}
                  </a>
                )
              },
              table: ({ children }) => (
                <div className="my-7 overflow-x-auto rounded-xl border border-medical-line/20 shadow-xs">
                  <table className="min-w-full border-collapse text-left text-sm">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-medical-blue/35 text-xs font-semibold uppercase tracking-wider text-primary-dark">
                  {children}
                </thead>
              ),
              tbody: ({ children }) => (
                <tbody className="divide-y divide-medical-line/15 bg-surface">
                  {children}
                </tbody>
              ),
              tr: ({ children }) => (
                <tr className="transition-colors hover:bg-medical-blue/15">
                  {children}
                </tr>
              ),
              th: ({ children }) => (
                <th className="border border-medical-line/20 px-4 py-3 font-semibold text-primary-dark">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border border-medical-line/15 px-4 py-3 leading-relaxed text-foreground/90">
                  {children}
                </td>
              ),
              img: ({ src, alt }) => {
                const imgSrc = typeof src === 'string' ? src : undefined
                if (!imgSrc) return null
                return (
                  <span className="my-7 block overflow-hidden rounded-xl border border-medical-line/15 bg-surface shadow-xs">
                    <img
                      src={imgSrc}
                      alt={alt || 'Article visual'}
                      className="h-auto max-h-[520px] w-full object-cover"
                      loading="lazy"
                    />
                  </span>
                )
              },
            }}
          >
            {mainMarkdown}
          </ReactMarkdown>
        </div>

        {faqSection && <BlogFaqSection section={faqSection} />}
      </>
    )
  }

  // 4. Standard rich HTML (explicit arbitrary child selectors since Tailwind v4 typography plugin isn't loaded)
  const htmlWithIds = injectHeadingIdsAndWrapTables(rawString)
  const { mainHtml, faqSection } = extractFaqFromHtml(htmlWithIds)

  return (
    <>
      <div
        className="max-w-[68ch] text-foreground font-sans text-[1.0625rem] leading-[1.8]
          [&_h1]:font-[family-name:var(--font-heading)] [&_h1]:mt-11 [&_h1]:mb-4 [&_h1]:pb-2.5 [&_h1]:border-b-2 [&_h1]:border-medical-blue [&_h1]:text-primary-dark [&_h1]:font-bold [&_h1]:tracking-[-0.02em] [&_h1]:leading-[1.25] [&_h1]:text-[clamp(1.375rem,1.15rem+0.9vw,1.75rem)] [&_h1]:scroll-mt-24
          [&_h2]:font-[family-name:var(--font-heading)] [&_h2]:mt-11 [&_h2]:mb-4 [&_h2]:pb-2.5 [&_h2]:border-b-2 [&_h2]:border-medical-blue [&_h2]:text-primary-dark [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_h2]:leading-[1.25] [&_h2]:text-[clamp(1.375rem,1.15rem+0.9vw,1.75rem)] [&_h2]:scroll-mt-24
          [&_h3]:font-[family-name:var(--font-heading)] [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-medical-line [&_h3]:font-semibold [&_h3]:tracking-[-0.015em] [&_h3]:leading-[1.35] [&_h3]:text-[clamp(1.125rem,1.02rem+0.45vw,1.35rem)] [&_h3]:scroll-mt-24
          [&_h4]:font-[family-name:var(--font-heading)] [&_h4]:mt-6 [&_h4]:mb-2 [&_h4]:text-foreground [&_h4]:font-semibold [&_h4]:text-[1.0625rem] [&_h4]:leading-[1.4]
          [&_p]:my-4 [&>p:first-child]:mt-0 [&_p]:text-[1.0625rem] [&_p]:leading-[1.8] [&_p]:text-foreground/90
          [&_a]:text-accent-red [&_a]:font-medium [&_a]:underline [&_a]:decoration-accent-red/40 [&_a]:underline-offset-4 [&_a]:transition-colors hover:[&_a]:text-primary-dark hover:[&_a]:decoration-primary-dark
          [&_strong]:font-semibold [&_strong]:text-primary-dark
          [&_b]:font-semibold [&_b]:text-primary-dark
          [&_ul]:my-5 [&_ul]:list-disc [&_ul]:list-outside [&_ul]:pl-6 [&_ul]:space-y-2.5 [&_ul]:text-foreground/90
          [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:list-outside [&_ol]:pl-6 [&_ol]:space-y-2.5 [&_ol]:text-foreground/90
          [&_li]:leading-[1.75] [&_li_p]:my-1 [&_li::marker]:text-accent-red [&_li::marker]:font-semibold
          [&_blockquote]:my-7 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4 [&_blockquote]:border-primary-dark [&_blockquote]:bg-medical-blue/25 [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:italic [&_blockquote]:text-foreground/90 [&_blockquote_p]:my-0 [&_blockquote_p+p]:mt-3
          [&_hr]:my-9 [&_hr]:border-medical-line/20
          [&_img]:my-7 [&_img]:w-full [&_img]:h-auto [&_img]:max-h-[520px] [&_img]:object-cover [&_img]:rounded-xl [&_img]:border [&_img]:border-medical-line/15 [&_img]:shadow-xs
          [&_table]:min-w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-sm
          [&_thead]:bg-medical-blue/35
          [&_th]:bg-medical-blue/35 [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:font-semibold [&_th]:text-primary-dark [&_th]:border [&_th]:border-medical-line/20
          [&_td]:bg-surface [&_td]:px-4 [&_td]:py-3 [&_td]:border [&_td]:border-medical-line/15 [&_td]:text-foreground/90 [&_td]:leading-relaxed
          [&_tr:hover_td]:bg-medical-blue/15"
        dangerouslySetInnerHTML={{ __html: mainHtml }}
      />

      {faqSection && <BlogFaqSection section={faqSection} />}
    </>
  )
}
