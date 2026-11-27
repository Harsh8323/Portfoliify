import { Plus, X } from 'lucide-react'
import { Textarea } from '../../ui/Field.jsx'
import Button from '../../ui/Button.jsx'

export default function BulletsEditor({ value = [], onChange, label = 'Highlights' }) {
  const update = (i, text) => onChange(value.map((b, j) => (j === i ? text : b)))
  return (
    <div>
      <p className="mb-1.5 text-[13px] leading-5 font-medium text-ink">{label}</p>
      <div className="space-y-2">
        {value.map((b, i) => (
          <div key={i} className="group flex items-start gap-2">
            <span className="mt-[18px] size-1.5 shrink-0 rounded-full bg-ink/20" />
            <Textarea
              value={b}
              rows={1}
              onChange={(e) => update(i, e.target.value)}
              className="min-h-10 flex-1"
              placeholder="An achievement, ideally with a number"
              aria-label={`Highlight ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => onChange(value.filter((_, j) => j !== i))}
              className="mt-[5px] flex size-8 shrink-0 items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-negative/8 hover:text-negative"
              aria-label={`Remove highlight ${i + 1}`}
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
      <Button variant="ghost" size="xs" onClick={() => onChange([...value, ''])} className="mt-2 -ml-1">
        <Plus className="size-4" /> Add highlight
      </Button>
    </div>
  )
}
