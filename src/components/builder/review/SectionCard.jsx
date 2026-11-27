import { useSelector } from 'react-redux'
import { Plus } from 'lucide-react'
import Button from '../../ui/Button.jsx'
import Mark from '../../ui/Mark.jsx'

/** True when this section's content came out of the uploaded PDF. */
function useExtracted(id, hasContent) {
  const meta = useSelector((s) => s.resume.meta)
  if (meta.source !== 'pdf' || !hasContent) return false
  if (id === 'basics' || id === 'links') return true
  return meta.sections.includes(id)
}

export function SectionCard({ id, title, description, count, onAdd, addLabel = 'Add', hasContent = count > 0, children }) {
  const extracted = useExtracted(id, hasContent)
  return (
    <section id={`sec-${id}`} aria-labelledby={`sec-${id}-title`} className="scroll-mt-20 rounded-2xl border border-ink/8 bg-card">
      <div className="flex items-center justify-between gap-4 border-b border-ink/8 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <h2 id={`sec-${id}-title`} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium text-ink">
            {title}
            {typeof count === 'number' && <span className="text-sm font-normal text-ink-3 tabular-nums">{count}</span>}
            {extracted && <Mark>from your PDF</Mark>}
          </h2>
          {description && <p className="mt-0.5 text-sm text-ink-3">{description}</p>}
        </div>
        {onAdd && (
          <Button variant="secondary" size="sm" onClick={onAdd}>
            <Plus className="size-4" /> {addLabel}
          </Button>
        )}
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  )
}

export function EmptyState({ icon: Icon, text, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-ink/16 bg-raised/30 px-6 py-8 text-center">
      <Icon className="size-[18px] text-ink-3" />
      <p className="mt-2 text-sm text-ink-2">{text}</p>
      {onAction && (
        <Button variant="ghost" size="xs" onClick={onAction} className="mt-3 text-ink">
          <Plus className="size-4" /> {actionLabel}
        </Button>
      )}
    </div>
  )
}
