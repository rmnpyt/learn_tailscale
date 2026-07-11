import Link from 'next/link'
import { phases } from '@/lib/content'
import ProgressTracker from '@/components/ProgressTracker'

export default function Home() {
  const allPhases = phases()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <div className="w-14 h-14 bg-tailscale-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
          T
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Learn Tailscale</h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          From networking fundamentals to production-grade Tailscale deployments.
          An interactive, self-paced guide with quizzes and visual diagrams.
        </p>
      </div>

      <div className="grid md:hidden gap-4 mb-8">
        <ProgressTracker />
      </div>

      <div className="space-y-6">
        {allPhases.map((phase) => (
          <Link
            key={phase.id}
            href={`/${phase.id}`}
            className="block bg-surface-50 border border-surface-200 hover:border-surface-50 rounded-xl p-5 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: phase.color }}
              />
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-white group-hover:text-tailscale-200 transition-colors">
                  {phase.title}
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">{phase.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{phase.chapters.length} chapters</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface-50 border border-surface-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-tailscale-300">{allPhases.length}</div>
          <div className="text-sm text-gray-500 mt-1">Learning Phases</div>
        </div>
        <div className="bg-surface-50 border border-surface-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-tailscale-300">
            {allPhases.reduce((acc, p) => acc + p.chapters.length, 0)}
          </div>
          <div className="text-sm text-gray-500 mt-1">Chapters</div>
        </div>
        <div className="bg-surface-50 border border-surface-200 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-tailscale-300">7+</div>
          <div className="text-sm text-gray-500 mt-1">Interactive Diagrams</div>
        </div>
      </div>

      <div className="mt-8 text-center text-sm text-gray-500">
        <Link href="/cheat-sheet" className="text-tailscale-300 hover:text-tailscale-200 underline">
          Quick Command Reference
        </Link>
        <span className="mx-2">·</span>
        <a href="https://tailscale.com/kb/" target="_blank" rel="noopener noreferrer" className="text-tailscale-300 hover:text-tailscale-200 underline">
          Official Docs
        </a>
      </div>
    </div>
  )
}
