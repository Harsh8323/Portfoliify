import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'
import { ArrowLeft, ArrowRight, Award, Briefcase, Copy, FolderGit2, GraduationCap, Link2, ScanText, User, Wrench } from 'lucide-react'
import Button from '../../ui/Button.jsx'
import Modal from '../../ui/Modal.jsx'
import { BasicsEditor, CertificationsEditor, EducationEditor, ExperienceEditor, LinksEditor, ProjectsEditor, SkillsEditor } from './editors.jsx'
import { cn } from '../../../lib/cn.js'

const NAV = [
  ['basics', 'Personal details', User],
  ['links', 'Links', Link2],
  ['experience', 'Experience', Briefcase],
  ['projects', 'Projects', FolderGit2],
  ['education', 'Education', GraduationCap],
  ['skills', 'Skills', Wrench],
  ['certifications', 'Certifications', Award],
]

function useCompleteness(data) {
  return useMemo(() => {
    const b = data.basics
    const checks = [
      ['name', !!b.name],
      ['headline', !!b.headline],
      ['email', !!b.email],
      ['about you', b.summary.length > 40],
      ['a link', data.links.length > 0],
      ['experience', data.experience.length > 0],
      ['a project', data.projects.length > 0],
      ['education', data.education.length > 0],
      ['skills', data.skills.some((g) => g.items.length)],
    ]
    return { done: checks.filter((c) => c[1]).length, total: checks.length, missing: checks.filter((c) => !c[1]).map((c) => c[0]) }
  }, [data])
}

export default function ReviewStep() {
  const data = useSelector((s) => s.resume.data)
  const meta = useSelector((s) => s.resume.meta)
  const [showRaw, setShowRaw] = useState(false)
  const [active, setActive] = useState('basics')
  const { done, total, missing } = useCompleteness(data)

  const counts = {
    links: data.links.length,
    experience: data.experience.length,
    projects: data.projects.length,
    education: data.education.length,
    skills: data.skills.reduce((n, g) => n + g.items.length, 0),
    certifications: data.certifications.length,
  }

  useEffect(() => {
    const els = NAV.map(([id]) => document.getElementById(`sec-${id}`)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (top) setActive(top.target.id.replace('sec-', ''))
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const jump = (id) => document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-32 sm:px-6 sm:pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-[32px] leading-[1.15] text-ink">Review your details</h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-6 text-ink-2">
            {meta.source === 'sample' ? (
              'This is sample data. Edit anything to see how the editor works.'
            ) : (
              <>
                Read from <span className="font-medium text-ink">{meta.fileName}</span>. Every field is editable, so fix anything that came out wrong.
              </>
            )}
          </p>
        </div>
        {meta.rawText && (
          <Button variant="secondary" size="sm" onClick={() => setShowRaw(true)}>
            <ScanText className="size-4" /> View extracted text
          </Button>
        )}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-20 space-y-3">
            <div className="rounded-xl border border-ink/8 bg-card p-4">
              <div className="flex items-baseline justify-between text-sm">
                <p className="font-medium text-ink">Profile</p>
                <p className="text-ink-3 tabular-nums">
                  {done} of {total} filled
                </p>
              </div>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-ink/8">
                <div className="h-full origin-left rounded-full bg-accent transition-transform duration-500" style={{ transform: `scaleX(${done / total})` }} />
              </div>
              <p className="mt-3 text-xs leading-4 text-ink-3">{missing.length ? `Still missing: ${missing.slice(0, 3).join(', ')}` : 'Every key section is filled in'}</p>
            </div>
            <nav className="rounded-xl border border-ink/8 bg-card p-1.5" aria-label="Sections">
              {NAV.map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => jump(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={cn(
                    'flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-sm transition-colors',
                    active === id ? 'bg-raised font-medium text-ink' : 'text-ink-2 hover:bg-ink/4 hover:text-ink',
                  )}
                >
                  <Icon className="size-4 shrink-0 text-ink-3" />
                  <span className="flex-1">{label}</span>
                  {id in counts && <span className="text-xs font-normal text-ink-3 tabular-nums">{counts[id] || 0}</span>}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <div className="min-w-0 space-y-4">
          <BasicsEditor />
          <LinksEditor />
          <ExperienceEditor />
          <ProjectsEditor />
          <EducationEditor />
          <SkillsEditor />
          <CertificationsEditor />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/8 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Button variant="ghost" to="/build/upload">
            <ArrowLeft className="size-4" /> Back
          </Button>
          <p className="hidden text-sm text-ink-3 md:block">Changes save automatically in this browser</p>
          <Button to="/build/design">
            Continue to design <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>

      <Modal
        open={showRaw}
        onClose={() => setShowRaw(false)}
        title="Extracted text"
        description={`Raw text read from ${meta.fileName}${meta.pages ? ` · ${meta.pages} page${meta.pages > 1 ? 's' : ''}` : ''}`}
        className="max-w-2xl"
        footer={
          <Button
            size="sm"
            variant="secondary"
            onClick={async () => {
              await navigator.clipboard.writeText(meta.rawText)
              toast.success('Copied to clipboard')
            }}
          >
            <Copy className="size-4" /> Copy text
          </Button>
        }
      >
        <p className="pb-3 text-xs text-ink-3">Copy anything Portfoliify missed into the fields on the page.</p>
        <pre className="max-h-[55vh] overflow-auto rounded-xl border border-ink/8 bg-raised/60 p-4 font-mono text-xs leading-5 whitespace-pre-wrap text-ink-2 scrollbar-thin">
          {meta.rawText}
        </pre>
      </Modal>
    </div>
  )
}
