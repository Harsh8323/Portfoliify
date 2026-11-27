import { forwardRef } from 'react'
import { Link } from 'react-router'
import { LoaderCircle } from 'lucide-react'
import { cn } from '../../lib/cn.js'

const variants = {
  primary: 'bg-ink text-paper shadow-xs hover:bg-ink-hover disabled:bg-ink/40',
  accent: 'bg-accent text-white shadow-xs hover:bg-accent-hover disabled:bg-accent/50',
  secondary: 'bg-card text-ink border border-ink/12 shadow-xs hover:bg-raised hover:border-ink/16 disabled:text-ink-3',
  ghost: 'text-ink-2 hover:bg-ink/5 hover:text-ink',
  danger: 'bg-negative text-white shadow-xs hover:bg-[color-mix(in_oklab,var(--color-negative),black_14%)]',
  'on-dark': 'text-bone border border-bone/16 hover:bg-bone/8',
}

const sizes = {
  xs: 'h-7 px-2.5 text-[13px] gap-1.5 rounded-md',
  sm: 'h-8 px-3 text-sm gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-lg',
  lg: 'h-12 px-5 text-[15px] gap-2 rounded-[10px]',
  icon: 'size-10 rounded-lg justify-center',
  'icon-sm': 'size-8 rounded-lg justify-center',
}

const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className, to, href, loading, children, disabled, type = 'button', ...props },
  ref,
) {
  const classes = cn(
    'inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap select-none',
    'transition-[color,background-color,border-color,transform] active:scale-[0.98] disabled:pointer-events-none',
    variants[variant],
    sizes[size],
    className,
  )
  const content = (
    <>
      {loading && <LoaderCircle className="size-4 animate-spin" />}
      {children}
    </>
  )
  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }
  return (
    <button ref={ref} type={type} className={classes} disabled={disabled || loading} {...props}>
      {content}
    </button>
  )
})

export default Button
