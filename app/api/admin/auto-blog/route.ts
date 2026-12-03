import { NextResponse } from 'next/server'
import { AutoBlogLockBusyError } from '@/models/AutoBlogGenerationLock'
import { generateAndSaveDraft, getAutoBlogDashboardData } from '@/lib/autoBlog/service'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 300

export async function GET() {
  try {
    const data = await getAutoBlogDashboardData()
    return NextResponse.json(data)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load auto-generated drafts.'
    console.error('[AutoBlog Admin] Dashboard load failed:', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > 16 * 1024) {
    return NextResponse.json({ error: 'The blog brief is too large.' }, { status: 413 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const brief = body && typeof body === 'object' && 'brief' in body && typeof body.brief === 'string'
    ? body.brief.trim()
    : ''
  if (!brief || brief.length > 5000) {
    return NextResponse.json({ error: 'Enter a blog brief between 1 and 5,000 characters.' }, { status: 400 })
  }

  try {
    const result = await generateAndSaveDraft(brief)
    return NextResponse.json({ success: true, ...result })
  } catch (error) {
    if (error instanceof AutoBlogLockBusyError) {
      return NextResponse.json({ error: error.message }, { status: 409 })
    }
    const message = error instanceof Error ? error.message : 'Auto-blog generation failed.'
    console.error('[AutoBlog Admin] Generate now failed:', message)
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
