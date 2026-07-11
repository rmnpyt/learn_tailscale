import Link from 'next/link'
import {
  getAllContentSlugs,
  getPhaseBySlug,
  getChapter,
  getAdjacentChapters,
  phases as allPhasesMeta,
} from '@/lib/content'
import MDXContent from '@/components/MDXContent'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  const slugs = getAllContentSlugs()
  return slugs.map((s) => ({ phaseId: s.phaseId, slug: s.slug }))
}

export default function LessonPage({ params }: { params: { phaseId: string; slug: string } }) {
  const phase = getPhaseBySlug(params.phaseId)
  if (!phase) notFound()

  const chapter = getChapter(params.phaseId, params.slug)
  if (!chapter) notFound()

  const { prev, next } = getAdjacentChapters(params.phaseId, params.slug)

  const phases = allPhasesMeta()
  const currentPhaseIdx = phases.findIndex((p) => p.id === params.phaseId)
  const currentChIdx = phase.chapters.findIndex((c) => c.slug === params.slug)

  const prevPhaseId =
    prev && currentChIdx > 0
      ? params.phaseId
      : prev && currentPhaseIdx > 0
        ? phases[currentPhaseIdx - 1].id
        : null

  const nextPhaseId =
    next && currentChIdx < phase.chapters.length - 1
      ? params.phaseId
      : next && currentPhaseIdx < phases.length - 1
        ? phases[currentPhaseIdx + 1].id
        : null

  const prevLink = prev && prevPhaseId ? `/${prevPhaseId}/${prev.slug}` : null
  const nextLink = next && nextPhaseId ? `/${nextPhaseId}/${next.slug}` : null

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link href={`/${params.phaseId}`} className="hover:text-tailscale-300 transition-colors">
          {phase.title}
        </Link>
        <span>/</span>
        <span className="text-gray-400">{chapter.title}</span>
      </div>

      <article className="lesson-content">
        <MDXContent phaseId={params.phaseId} slug={params.slug} />
      </article>

      <div className="flex items-center justify-between mt-12 pt-6 border-t border-surface-200">
        {prevLink ? (
          <Link
            href={prevLink}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors max-w-[45%]"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="truncate">{prev?.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextLink ? (
          <Link
            href={nextLink}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors max-w-[45%]"
          >
            <span className="truncate">{next?.title}</span>
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  )
}
