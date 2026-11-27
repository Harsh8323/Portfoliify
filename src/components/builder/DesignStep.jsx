import { useLayoutEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, ExternalLink, Monitor, Pipette, RotateCcw, Smartphone, Tablet } from 'lucide-react'
import Button from '../ui/Button.jsx'
import ScaledFrame from '../preview/ScaledFrame.jsx'
import { templates, getTemplate, accentFor } from '../../templates/registry.js'
import { resetAccent, setAccent, setDevice, setTemplate } from '../../store/builderSlice.js'
import { ease } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'
import { previewUrl } from '../../lib/preview.js'

// The check on a swatch flips to ink on pale accents so it stays readable.
function checkColor(hex) {
  const n = parseInt(hex.slice(1), 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum > 0.7 ? 'var(--color-ink)' : '#fff'
}

const DEVICES = {
  desktop: { label: 'Desktop', width: 1440, icon: Monitor },
  tablet: { label: 'Tablet', width: 820, icon: Tablet },
  mobile: { label: 'Mobile', width: 390, icon: Smartphone },
}

function DevicePreview({ device }) {
  const ref = useRef(null)
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [loaded, setLoaded] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    const update = () => setBox({ w: el.clientWidth, h: el.clientHeight })
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { width } = DEVICES[device]
  const framed = device !== 'desktop'
  const pad = framed ? 32 : 0
  const scale = box.w ? Math.min(1, (box.w - pad * 2) / width) : 1
  const frameW = width * scale
  const frameH = Math.max(0, box.h - pad * 2)

  return (
    <div ref={ref} className="relative flex min-h-0 flex-1 items-start justify-center overflow-hidden">
      {box.w > 0 && (
        <div
          className={cn(
            'relative isolate overflow-hidden bg-raised',
            framed && 'shadow-float ring-8 ring-ink',
            device === 'mobile' ? 'rounded-[32px]' : device === 'tablet' ? 'rounded-[20px]' : 'rounded-none',
          )}
          style={{ width: frameW, height: frameH, marginTop: pad }}
        >
          <iframe
            src={previewUrl()}
            title="Portfolio preview"
            onLoad={() => setLoaded(true)}
            className={cn('absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-300', loaded ? 'opacity-100' : 'opacity-0')}
            style={{ width, height: frameH / scale, transform: `scale(${scale})` }}
          />
        </div>
      )}
    </div>
  )
}

export default function DesignStep() {
  const dispatch = useDispatch()
  const { templateId, accents, device } = useSelector((s) => s.builder)
  const template = getTemplate(templateId)
  const accent = accentFor(templateId, accents)
  const custom = !template.accents.includes(accent)

  return (
    <div className="mx-auto grid max-w-[1600px] gap-4 px-4 py-4 sm:px-6 lg:h-[calc(100vh-3.5rem)] lg:grid-cols-[360px_1fr]">
      <aside className="flex min-h-0 flex-col rounded-2xl border border-ink/8 bg-card">
        <div className="border-b border-ink/8 px-5 py-4">
          <h1 className="text-base font-medium text-ink">Choose a design</h1>
          <p className="mt-0.5 text-sm text-ink-3">Previews use your details</p>
        </div>
        <div className="min-h-0 flex-1 space-y-8 overflow-y-auto px-5 py-5 scrollbar-thin">
          <div role="radiogroup" aria-label="Template" className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            {templates.map((t) => {
              const selected = t.id === templateId
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => dispatch(setTemplate(t.id))}
                  className={cn(
                    'overflow-hidden rounded-xl border text-left transition-[border-color,box-shadow]',
                    selected ? 'border-accent ring-1 ring-accent' : 'border-ink/10 hover:border-ink/20',
                  )}
                >
                  <ScaledFrame src={previewUrl({ t: t.id })} width={1280} title={`${t.name} thumbnail`} className="aspect-[16/9] w-full" style={{ background: t.background }} />
                  <div className="flex items-center justify-between gap-3 border-t border-ink/8 px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{t.name}</p>
                      <p className="line-clamp-2 text-xs text-ink-3">{t.tagline}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex size-5 shrink-0 items-center justify-center rounded-full transition-colors',
                        selected ? 'bg-accent text-white' : 'border border-ink/20',
                      )}
                    >
                      {selected && <Check className="size-3" strokeWidth={2} />}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          <div>
            <div className="mb-3 flex h-6 items-center justify-between">
              <p className="text-sm font-medium text-ink">Accent color</p>
              {accents[templateId] && (
                <Button variant="ghost" size="xs" onClick={() => dispatch(resetAccent(templateId))} className="-mr-2">
                  <RotateCcw className="size-4" /> Reset
                </Button>
              )}
            </div>
            <div role="radiogroup" aria-label="Accent color" className="flex flex-wrap gap-2">
              {template.accents.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={accent === c}
                  aria-label={`Accent ${c}`}
                  title={c}
                  onClick={() => dispatch(setAccent({ templateId, color: c }))}
                  className="flex size-7 shrink-0 items-center justify-center rounded-full border border-ink/10 transition-transform hover:scale-110"
                  style={{ background: c, color: checkColor(c) }}
                >
                  {accent === c && <Check className="size-4" strokeWidth={2} />}
                </button>
              ))}
              <label
                title="Custom color"
                className={cn(
                  'relative flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-110',
                  custom ? 'border-ink/10' : 'border-dashed border-ink/30 text-ink-2',
                )}
                style={custom ? { background: accent, color: checkColor(accent) } : undefined}
              >
                {custom ? <Check className="size-4" strokeWidth={2} /> : <Pipette className="size-4" />}
                <span className="sr-only">Custom color</span>
                <input
                  type="color"
                  value={accent}
                  onChange={(e) => dispatch(setAccent({ templateId, color: e.target.value }))}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
              </label>
            </div>
            <p className="mt-3 text-xs text-ink-3 tabular-nums">{accent}</p>
          </div>
        </div>
        <div className="flex gap-2 border-t border-ink/8 px-5 py-4">
          <Button variant="secondary" size="icon" to="/build/review" aria-label="Back to review">
            <ArrowLeft className="size-4" />
          </Button>
          <Button to="/build/export" className="flex-1">
            Continue to export <ArrowRight className="size-4" />
          </Button>
        </div>
      </aside>

      <section aria-label="Live preview" className="flex min-h-[70vh] flex-col overflow-hidden rounded-2xl border border-ink/8 bg-raised lg:min-h-0">
        <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-ink/8 bg-card px-3">
          <div className="flex items-center gap-2 pl-1 text-sm">
            <span className="size-2 rounded-full" style={{ background: accent }} />
            <span className="font-medium text-ink">{template.name}</span>
            <span className="hidden text-ink-3 sm:inline">Live preview</span>
          </div>
          <div role="radiogroup" aria-label="Device" className="flex items-center rounded-lg bg-raised p-0.5">
            {Object.entries(DEVICES).map(([id, d]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={device === id}
                onClick={() => dispatch(setDevice(id))}
                aria-label={d.label}
                title={d.label}
                className={cn('relative flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[13px] transition-colors', device === id ? 'text-ink' : 'text-ink-3 hover:text-ink')}
              >
                {device === id && (
                  <motion.span layoutId="device-pill" transition={{ duration: 0.2, ease }} className="absolute inset-0 rounded-md border border-ink/8 bg-card shadow-xs" />
                )}
                <d.icon className="relative size-4" />
                <span className="relative hidden md:inline">{d.label}</span>
              </button>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={() => window.open(previewUrl(), '_blank', 'noopener')}>
            <ExternalLink className="size-4" />
            <span className="hidden sm:inline">Open</span>
          </Button>
        </div>
        <DevicePreview device={device} />
      </section>
    </div>
  )
}
