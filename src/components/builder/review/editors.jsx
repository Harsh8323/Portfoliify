import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import { Award, Briefcase, Camera, FolderGit2, GraduationCap, Link2, Plus, Trash2, Wrench, X } from 'lucide-react'
import { addItem, moveItem, removeItem, updateBasics, updateItem } from '../../../store/resumeSlice.js'
import { Input, TextField } from '../../ui/Field.jsx'
import { SectionCard, EmptyState } from './SectionCard.jsx'
import EntryCard from './EntryCard.jsx'
import BulletsEditor from './BulletsEditor.jsx'
import TagInput from './TagInput.jsx'
import { resizeImage } from '../../../lib/image.js'
import { cn } from '../../../lib/cn.js'

function useSection(section) {
  const dispatch = useDispatch()
  const items = useSelector((s) => s.resume.data[section])
  const [openId, setOpenId] = useState(null)
  return {
    items,
    openId,
    toggle: (id) => setOpenId((cur) => (cur === id ? null : id)),
    add: (values) => {
      const action = addItem(section, values)
      dispatch(action)
      setOpenId(action.payload.item.id)
      return action.payload.item.id
    },
    update: (id, patch) => dispatch(updateItem({ section, id, patch })),
    remove: (id, label) => {
      const index = items.findIndex((i) => i.id === id)
      const item = items[index]
      dispatch(removeItem({ section, id }))
      toast(`${label || 'Item'} removed`, {
        action: { label: 'Undo', onClick: () => dispatch({ type: addItem.type, payload: { section, item, index } }) },
      })
    },
    move: (id, direction) => dispatch(moveItem({ section, id, direction })),
  }
}

const grid = 'grid gap-4 sm:grid-cols-2'

function PresentToggle({ value, onChange }) {
  const on = /^present$/i.test(value || '')
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[13px] leading-5 font-medium text-ink">End</span>
      <div className="flex gap-2">
        <Input value={on ? '' : value || ''} disabled={on} placeholder={on ? 'Present' : 'e.g. Jun 2024'} onChange={(e) => onChange(e.target.value)} aria-label="End date" />
        <button
          type="button"
          aria-pressed={on}
          onClick={() => onChange(on ? '' : 'Present')}
          className={cn(
            'h-10 shrink-0 rounded-lg border px-3 text-sm font-medium transition-colors',
            on ? 'border-ink bg-ink text-paper' : 'border-ink/12 bg-card text-ink-2 hover:border-ink/20 hover:text-ink',
          )}
        >
          Present
        </button>
      </div>
    </div>
  )
}

