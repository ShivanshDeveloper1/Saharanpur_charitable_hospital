import type { Metadata } from 'next'
import mongoose from 'mongoose'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import BlogContentRenderer from '@/components/(Blog)/BlogContentRenderer'
import { connectDB } from '@/lib/db'
import { getSafeImageUrl } from '@/lib/image-utils'
import BlogPost from '@/models/Blog'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog Preview | Admin',
  robots: { index: false, follow: false },
}

interface PreviewPageProps {
  params: Promise<{ id: string }>
}

export default async function BlogPreviewPage({ params }: PreviewPageProps) {
  const { id } = await params
  if (!mongoose.isValidObjectId(id)) notFound()
  await connectDB()
  const post = await BlogPost.findById(id).lean()

  if (!post) notFound()

  return (
    <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-500">Private admin preview</p>
          <p className="mt-1 text-xl font-semibold text-slate-950">{post.isPublished ? 'Published article preview' : 'Draft preview'}</p>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/admin/blogs/${String(post._id)}/edit`}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Edit article
          </Link>
          <Link
            href="/admin/auto-blog"
            className="rounded-md bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Auto Blog
          </Link>
        </div>
      </div>

      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold text-blue-800">{post.category || 'Health education'}</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950">{post.title}</h1>
        {(post.excerpt || post.description) && (
          <p className="mt-4 border-l-2 border-blue-700 pl-4 text-base leading-7 text-slate-600">
            {post.excerpt || post.description}
          </p>
        )}
        {post.image && (
          <div className="my-7 aspect-[16/9] overflow-hidden bg-slate-100">
            <img src={getSafeImageUrl(post.image)} alt={post.imageAlt || post.title} className="h-full w-full object-cover" />
          </div>
        )}
        <div className="prose prose-slate max-w-none">
          <BlogContentRenderer content={post.content} contentHtml={post.contentHtml} />
        </div>
      </article>
    </main>
  )
}
