'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, Clock3, Eye, ImagePlus, LoaderCircle, Pencil, RefreshCw, Trash2 } from 'lucide-react'
import AutoBlogBriefForm from '@/components/(admin)/admin/AutoBlogBriefForm'

interface Draft {
  id: string
  title: string
  slug: string
  excerpt: string
  image: string
  imageAlt: string
  createdAt?: string
}

interface DashboardData {
  drafts: Draft[]
}

export default function AutoBlogPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [busyAction, setBusyAction] = useState('')
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const loadDashboard = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/auto-blog', { cache: 'no-store' })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not load auto-blog drafts.')
      setData(result)
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Could not load auto-blog drafts.',
      })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    const loadInitialDashboard = async () => {
      try {
        const response = await fetch('/api/admin/auto-blog', { cache: 'no-store' })
        const result = await response.json()
        if (!response.ok) throw new Error(result.error || 'Could not load auto-blog drafts.')
        if (active) setData(result)
      } catch (error) {
        if (active) {
          setMessage({
            type: 'error',
            text: error instanceof Error ? error.message : 'Could not load auto-blog drafts.',
          })
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadInitialDashboard()
    return () => {
      active = false
    }
  }, [])

  async function generateNow(brief: string) {
    setBusyAction('generate')
    setMessage(null)
    try {
      const response = await fetch('/api/admin/auto-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brief }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Could not generate a draft.')
      setMessage({
        type: result.errors?.length ? 'error' : 'success',
        text: result.errors?.length
          ? `Draft created: ${result.title}. Image missing: ${result.errors.join(' ')}`
          : `Draft created: ${result.title}.`,
      })
      await loadDashboard()
    } catch (error) {
      setMessage({ type: 'error', text: error instanceof Error ? error.message : 'Could not generate a draft.' })
    } finally {
      setBusyAction('')
    }
  }

  async function runDraftAction(draft: Draft, action: 'approve' | 'regenerate-image' | 'reject') {
    if (action === 'reject' && !window.confirm(`Reject and delete “${draft.title}”?`)) return

    const actionKey = `${draft.id}:${action}`
    setBusyAction(actionKey)
    setMessage(null)
    try {
      const response = action === 'reject'
        ? await fetch(`/api/admin/auto-blog/${draft.id}`, { method: 'DELETE' })
        : await fetch(`/api/admin/auto-blog/${draft.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action }),
          })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || `Could not ${action} this draft.`)

      setMessage({
        type: 'success',
        text: action === 'approve'
          ? `Published “${draft.title}”.`
          : action === 'reject'
            ? `Deleted “${draft.title}”.`
            : `Regenerated the cover image for “${draft.title}”.`,
      })
      await loadDashboard()
    } catch (error) {
      setMessage({ type: 'error', text: error instanceof Error ? error.message : `Could not ${action} this draft.` })
    } finally {
      setBusyAction('')
    }
  }

  const formatDate = (value?: string) => value
    ? new Date(value).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })
    : 'Time unavailable'

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8 lg:px-10">
      <header className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <nav className="mb-2 text-xs text-slate-500">
            <Link href="/admin" className="hover:text-blue-700">Admin</Link>
            <span className="px-2">/</span>
            <span>Auto Blog</span>
          </nav>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Auto Blog</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Create a patient education article from your instructions. New blogs stay private until you approve them.
          </p>
        </div>
      </header>

      {message && (
        <div
          role="status"
          className={`flex items-start gap-3 border-l-4 px-4 py-3 text-sm ${
            message.type === 'success'
              ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
              : 'border-amber-600 bg-amber-50 text-amber-950'
          }`}
        >
          {message.type === 'success' ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      <AutoBlogBriefForm
        generating={busyAction === 'generate'}
        onGenerate={generateNow}
      />

      <section aria-labelledby="drafts-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="drafts-heading" className="text-lg font-semibold text-slate-950">Auto Blog drafts</h2>
            <p className="mt-1 text-sm text-slate-600">Review, edit, or publish drafts when they’re ready.</p>
          </div>
          <span className="text-sm text-slate-500">{data?.drafts.length ?? 0} awaiting review</span>
        </div>

        {loading && !data ? (
          <div className="flex items-center gap-2 py-12 text-sm text-slate-600">
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Loading drafts
          </div>
        ) : data?.drafts.length ? (
          <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {data.drafts.map((draft) => {
              const isBusy = busyAction.startsWith(`${draft.id}:`)
              return (
                <article key={draft.id} className="grid gap-4 py-5 md:grid-cols-[190px_1fr]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    {draft.image ? (
                      <img src={draft.image} alt={draft.imageAlt || draft.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 text-sm font-medium text-amber-800">
                        <ImagePlus className="h-6 w-6" />
                        Image missing
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="h-3.5 w-3.5" />
                          {formatDate(draft.createdAt)}
                        </span>
                        <span>{draft.slug}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold leading-6 text-slate-950">{draft.title}</h3>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{draft.excerpt}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/admin/blogs/${draft.id}/preview`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        <Eye className="h-3.5 w-3.5" /> Preview
                      </Link>
                      <Link
                        href={`/admin/blogs/${draft.id}/edit`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </Link>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void runDraftAction(draft, 'approve')}
                        className="inline-flex min-h-9 items-center rounded-md bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:opacity-50"
                      >
                        {busyAction === `${draft.id}:approve` ? 'Publishing…' : 'Approve and publish'}
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void runDraftAction(draft, 'regenerate-image')}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-blue-300 px-3 text-xs font-semibold text-blue-800 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:opacity-50"
                      >
                        {busyAction === `${draft.id}:regenerate-image` ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
                        Regenerate image
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void runDraftAction(draft, 'reject')}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 text-xs font-semibold text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-4 border-y border-slate-200 py-10 text-center">
            <p className="text-sm font-medium text-slate-800">No Auto Blog drafts are waiting.</p>
            <p className="mt-1 text-sm text-slate-500">Your generated articles will appear here for review.</p>
          </div>
        )}
      </section>
    </div>
  )
}
