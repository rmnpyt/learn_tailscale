'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { phases, type PhaseMeta } from '@/lib/content'

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string[]>([])
  const pathname = usePathname()
  const allPhases = phases()

  const currentPhase = allPhases.find((p) => pathname.startsWith(`/${p.id}`))
  const currentSlug = pathname.split('/').pop()

  const isExpanded = (id: string) => expanded.includes(id)

  const toggle = (id: string) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const phaseCompleted = (phase: PhaseMeta): number => {
    if (typeof window === 'undefined') return 0
    let count = 0
    for (const ch of phase.chapters) {
      if (localStorage.getItem(`quiz_${phase.id}_${ch.slug}_score`)) count++
    }
    return count
  }

  const totalChapters = (phase: PhaseMeta) => phase.chapters.length

  const initExpanded = () => {
    if (currentPhase && !isExpanded(currentPhase.id)) {
      setExpanded([currentPhase.id])
    }
  }

  if (typeof window !== 'undefined') initExpanded()

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 bg-surface-100 border border-surface-200 rounded-lg"
        aria-label="Toggle sidebar"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-full w-72 bg-surface-50 border-r border-surface-200 overflow-y-auto transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b border-surface-200">
          <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <div className="w-7 h-7 bg-tailscale-500 rounded-lg flex items-center justify-center text-xs font-bold text-white">
              T
            </div>
            <span className="font-semibold text-white">Learn Tailscale</span>
          </Link>
        </div>

        <nav className="p-3 space-y-1">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
              pathname === '/' ? 'bg-tailscale-600/20 text-tailscale-300' : 'text-gray-400 hover:text-gray-200 hover:bg-surface-100'
            }`}
          >
            Home
          </Link>

          <div className="pt-2 border-t border-surface-200 mt-2">
            <div className="px-3 py-1 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Phases
            </div>
            {allPhases.map((phase) => {
              const active = pathname.startsWith(`/${phase.id}`)
              const exp = isExpanded(phase.id)
              const done = phaseCompleted(phase)
              const total = totalChapters(phase)
              return (
                <div key={phase.id}>
                  <button
                    onClick={() => toggle(phase.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      active ? 'bg-surface-100 text-white' : 'text-gray-400 hover:text-gray-200'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: phase.color }}
                    />
                    <span className="flex-1 text-left truncate">{phase.title}</span>
                    <span className="text-xs text-gray-500">{done}/{total}</span>
                    <svg
                      className={`w-3 h-3 transition-transform ${exp ? 'rotate-90' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  {exp && (
                    <div className="ml-4 pl-2 border-l border-surface-200 space-y-0.5 mt-0.5">
                      {phase.chapters.map((ch) => {
                        const isActive = pathname === `/${phase.id}/${ch.slug}`
                        return (
                          <Link
                            key={ch.slug}
                            href={`/${phase.id}/${ch.slug}`}
                            onClick={() => setOpen(false)}
                            className={`block px-3 py-1.5 rounded text-sm transition-colors ${
                              isActive
                                ? 'bg-tailscale-600/20 text-tailscale-300'
                                : 'text-gray-500 hover:text-gray-300'
                            }`}
                          >
                            {ch.title}
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </nav>
      </aside>
    </>
  )
}
