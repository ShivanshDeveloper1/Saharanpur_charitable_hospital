'use client'

import { useState } from 'react'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  jobTitle: '',
  coverNote: '',
}

const MAX_RESUME_SIZE = 5 * 1024 * 1024

export function JobApplicationForm() {
  const [formData, setFormData] = useState(initialForm)
  const [resume, setResume] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!resume) {
      setError('Please upload your resume before submitting.')
      return
    }

    if (resume.size > MAX_RESUME_SIZE) {
      setError('Please upload a resume smaller than 5 MB.')
      return
    }

    const payload = new FormData()
    payload.append('fullName', formData.fullName)
    payload.append('phone', formData.phone)
    payload.append('email', formData.email)
    payload.append('jobTitle', formData.jobTitle)
    payload.append('coverNote', formData.coverNote)
    payload.append('resume', resume)

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/job-posting', {
        method: 'POST',
        body: payload,
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result?.message || 'Unable to submit your application right now.')
      }

      setFormData(initialForm)
      setResume(null)
      setSuccess('Your details have been submitted successfully.')
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Something went wrong while submitting your details.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full rounded-[18px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="mb-5 text-[1.1rem] font-semibold text-slate-900">Talent pool</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <label className="label" htmlFor="fullName">
              Full name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              className="field"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full name"
              required
            />
          </div>

          <div className="sm:col-span-1">
            <label className="label" htmlFor="phone">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              className="field"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
              required
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="email">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            className="field"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@example.com"
            required
          />
        </div>

        <div>
          <label className="label" htmlFor="jobTitle">
            Role you are interested in <span className="text-red-500">*</span>
          </label>
          <input
            id="jobTitle"
            name="jobTitle"
            className="field"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="e.g. Staff Nurse, Accountant, Ward Attendant"
            required
          />
        </div>

        <div>
          <label className="label" htmlFor="coverNote">
            Cover note
          </label>
          <textarea
            id="coverNote"
            name="coverNote"
            className="field min-h-[110px] resize-none px-4 py-3"
            value={formData.coverNote}
            onChange={handleChange}
            placeholder="A short note about your experience and availability (optional)"
          />
        </div>

        <div>
          <label className="label" htmlFor="resume">
            Resume <span className="text-red-500">*</span>
          </label>
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-center">
            <input
              id="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(event) => setResume(event.target.files?.[0] ?? null)}
            />
            <label
              htmlFor="resume"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-100"
            >
              {resume ? resume.name : 'Upload PDF or Word'}
            </label>
            <p className="mt-2 text-xs text-slate-500">PDF, DOC, or DOCX under 5 MB</p>
          </div>
        </div>

        {error ? (
          <p className="text-sm font-medium text-red-600" role="alert">
            {error}
          </p>
        ) : null}

        {success ? (
          <p className="text-sm font-medium text-emerald-600" role="status">
            {success}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-lg bg-[#f59e6a] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#f28f4d] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? 'Submitting...' : 'Share my details'}
        </button>
      </form>
    </div>
  )
}
