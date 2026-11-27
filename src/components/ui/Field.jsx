import { forwardRef, useId } from 'react'
import { cn } from '../../lib/cn.js'

const base =
  'w-full rounded-lg border border-ink/12 bg-card px-3 text-sm text-ink shadow-xs transition-[border-color,box-shadow] placeholder:text-ink-3 hover:border-ink/20 focus:border-ink/40 focus:ring-3 focus:ring-ink/8 focus:outline-none disabled:bg-raised disabled:text-ink-3'

export const Input = forwardRef(function Input({ className, ...props }, ref) {
  return <input ref={ref} className={cn(base, 'h-10', className)} {...props} />
})

export const Textarea = forwardRef(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn(base, 'field-sizing-content resize-none py-2 leading-6', className)} {...props} />
})

export function Label({ htmlFor, children, hint }) {
  return (
    <label htmlFor={htmlFor} className="flex items-center justify-between gap-2 text-[13px] leading-5 font-medium text-ink">
      {children}
      {hint && <span className="font-normal text-ink-3 tabular-nums">{hint}</span>}
    </label>
  )
}

export function Field({ label, hint, className, children, render }) {
  const id = useId()
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <Label htmlFor={id} hint={hint}>
          {label}
        </Label>
      )}
      {render ? render(id) : children}
    </div>
  )
}

/** Labeled text input bound to a value/onChange pair. */
export function TextField({ label, hint, value, onChange, className, multiline, ...props }) {
  return (
    <Field
      label={label}
      hint={hint}
      className={className}
      render={(id) =>
        multiline ? (
          <Textarea id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} className="min-h-24" {...props} />
        ) : (
          <Input id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...props} />
        )
      }
    />
  )
}
