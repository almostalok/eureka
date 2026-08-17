import { useState } from 'react'
import { eventData } from '../../data/eventData'

interface NecIdProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showCopy?: boolean
}

const sizes = {
  sm: 'text-xs tracking-wider px-2 py-0.5',
  md: 'text-xs tracking-widest px-2.5 py-1',
  lg: 'text-base tracking-widest px-3.5 py-1.5',
}

export function NecId({ size = 'md', className = '', showCopy = true }: NecIdProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(eventData.necId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <span
      onClick={handleCopy}
      title="Click to copy NEC Code"
      className={`inline-flex items-center gap-2 rounded border border-hairline bg-surface font-mono font-semibold text-charcoal transition-all hover:bg-tint-lavender/60 hover:border-primary/40 cursor-pointer ${sizes[size]} ${className}`}
    >
      <span className="text-primary font-bold">{eventData.necId}</span>
      {showCopy && (
        <span className="shrink-0 text-[0.7rem] font-sans font-medium text-slate uppercase tracking-wider transition-colors hover:text-primary">
          {copied ? (
            <span className="text-emerald-600 font-bold">Copied</span>
          ) : (
            <span className="flex items-center gap-1 opacity-75">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </span>
          )}
        </span>
      )}
    </span>
  )
}



