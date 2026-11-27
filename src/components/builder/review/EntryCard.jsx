import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, ChevronRight, ChevronUp, Trash2 } from 'lucide-react'
import { ease } from '../../../lib/motion.js'
import { cn } from '../../../lib/cn.js'

function IconButton({ label, onClick, disabled, danger, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-lg text-ink-3 transition-colors disabled:opacity-30 disabled:hover:bg-transparent',
        danger ? 'hover:bg-negative/8 hover:text-negative' : 'hover:bg-ink/5 hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

export default function EntryCard({ title, subtitle, meta, warning, open, onToggle, onMove, onRemove, index, total, children }) {
  return (
    <motion.div
      layout="position"
      transition={{ duration: 0.3, ease }}
      className={cn('rounded-xl border bg-card transition-colors', open ? 'border-ink/16 shadow-xs' : 'border-ink/8 hover:border-ink/16')}
    >
      <div className="flex items-center gap-2 py-2 pr-2 pl-4">
        <button type="button" onClick={onToggle} className="flex min-h-10 min-w-0 flex-1 items-center gap-3 text-left" aria-expanded={open}>
          <ChevronRight className={cn('size-4 shrink-0 text-ink-3 transition-transform duration-200', open && 'rotate-90')} />
          <div className="min-w-0 flex-1">
            <p className={cn('truncate text-sm font-medium', title ? 'text-ink' : 'text-ink-3')}>{title || 'Untitled'}</p>
            {subtitle && <p className="truncate text-[13px] text-ink-3">{subtitle}</p>}
          </div>
          {warning && (
            <span className="hidden shrink-0 items-center gap-1.5 text-xs text-ink-2 sm:inline-flex">
              <span className="size-1.5 rounded-full bg-warning" /> {warning}
            </span>
          )}
          {meta && <span className="hidden shrink-0 text-xs text-ink-3 tabular-nums md:block">{meta}</span>}
        </button>
        <div className="flex shrink-0 items-center">
          <IconButton label="Move up" onClick={() => onMove(-1)} disabled={index === 0}>
            <ChevronUp className="size-4" />
          </IconButton>
          <IconButton label="Move down" onClick={() => onMove(1)} disabled={index === total - 1}>
            <ChevronDown className="size-4" />
          </IconButton>
          <IconButton label="Delete" onClick={onRemove} danger>
            <Trash2 className="size-4" />
          </IconButton>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease }}>
            <div className="border-t border-ink/8 px-4 pt-4 pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
