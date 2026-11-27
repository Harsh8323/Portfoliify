import { cn } from '../../lib/cn.js'

export function Container({ className, children }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-6 lg:px-8', className)}>{children}</div>
}

export default function SectionHeader({ title, body, className, children }) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <h2 className="font-display text-[32px] leading-[1.1] text-balance text-ink sm:text-[40px] sm:tracking-[-0.02em]">{title}</h2>
      {body && <p className="mt-4 max-w-xl text-lg leading-7 text-pretty text-ink-2">{body}</p>}
      {children}
    </div>
  )
}
