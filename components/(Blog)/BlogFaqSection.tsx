import { ChevronDown } from 'lucide-react'
import { ExtractedFaqSection } from '@/lib/blog-utils'

interface BlogFaqSectionProps {
  section: ExtractedFaqSection
}

export default function BlogFaqSection({ section }: BlogFaqSectionProps) {
  if (!section || section.items.length === 0) return null

  return (
    <section
      aria-labelledby={section.headingId}
      className="mt-12 max-w-[68ch] rounded-2xl border border-medical-line/20 bg-medical-blue/15 p-5 sm:p-7"
    >
      <div>
        <span className="type-label text-accent-red">Quick Answers</span>
        <h2
          id={section.headingId}
          className="type-h2 mt-1 text-primary-dark scroll-mt-24"
        >
          {section.headingText}
        </h2>
        <p className="type-small mt-1.5 text-text-muted">
          Clear answers to common patient questions about this topic.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {section.items.map((item, idx) => (
          <details
            key={item.id}
            open={idx === 0}
            className="group rounded-xl border border-medical-line/15 bg-surface shadow-xs transition-colors open:border-primary-dark/30"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
              <span className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent-red/10 text-xs font-bold text-accent-red"
                >
                  Q
                </span>
                <h3
                  id={item.id}
                  className="font-[family-name:var(--font-heading)] text-[1.03rem] font-semibold leading-snug text-primary-dark scroll-mt-24"
                >
                  {item.question}
                </h3>
              </span>
              <ChevronDown
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-medical-line transition-transform duration-200 group-open:rotate-180 group-open:text-accent-red"
              />
            </summary>

            <div
              className="border-t border-medical-line/10 px-5 pb-5 pt-3.5 text-[1rem] leading-[1.75] text-foreground/90
                [&_p]:my-2.5 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0
                [&_a]:text-accent-red [&_a]:font-medium [&_a]:underline [&_a]:decoration-accent-red/40 [&_a]:underline-offset-4 hover:[&_a]:text-primary-dark
                [&_strong]:font-semibold [&_strong]:text-primary-dark
                [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:marker:text-accent-red
                [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_ol]:marker:text-accent-red"
              dangerouslySetInnerHTML={{ __html: item.answerHtml }}
            />
          </details>
        ))}
      </div>
    </section>
  )
}
