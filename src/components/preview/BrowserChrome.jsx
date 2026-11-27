import { Lock } from 'lucide-react'
import { cn } from '../../lib/cn.js'

export default function BrowserChrome({ url = 'yourname.dev', className, children, right }) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-sheet', className)}>
      <div className="flex h-10 items-center gap-3 border-b border-ink/8 bg-raised/60 px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
        </div>
        <div className="mx-auto flex h-6 max-w-xs flex-1 items-center justify-center gap-1.5 rounded-md border border-ink/8 bg-card px-3 text-xs text-ink-3">
          <Lock className="size-3" />
          <span className="truncate">{url}</span>
        </div>
        <div className="flex w-12 justify-end">{right}</div>
      </div>
      {children}
    </div>
  )
}
