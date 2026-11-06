import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { jobOpenings } from '../../../data/JobData'

type JobPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return jobOpenings.map((job) => ({ slug: job.slug }))
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { slug } = await params
  const job = jobOpenings.find((item) => item.slug === slug)

  if (!job) {
    return {
      title: 'Job Opportunity Not Found',
    }
  }

  return {
    title: job.seoTitle,
    description: job.metaDescription,
    keywords: [...job.keywords, 'Jobs in Saharanpur', 'Hospital jobs in Saharanpur'],
    alternates: {
      canonical: `/jobs/${job.slug}`,
    },
    openGraph: {
      title: job.seoTitle,
      description: job.metaDescription,
      url: `https://www.schari.in/jobs/${job.slug}`,
      type: 'article',
      siteName: 'Saharanpur Charitable Hospital',
    },
    twitter: {
      card: 'summary_large_image',
      title: job.seoTitle,
      description: job.metaDescription,
    },
  }
}

export default async function JobDetailPage({ params }: JobPageProps) {
  const { slug } = await params
  const job = jobOpenings.find((item) => item.slug === slug)

  if (!job) {
    notFound()
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.schari.in/' },
      { '@type': 'ListItem', position: 2, name: 'Jobs', item: 'https://www.schari.in/jobs' },
      { '@type': 'ListItem', position: 3, name: job.title, item: `https://www.schari.in/jobs/${job.slug}` },
    ],
  }

  const jobPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: '2026-10-28',
    validThrough: '2026-12-31',
    employmentType: 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: 'Saharanpur Charitable Hospital',
      sameAs: 'https://www.schari.in',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Saharanpur',
        addressLocality: 'Saharanpur',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
    },
    url: `https://www.schari.in/jobs/${job.slug}`,
  }

  return (
    <main className="min-h-screen bg-[#f3f4f6] px-4 py-10 sm:px-6 lg:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
      />

      <div className="mx-auto max-w-[1100px]">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <span>/</span>
            <Link href="/jobs" className="hover:text-slate-900">
              Jobs
            </Link>
            <span>/</span>
            <span className="text-slate-900">{job.title}</span>
          </div>
        </nav>

        <article className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-700">
              {job.department}
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-600">
              {job.employmentType}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-slate-900 sm:text-4xl">
            {job.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">{job.summary}</p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-700">
            <span>Location: {job.location}</span>
            <span>•</span>
            <span>{job.postedDate}</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/jobs#application"
              className="inline-flex items-center justify-center rounded-lg bg-[#f59e6a] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#f28f4d]"
            >
              Apply now
            </Link>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              View all jobs
            </Link>
          </div>
        </article>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <section className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-900">About this opportunity</h2>
              <p className="mt-3 text-base leading-7 text-slate-600">{job.description}</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-900">Responsibilities</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-slate-600">
                {job.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-900">Qualifications</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-slate-600">
                {job.qualifications.map((qualification) => (
                  <li key={qualification}>{qualification}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-900">Eligibility and experience</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-slate-600">
                {job.eligibility.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-3 text-base leading-7 text-slate-600">{job.experience}</p>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Apply for this role</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{job.applicationInstructions}</p>
              <Link
                href="/jobs#application"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#f59e6a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#f28f4d]"
              >
                Submit application
              </Link>
            </div>

            <div className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">More jobs</h2>
              <ul className="mt-3 space-y-3 text-sm">
                {jobOpenings
                  .filter((item) => item.slug !== job.slug)
                  .map((item) => (
                    <li key={item.slug}>
                      <Link href={`/jobs/${item.slug}`} className="text-slate-700 hover:text-slate-900">
                        {item.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
