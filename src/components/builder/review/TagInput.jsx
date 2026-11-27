import { useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '../../../lib/cn.js'

export default function TagInput({ value = [], onChange, placeholder = 'Type and press Enter', className, id }) {
  const [draft, setDraft] = useState('')

  const add = (raw) => {
    const next = raw
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .filter((s) => !value.some((v) => v.toLowerCase() === s.toLowerCase()))
    if (next.length) onChange([...value, ...new Set(next)])
    setDraft('')
  }

  return (
    <div
      className={cn(
        'flex min-h-10 flex-wrap items-center gap-1.5 rounded-lg border border-ink/12 bg-card p-[5px] shadow-xs transition-[border-color,box-shadow] focus-within:border-ink/40 focus-within:ring-3 focus-within:ring-ink/8 hover:border-ink/20',
        className,
      )}
    >
      {value.map((tag) => (
        <span key={tag} className="inline-flex h-7 items-center gap-0.5 rounded-[3px] bg-raised pr-1 pl-2 text-[13px] text-ink">
          {tag}
          <button
            type="button"
            onClick={() => onChange(value.filter((t) => t !== tag))}
            className="flex size-5 shrink-0 items-center justify-center text-ink-3 transition-colors hover:text-ink"
            aria-label={`Remove ${tag}`}
          >
            <X className="size-3.5" />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault()
            add(draft)
          } else if (e.key === 'Backspace' && !draft && value.length) {
            onChange(value.slice(0, -1))
          }
        }}
        onBlur={() => draft.trim() && add(draft)}
        onPaste={(e) => {
          const text = e.clipboardData.getData('text')
          if (/[,\n]/.test(text)) {
            e.preventDefault()
            add(text)
          }
        }}
        placeholder={value.length ? '' : placeholder}
        className="h-7 min-w-28 flex-1 bg-transparent px-2 text-sm text-ink placeholder:text-ink-3 focus:outline-none"
      />
    </div>
  )
}