export function BasicsEditor() {
  const dispatch = useDispatch()
  const basics = useSelector((s) => s.resume.data.basics)
  const fileRef = useRef(null)
  const set = (key) => (value) => dispatch(updateBasics({ [key]: value }))

  const onAvatar = async (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return toast.error('Please choose an image file')
    try {
      dispatch(updateBasics({ avatar: await resizeImage(file) }))
    } catch {
      toast.error('We couldn’t read that image')
    }
  }

  return (
    <SectionCard id="basics" hasContent={!!basics.name} title="Personal details" description="How visitors see and contact you">
      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="flex shrink-0 flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            aria-label={basics.avatar ? 'Change photo' : 'Upload photo'}
            className="group relative flex size-24 items-center justify-center overflow-hidden rounded-xl border border-ink/10 bg-raised transition-colors hover:border-ink/20"
          >
            {basics.avatar ? (
              <img src={basics.avatar} alt="" className="size-full object-cover" />
            ) : (
              <Camera className="size-[18px] text-ink-3 transition-colors group-hover:text-ink-2" />
            )}
            <span className="absolute inset-x-0 bottom-0 bg-ink/70 py-1 text-xs text-paper opacity-0 transition-opacity group-hover:opacity-100">
              {basics.avatar ? 'Change' : 'Upload'}
            </span>
          </button>
          {basics.avatar ? (
            <button type="button" onClick={() => dispatch(updateBasics({ avatar: '' }))} className="text-xs text-ink-3 transition-colors hover:text-negative">
              Remove
            </button>
          ) : (
            <span className="text-xs text-ink-3">Photo, optional</span>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onAvatar(e.target.files?.[0])} />
        </div>
        <div className={cn(grid, 'flex-1')}>
          <TextField label="Full name" value={basics.name} onChange={set('name')} placeholder="Maya Chen" />
          <TextField label="Headline" value={basics.headline} onChange={set('headline')} placeholder="Senior Product Engineer" />
          <TextField label="Email" type="email" value={basics.email} onChange={set('email')} placeholder="you@example.com" />
          <TextField label="Phone" value={basics.phone} onChange={set('phone')} placeholder="+1 555 000 0000" />
          <TextField label="Location" value={basics.location} onChange={set('location')} placeholder="City, Country" />
          <TextField label="Website" value={basics.website} onChange={set('website')} placeholder="yourname.dev" />
          <TextField
            className="sm:col-span-2"
            label="About you"
            hint={`${basics.summary.length} chars`}
            multiline
            value={basics.summary}
            onChange={set('summary')}
            placeholder="A short introduction: what you do, what you care about, what you’re looking for."
          />
        </div>
      </div>
    </SectionCard>
  )
}

const LINK_PRESETS = [
  ['GitHub', 'https://github.com/'],
  ['LinkedIn', 'https://linkedin.com/in/'],
  ['X', 'https://x.com/'],
  ['Website', 'https://'],
]

export function LinksEditor() {
  const s = useSection('links')
  return (
    <SectionCard id="links" title="Links" description="Social profiles and personal sites" count={s.items.length} onAdd={() => s.add({ label: 'Website', url: '' })} addLabel="Add link">
      {s.items.length === 0 ? (
        <EmptyState icon={Link2} text="No links found in your resume" actionLabel="Add a link" onAction={() => s.add({ label: 'Website' })} />
      ) : (
        <div className="space-y-2">
          {s.items.map((l) => (
            <div key={l.id} className="flex items-center gap-2">
              <Input value={l.label} onChange={(e) => s.update(l.id, { label: e.target.value })} placeholder="Label" className="w-24! shrink-0 sm:w-40!" />
              <Input value={l.url} onChange={(e) => s.update(l.id, { url: e.target.value })} placeholder="https://" className="min-w-0 flex-1" />
              <button
                type="button"
                onClick={() => s.remove(l.id, l.label || 'Link')}
                className="flex size-10 shrink-0 items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-negative/8 hover:text-negative"
                aria-label="Remove link"
              >
                <X className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {LINK_PRESETS.filter(([label]) => !s.items.some((i) => i.label.toLowerCase() === label.toLowerCase())).map(([label, url]) => (
          <button
            key={label}
            type="button"
            onClick={() => s.add({ label, url })}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-ink/12 px-2 text-[13px] text-ink-2 transition-colors hover:bg-raised hover:text-ink"
          >
            <Plus className="size-4" /> {label}
          </button>
        ))}
      </div>
    </SectionCard>
  )
}

export function ExperienceEditor() {
  const s = useSection('experience')
  return (
    <SectionCard id="experience" title="Experience" description="Jobs, internships and freelance work" count={s.items.length} onAdd={() => s.add()} addLabel="Add role">
      {s.items.length === 0 ? (
        <EmptyState icon={Briefcase} text="No experience found yet" actionLabel="Add a role" onAction={() => s.add()} />
      ) : (
        <div className="space-y-2">
          {s.items.map((e, i) => (
            <EntryCard
              key={e.id}
              title={e.role}
              subtitle={[e.company, e.location].filter(Boolean).join(' · ')}
              meta={[e.start, e.end].filter(Boolean).join(' - ')}
              warning={!e.role ? 'Missing role' : !e.company ? 'Missing company' : null}
              open={s.openId === e.id}
              onToggle={() => s.toggle(e.id)}
              onMove={(d) => s.move(e.id, d)}
              onRemove={() => s.remove(e.id, e.role || 'Role')}
              index={i}
              total={s.items.length}
            >
              <div className={grid}>
                <TextField label="Role" value={e.role} onChange={(v) => s.update(e.id, { role: v })} placeholder="Software Engineer" />
                <TextField label="Company" value={e.company} onChange={(v) => s.update(e.id, { company: v })} placeholder="Acme Inc." />
                <TextField label="Location" value={e.location} onChange={(v) => s.update(e.id, { location: v })} placeholder="Remote" className="sm:col-span-2" />
                <TextField label="Start" value={e.start} onChange={(v) => s.update(e.id, { start: v })} placeholder="e.g. Jan 2022" />
                <PresentToggle value={e.end} onChange={(v) => s.update(e.id, { end: v })} />
              </div>
              <div className="mt-5">
                <BulletsEditor value={e.bullets} onChange={(v) => s.update(e.id, { bullets: v })} />
              </div>
            </EntryCard>
          ))}
        </div>
      )}
    </SectionCard>
  )
}

export function ProjectsEditor() {
  const s = useSection('projects')
  return (
    <SectionCard id="projects" title="Projects" description="Things you’ve built, shipped or contributed to" count={s.items.length} onAdd={() => s.add()} addLabel="Add project">
      {s.items.length === 0 ? (
        <EmptyState icon={FolderGit2} text="No projects found. Add one so visitors have something to open" actionLabel="Add a project" onAction={() => s.add()} />
      ) : (
        <div className="space-y-2">
          {s.items.map((p, i) => (
            <EntryCard
              key={p.id}
              title={p.name}
              subtitle={p.tech.join(', ') || p.description}
              meta={p.url ? 'Has link' : ''}
              warning={!p.description ? 'No description' : null}
              open={s.openId === p.id}
              onToggle={() => s.toggle(p.id)}
              onMove={(d) => s.move(p.id, d)}
              onRemove={() => s.remove(p.id, p.name || 'Project')}
              index={i}
              total={s.items.length}
            >
              <div className={grid}>
                <TextField label="Name" value={p.name} onChange={(v) => s.update(p.id, { name: v })} placeholder="Project name" />
                <TextField label="Link" value={p.url} onChange={(v) => s.update(p.id, { url: v })} placeholder="https://github.com/…" />
                <TextField
                  className="sm:col-span-2"
                  label="Description"
                  multiline
                  value={p.description}
                  onChange={(v) => s.update(p.id, { description: v })}
                  placeholder="What it does and why it matters."
                />
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-[13px] leading-5 font-medium text-ink">Tech stack</span>
                  <TagInput value={p.tech} onChange={(v) => s.update(p.id, { tech: v })} placeholder="React, Node.js…" />
                </div>
              </div>
            </EntryCard>
          ))}
        </div>
      )}
    </SectionCard>
  )
}

export function EducationEditor() {
  const s = useSection('education')
  return (
    <SectionCard id="education" title="Education" description="Degrees, schools and bootcamps" count={s.items.length} onAdd={() => s.add()} addLabel="Add school">
      {s.items.length === 0 ? (
        <EmptyState icon={GraduationCap} text="No education found" actionLabel="Add education" onAction={() => s.add()} />
      ) : (
        <div className="space-y-2">
          {s.items.map((e, i) => (
            <EntryCard
              key={e.id}
              title={e.school}
              subtitle={e.degree}
              meta={[e.start, e.end].filter(Boolean).join(' - ')}
              warning={!e.school ? 'Missing school' : null}
              open={s.openId === e.id}
              onToggle={() => s.toggle(e.id)}
              onMove={(d) => s.move(e.id, d)}
              onRemove={() => s.remove(e.id, e.school || 'Education')}
              index={i}
              total={s.items.length}
            >
              <div className={grid}>
                <TextField label="School" value={e.school} onChange={(v) => s.update(e.id, { school: v })} placeholder="University name" />
                <TextField label="Degree" value={e.degree} onChange={(v) => s.update(e.id, { degree: v })} placeholder="B.S. in Computer Science" />
                <TextField label="Start" value={e.start} onChange={(v) => s.update(e.id, { start: v })} placeholder="2018" />
                <TextField label="End" value={e.end} onChange={(v) => s.update(e.id, { end: v })} placeholder="2022" />
                <TextField label="Location" value={e.location} onChange={(v) => s.update(e.id, { location: v })} placeholder="City, Country" />
                <TextField label="Details" value={e.details} onChange={(v) => s.update(e.id, { details: v })} placeholder="GPA, honors, activities" />
              </div>
            </EntryCard>
          ))}
        </div>
      )}
    </SectionCard>
  )
}

export function SkillsEditor() {
  const s = useSection('skills')
  const total = s.items.reduce((n, g) => n + g.items.length, 0)
  return (
    <SectionCard id="skills" title="Skills" description="Group them however you like" count={total} onAdd={() => s.add({ category: '' })} addLabel="Add group">
      {s.items.length === 0 ? (
        <EmptyState icon={Wrench} text="No skills found" actionLabel="Add a skill group" onAction={() => s.add({ category: 'Skills' })} />
      ) : (
        <div className="space-y-3">
          {s.items.map((g) => (
            <div key={g.id} className="rounded-2xl border border-ink/8 bg-raised/40 p-2">
              <div className="mb-2 flex items-center gap-2">
                <input
                  value={g.category}
                  onChange={(e) => s.update(g.id, { category: e.target.value })}
                  placeholder="Group name, e.g. Languages"
                  aria-label="Group name"
                  className="h-8 min-w-0 flex-1 rounded-lg bg-transparent px-2 text-sm font-medium text-ink transition-colors placeholder:font-normal placeholder:text-ink-3 hover:bg-card focus:bg-card focus:ring-3 focus:ring-ink/8 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => s.remove(g.id, g.category || 'Skill group')}
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-negative/8 hover:text-negative"
                  aria-label="Remove group"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <TagInput value={g.items} onChange={(v) => s.update(g.id, { items: v })} placeholder="Add skills, separated by commas" />
            </div>
          ))}
        </div>
      )}
    </SectionCard>
  )
}

export function CertificationsEditor() {
  const s = useSection('certifications')
  return (
    <SectionCard
      id="certifications"
      title="Certifications & awards"
      description="Certificates, honors and achievements"
      count={s.items.length}
      onAdd={() => s.add()}
      addLabel="Add item"
    >
      {s.items.length === 0 ? (
        <EmptyState icon={Award} text="Nothing here yet. This section is optional" actionLabel="Add one" onAction={() => s.add()} />
      ) : (
        <div className="space-y-2">
          {s.items.map((c, i) => (
            <EntryCard
              key={c.id}
              title={c.name}
              subtitle={c.issuer}
              meta={c.date}
              open={s.openId === c.id}
              onToggle={() => s.toggle(c.id)}
              onMove={(d) => s.move(c.id, d)}
              onRemove={() => s.remove(c.id, c.name || 'Item')}
              index={i}
              total={s.items.length}
            >
              <div className="grid gap-4 sm:grid-cols-[2fr_1.4fr_1fr]">
                <TextField label="Name" value={c.name} onChange={(v) => s.update(c.id, { name: v })} placeholder="AWS Certified Developer" />
                <TextField label="Issuer" value={c.issuer} onChange={(v) => s.update(c.id, { issuer: v })} placeholder="Amazon Web Services" />
                <TextField label="Date" value={c.date} onChange={(v) => s.update(c.id, { date: v })} placeholder="2024" />
              </div>
            </EntryCard>
          ))}
        </div>
      )}
    </SectionCard>
  )
}
