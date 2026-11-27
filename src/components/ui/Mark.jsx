import { cn } from '../../lib/cn.js'

/**
 * Portfoliify's signature: a proofreader's margin mark, used only where Portfoliify shows
 * something it extracted from the resume.
 */
export default function Mark({ children, className }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs leading-4 text-accent', className)}>
      <span aria-hidden="true" className="h-3 w-1 shrink-0 border-y border-l border-current" />
      {children}
    </span>
  )
}
