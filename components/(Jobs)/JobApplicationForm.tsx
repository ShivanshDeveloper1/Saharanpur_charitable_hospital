'use client'

import { useState } from 'react'

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  jobTitle: '',
  coverNote: '',
}

export function JobApplicationForm() {
  const [formData, setFormData] = useState(initialForm)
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

    const cleanFullName = formData.fullName.trim()
    const cleanPhone = formData.phone.trim()
    const cleanEmail = formData.email.trim()
    const cleanJobTitle = formData.jobTitle.trim()
    const cleanCoverNote = formData.coverNote.trim()

    if (!cleanFullName || !cleanPhone || !cleanEmail || !cleanJobTitle) {
      setError('Please fill in all required fields.')
      return
    }

    const digitsOnlyPhone = cleanPhone.replace(/\D/g, '')
    if (digitsOnlyPhone.length < 10 || digitsOnlyPhone.length > 15) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/job-posting', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: cleanFullName,
          phone: cleanPhone,
          email: cleanEmail,
          jobTitle: cleanJobTitle,
          coverNote: cleanCoverNote,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result?.message || 'Unable to submit your application right now.')
      }

      setFormData(initialForm)
      setSuccess('Your details have been submitted successfully. Our team will contact you soon.')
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
            Message / Note
          </label>
          <textarea
            id="coverNote"
            name="coverNote"
            className="field min-h-[110px] resize-none px-4 py-3"
            value={formData.coverNote}
            onChange={handleChange}
            placeholder="Tell us about your experience, qualifications, or availability"
          />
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
