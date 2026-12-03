import { NextResponse } from 'next/server'
import { findTodaysAutoBlog, generateAndSaveDraft } from '@/lib/autoBlog/service'

export const runtime = 'nodejs'
export const maxDuration = 300
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret || req.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  try {
    const force = new URL(req.url).searchParams.get('force') === 'true'
    if (!force) {
      const existing = await findTodaysAutoBlog()
      if (existing) {
        return NextResponse.json({
          success: true,
          skipped: true,
          id: String(existing._id),
          title: existing.title,
          errors: [],
        })
      }
    }

    const result = await generateAndSaveDraft()
    return NextResponse.json({ success: true, ...result })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Auto-blog generation failed.'
    console.error('[AutoBlog Cron] Generation failed:', message)
    return NextResponse.json({ success: false, title: null, id: null, errors: [message] }, { status: 500 })
  }
}
