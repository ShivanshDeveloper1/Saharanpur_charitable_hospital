import Link from 'next/link'
import { JobApplicationForm } from '../../components/(Jobs)/JobApplicationForm'
import { OpenPositions } from '../../components/(Jobs)/OpenPositions'
import { jobOpenings } from '../../data/JobData'

export const metadata = {
  title: 'Jobs in Saharanpur | Hospital Careers at Saharanpur Charitable Hospital',
  description:
    'Explore current hospital jobs in Saharanpur, including nursing, pharmacy, laboratory and housekeeping vacancies at Saharanpur Charitable Hospital.',
  keywords: [
    'Jobs in Saharanpur',
    'Latest jobs in Saharanpur',
    'Hospital jobs in Saharanpur',
    'Nursing jobs in Saharanpur',
    'Pharmacist jobs in Saharanpur',
    'Lab Technician jobs in Saharanpur',
    'Receptionist jobs in Saharanpur',
    'Healthcare jobs in Saharanpur',
    'Private hospital jobs in Saharanpur',
  ],
  alternates: {
    canonical: '/jobs',
  },
  openGraph: {
    title: 'Jobs in Saharanpur | Saharanpur Charitable Hospital',
    description:
      'Discover current healthcare vacancies and career opportunities in Saharanpur, including nursing, pharmacy, laboratory and support roles.',
    url: 'https://www.schari.in/jobs',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jobs in Saharanpur | Saharanpur Charitable Hospital',
    description:
      'Explore current hospital jobs in Saharanpur and apply for healthcare opportunities at Saharanpur Charitable Hospital.',
  },
}

export default function JobsPage() {
  return (
    <main className="min-h-screen bg-[#f3f4f6] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1100px]">
        <section className="mb-8">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.12em] text-slate-500">
            Career opportunities
          </p>
          <h1 className="mb-5 text-3xl font-semibold tracking-[-0.03em] text-slate-900 sm:text-4xl">
            Jobs in Saharanpur at Saharanpur Charitable Hospital
          </h1>
          <p className="mb-5 max-w-3xl text-base leading-7 text-slate-600">
            Explore current healthcare, hospital and medical vacancies in Saharanpur. We are committed
            to building a caring and professional team for clinical, support and administration roles.
          </p>
          <OpenPositions jobs={jobOpenings} />
        </section>

        <section className="mb-8 rounded-[18px] border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-900">
            Available roles
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {jobOpenings.map((job) => (
              <Link
                key={job.slug}
                href={`/jobs/${job.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-slate-300 hover:bg-white"
              >
                <div className="text-sm font-semibold text-slate-900">{job.title}</div>
                <div className="mt-1 text-sm text-slate-600">{job.department}</div>
              </Link>
            ))}
          </div>
        </section>

        <section id="application" className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-900">
              Not seeing the right role?
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
              Send your details and resume anytime. We are always happy to review applications for future
              opportunities and suitable vacancies that may open up at Saharanpur Charitable Hospital.
            </p>
          </div>

          <JobApplicationForm />
        </section>
      </div>
    </main>
  )
}