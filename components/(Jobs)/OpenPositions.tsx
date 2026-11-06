import type { JobOpening } from '../../data/JobData'

export function OpenPositions({ jobs }: { jobs: JobOpening[] }) {
  return (
    <div className="rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {jobs.map((job) => (
        <article
          key={job.id}
          className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0 first:pt-0 pt-5"
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-emerald-700">
              {job.department}
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-600">
              {job.employmentType}
            </span>
          </div>

          <h3 className="text-[1.05rem] font-semibold text-slate-900 sm:text-[1.2rem]">
            {job.title}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            {job.location}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">{job.summary}</p>

          <div className="mt-4 text-xs font-medium text-slate-500">{job.postedDate}</div>
        </article>
      ))}
    </div>
  )
}
