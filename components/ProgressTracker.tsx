'use client'

import { phases, type PhaseMeta } from '@/lib/content'

export default function ProgressTracker() {
  const allPhases = phases()

  const completedCount = (phase: PhaseMeta): number => {
    if (typeof window === 'undefined') return 0
    let count = 0
    for (const ch of phase.chapters) {
      if (localStorage.getItem(`quiz_${phase.id}_${ch.slug}_score`)) count++
    }
    return count
  }

  const totalCount = (phase: PhaseMeta) => phase.chapters.length

  const overallDone = allPhases.reduce((acc, p) => acc + completedCount(p), 0)
  const overallTotal = allPhases.reduce((acc, p) => acc + totalCount(p), 0)

  return (
    <div className="bg-surface-50 border border-surface-200 rounded-xl p-5 my-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-white">Your Progress</h3>
        <span className="text-sm text-gray-400">
          {overallDone} / {overallTotal} quizzes completed
        </span>
      </div>

      <div className="w-full h-2 bg-surface-200 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-tailscale-500 rounded-full transition-all duration-500"
          style={{ width: overallTotal > 0 ? `${(overallDone / overallTotal) * 100}%` : '0%' }}
        />
      </div>

      <div className="space-y-2">
        {allPhases.map((phase) => {
          const done = completedCount(phase)
          const total = totalCount(phase)
          return (
            <div key={phase.id} className="flex items-center gap-3 text-sm">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: phase.color }} />
              <span className="flex-1 text-gray-400 truncate">{phase.title}</span>
              <span className="text-gray-500 text-xs">
                {done}/{total}
              </span>
              <div className="w-16 h-1.5 bg-surface-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: total > 0 ? `${(done / total) * 100}%` : '0%',
                    backgroundColor: phase.color,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
