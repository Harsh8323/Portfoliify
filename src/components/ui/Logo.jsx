import { Link } from 'react-router'
import { cn } from '../../lib/cn.js'

/** A sheet of paper with a folded corner, drawn flat in ink. */
export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 20 20" className={cn('size-5', className)} aria-hidden="true">
      <path d="M4 2h8l4 4v12H4z" fill="currentColor" />
      <path d="M12 2v4h4" fill="none" stroke="var(--color-paper)" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M7 10h6M7 13h4" stroke="var(--color-paper)" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo({ className, to = '/', compact = false }) {
  return (
    <Link to={to} aria-label="Portfoliify home" className={cn('flex items-center gap-2 text-[17px] leading-none font-medium text-ink', className)}>
      <LogoMark />
      <span className={cn(compact && 'hidden md:inline')}>Portfoliify</span>
    </Link>
  )
}
