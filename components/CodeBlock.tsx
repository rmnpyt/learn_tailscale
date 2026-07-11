'use client'

import { useState } from 'react'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
}

export default function CodeBlock({ code, language, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="code-block">
      <div className="header">
        <span>{title || language || 'code'}</span>
        <button onClick={handleCopy} className="hover:text-gray-200 transition-colors">
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre>
        <code className={language ? `language-${language}` : ''}>{code}</code>
      </pre>
    </div>
  )
}

export function InlineCommand({ cmd, output }: { cmd: string; output?: string }) {
  const [showOutput, setShowOutput] = useState(false)

  return (
    <div className="my-3">
      <div
        className="bg-surface-100 border border-surface-200 rounded-lg px-4 py-2 font-mono text-sm text-tailscale-200 cursor-pointer hover:bg-surface-50 transition-colors flex items-center justify-between"
        onClick={() => setShowOutput(!showOutput)}
      >
        <span>
          <span className="text-gray-500">$ </span>
          {cmd}
        </span>
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform ${showOutput ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {showOutput && output && (
        <div className="bg-surface-50 border-x border-b border-surface-200 rounded-b-lg px-4 py-2 font-mono text-sm text-gray-400 whitespace-pre">
          {output}
        </div>
      )}
    </div>
  )
}
