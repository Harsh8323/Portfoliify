import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { ease } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

export default function Modal({ open, onClose, title, description, children, footer, className }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-ink/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease }}
            className={cn(
              'relative flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-[0_24px_48px_-12px_rgb(31_27_22/0.2)]',
              className,
            )}
          >
            <div className={cn('flex items-start justify-between gap-4 px-6 pt-5', !children && 'pb-5')}>
              <div>
                <h2 className="text-base font-medium text-ink">{title}</h2>
                {description && <p className="mt-1 text-sm text-ink-2">{description}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-mt-1 -mr-2 flex size-8 shrink-0 items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <X className="size-4" />
              </button>
            </div>
            {children && <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">{children}</div>}
            {footer && <div className="flex justify-end gap-2 border-t border-ink/8 bg-raised/50 px-6 py-3">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
