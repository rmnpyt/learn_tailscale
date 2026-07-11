'use client'

import { useState, useEffect } from 'react'

export interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation: string
}

interface QuizProps {
  phaseId: string
  chapterSlug: string
  questions: QuizQuestion[]
}

export default function Quiz({ phaseId, chapterSlug, questions }: QuizProps) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [results, setResults] = useState<boolean[]>([])
  const storageKey = `quiz_${phaseId}_${chapterSlug}_score`

  useEffect(() => {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      const data = JSON.parse(saved)
      setCompleted(true)
      setScore(data.score)
      setResults(data.results)
    }
  }, [storageKey])

  const handleSubmit = () => {
    if (selected === null) return
    const correct = selected === questions[current].correct
    const newResults = [...results, correct]
    const newScore = correct ? score + 1 : score
    setSubmitted(true)
    setScore(newScore)
    setResults(newResults)
  }

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1)
      setSelected(null)
      setSubmitted(false)
    } else {
      setCompleted(true)
      localStorage.setItem(
        storageKey,
        JSON.stringify({ score: newScore(), results: newResults(), total: questions.length })
      )
    }
  }

  const newScore = () => {
    let s = score
    if (selected === questions[current].correct) s++
    return s
  }

  const newResults = () => {
    const r = [...results]
    r.push(selected === questions[current].correct)
    return r
  }

  const reset = () => {
    setCurrent(0)
    setSelected(null)
    setSubmitted(false)
    setScore(0)
    setCompleted(false)
    setResults([])
    localStorage.removeItem(storageKey)
  }

  if (completed) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="bg-surface-50 border border-surface-200 rounded-xl p-6 my-6">
        <h3 className="text-lg font-semibold text-white mb-2">Quiz Complete!</h3>
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold"
            style={{
              backgroundColor: pct >= 70 ? 'rgba(16,185,129,0.2)' : pct >= 40 ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)',
              color: pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444',
            }}
          >
            {pct}%
          </div>
          <div>
            <p className="text-gray-300">
              {score} / {questions.length} correct
            </p>
            <p className="text-sm text-gray-500">
              {pct >= 70 ? 'Great job! Ready to move on.' : pct >= 40 ? 'Review the material and try again.' : 'You may want to re-read this chapter.'}
            </p>
          </div>
        </div>
        <button onClick={reset} className="text-sm text-tailscale-300 hover:text-tailscale-200 underline">
          Retake quiz
        </button>
      </div>
    )
  }

  const q = questions[current]

  return (
    <div className="bg-surface-50 border border-surface-200 rounded-xl p-6 my-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Knowledge Check</h3>
        <span className="text-xs text-gray-500">
          {current + 1} / {questions.length}
        </span>
      </div>

      <p className="text-gray-200 mb-4">{q.question}</p>

      <div className="space-y-2 mb-4">
        {q.options.map((opt, i) => {
          const isSelected = selected === i
          const isCorrect = i === q.correct
          let bg = isSelected ? 'bg-surface-100 border-tailscale-500' : 'border-surface-200 hover:border-surface-50'
          if (submitted) {
            if (isCorrect) bg = 'bg-green-950/30 border-green-600'
            else if (isSelected && !isCorrect) bg = 'bg-red-950/30 border-red-600'
            else bg = 'border-surface-200 opacity-60'
          }
          return (
            <button
              key={i}
              onClick={() => !submitted && setSelected(i)}
              disabled={submitted}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors text-sm ${bg}`}
            >
              <span className="text-gray-400 mr-2">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          )
        })}
      </div>

      {submitted && (
        <div className={`p-3 rounded-lg text-sm mb-4 ${
          selected === q.correct ? 'bg-green-950/30 text-green-300 border border-green-800' : 'bg-red-950/30 text-red-300 border border-red-800'
        }`}>
          {q.explanation}
        </div>
      )}

      <div className="flex gap-2">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            className="px-4 py-2 bg-tailscale-600 hover:bg-tailscale-500 disabled:bg-surface-100 disabled:text-gray-500 text-white rounded-lg text-sm transition-colors"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-4 py-2 bg-tailscale-600 hover:bg-tailscale-500 text-white rounded-lg text-sm transition-colors"
          >
            {current < questions.length - 1 ? 'Next Question' : 'See Results'}
          </button>
        )}
      </div>
    </div>
  )
}
