import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { templates } from '../../templates/registry.js'
import { setTemplate } from '../../store/builderSlice.js'
import ScaledFrame from '../preview/ScaledFrame.jsx'
import BrowserChrome from '../preview/BrowserChrome.jsx'
import Button from '../ui/Button.jsx'
import SectionHeader, { Container } from './SectionHeader.jsx'
import { cn } from '../../lib/cn.js'
import { previewUrl } from '../../lib/preview.js'

export default function TemplatesShowcase() {
  const [active, setActive] = useState(templates[0].id)
  const [seen, setSeen] = useState([templates[0].id])
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const current = templates.find((t) => t.id === active)

  const select = (id) => {
    setActive(id)
    setSeen((s) => (s.includes(id) ? s : [...s, id]))
  }

  return (
    <section id="templates" className="scroll-mt-16 border-t border-ink/8 bg-card py-24 lg:py-32">
      <Container>
        <SectionHeader
          title="Four templates, each with its own voice"
          body="Every template is responsive and built with Tailwind CSS. Scroll inside the preview, it is the real site filled with sample details."
        />

        <div role="tablist" aria-label="Templates" className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {templates.map((t) => {
            const on = active === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => select(t.id)}
                className={cn(
                  'rounded-xl border px-4 py-3 text-left transition-colors',
                  on ? 'border-ink/16 bg-raised' : 'border-ink/8 hover:bg-raised/60',
                )}
              >
                <span className="flex items-center gap-2 text-[15px] font-medium text-ink">
                  <span className="size-2 rounded-full" style={{ background: t.defaultAccent }} />
                  {t.name}
                </span>
                <span className="mt-1 block text-sm text-ink-3">{t.tagline}</span>
              </button>
            )
          })}
        </div>

        <BrowserChrome url={`${current.id}.portfoliify.site`} className="mt-6">
          <div className="relative aspect-[4/3] w-full bg-raised sm:aspect-[16/10]">
            {seen.map((id) => (
              <div key={id} className={cn('absolute inset-0 transition-opacity duration-300', active === id ? 'opacity-100' : 'pointer-events-none opacity-0')}>
                <ScaledFrame src={previewUrl({ t: id, sample: '1' })} width={1280} interactive title={`${id} template preview`} className="size-full" />
              </div>
            ))}
          </div>
        </BrowserChrome>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-medium text-ink">
              {current.name}
              <span className="ml-3 text-sm font-normal text-ink-3">{current.tags.join(' · ')}</span>
            </h3>
            <p className="mt-1 max-w-xl text-[15px] leading-6 text-ink-2">{current.description}</p>
          </div>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              dispatch(setTemplate(current.id))
              navigate('/build')
            }}
          >
            Start with {current.name}
          </Button>
        </div>
      </Container>
    </section>
  )
}
