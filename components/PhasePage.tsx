import Link from 'next/link'
import { phases, getPhaseBySlug } from '@/lib/content'
import ProgressTracker from '@/components/ProgressTracker'

export default function PhasePage({ phaseId }: { phaseId: string }) {
  const phase = getPhaseBySlug(phaseId)
  if (!phase) return <div>Phase not found</div>

  const allPhases = phases()
  const prevPhase = allPhases[phase.order - 1] || null
  const nextPhase = allPhases[phase.order + 1] || null

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center gap-3 mb-2">
        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: phase.color }} />
        <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">
          Phase {phase.order}
        </span>
      </div>
      <h1 className="text-3xl font-bold text-white mb-2">{phase.title}</h1>
      <p className="text-gray-400 mb-8">{phase.subtitle}</p>

      <div className="mb-8">
        <ProgressTracker />
      </div>

      <div className="space-y-3 mb-8">
        {phase.chapters.map((ch, i) => (
          <Link
            key={ch.slug}
            href={`/${phase.id}/${ch.slug}`}
            className="flex items-center gap-4 bg-surface-50 border border-surface-200 hover:border-surface-50 rounded-xl p-4 transition-colors group"
          >
            <span className="w-8 h-8 rounded-lg bg-surface-100 flex items-center justify-center text-sm font-medium text-gray-400 group-hover:text-tailscale-300 transition-colors">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <span className="text-white group-hover:text-tailscale-200 transition-colors font-medium">
                {ch.title}
              </span>
            </div>
            <svg className="w-4 h-4 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-surface-200">
        {prevPhase ? (
          <Link href={`/${prevPhase.id}`} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {prevPhase.title}
          </Link>
        ) : <div />}
        {nextPhase ? (
          <Link href={`/${nextPhase.id}`} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
            {nextPhase.title}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ) : <div />}
      </div>
    </div>
  )
}
