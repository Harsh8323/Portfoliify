import { useState } from 'react'
import { ArrowUpRight, Check, Copy, MapPin, Phone } from 'lucide-react'
import { motion } from 'motion/react'
import { Avatar, EASE, SocialIcon, allSkills, dateRange, ensureUrl, firstName, has, prettyUrl, yearsOfExperience } from '../shared.jsx'

const display = "font-['Bricolage_Grotesque',ui-sans-serif,system-ui,sans-serif]"
const icon = { className: 'size-4 shrink-0', strokeWidth: 1.5, 'aria-hidden': true }

function Tile({ className = '', children, delay = 0, surface = 'bg-white ring-1 ring-black/[0.06]', ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.4, delay, ease: EASE }}
      className={`rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] ${surface} ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

function Label({ children }) {
  return <p className="text-sm text-zinc-500">{children}</p>
}

export default function Bento({ data, theme }) {
  const { basics, links = [], experience = [], education = [], projects = [], skills = [], certifications = [] } = data
  const accent = theme?.accent || '#f0603c'
  const [copied, setCopied] = useState(false)
  const skillList = allSkills(skills)
  const years = yearsOfExperience(experience)
  const figure =
    years > 0
      ? { value: `${years}+`, label: 'years of experience' }
      : has(projects)
        ? { value: projects.length, label: projects.length === 1 ? 'project shipped' : 'projects shipped' }
        : skillList.length > 0
          ? { value: skillList.length, label: 'skills' }
          : null

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(basics.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${basics.email}`
    }
  }

  return (
    <div
      style={{
        '--accent': accent,
        '--default-transition-timing-function': 'cubic-bezier(0.22, 1, 0.36, 1)',
        fontFamily: "'DM Sans', ui-sans-serif, system-ui, sans-serif",
      }}
      className="min-h-screen bg-[#f3f3ef] text-zinc-900 antialiased selection:bg-(--accent)/25"
    >
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-6">
        <header className="mb-4 flex items-center justify-between rounded-2xl bg-white py-2 pr-2 pl-5 ring-1 ring-black/[0.06]">
          <p className={`${display} text-lg font-semibold`}>
            {firstName(basics.name) || 'Portfolio'}
            <span className="text-(--accent)">.</span>
          </p>
          <div className="flex items-center gap-4">
            {basics.email && (
              <a
                href={`mailto:${basics.email}`}
                className="inline-flex h-9 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                Say hello
              </a>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {/* Intro */}
          <Tile className={`flex flex-col md:col-span-4 md:row-span-2 md:min-h-[420px] ${basics.avatar || basics.location ? 'justify-between' : 'justify-end'}`}>
            {(basics.avatar || basics.location) && (
              <div className="flex items-start justify-between gap-4">
                {basics.avatar && <Avatar src={basics.avatar} name={basics.name} className="size-20 shrink-0 rounded-2xl" />}
                {basics.location && (
                  <p className="flex items-center gap-2 text-sm text-zinc-500">
                    <MapPin {...icon} /> {basics.location}
                  </p>
                )}
              </div>
            )}
            <div className={basics.avatar || basics.location ? 'mt-10' : ''}>
              <h1 className={`${display} text-5xl leading-[0.95] font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl`}>
                {basics.name || 'Your Name'}
              </h1>
              {basics.headline && <p className={`${display} mt-4 text-xl font-medium text-zinc-600 sm:text-2xl`}>{basics.headline}</p>}
              {basics.summary && <p className="mt-5 max-w-xl leading-relaxed text-pretty text-zinc-600">{basics.summary}</p>}
            </div>
          </Tile>

          {/* Accent tile */}
          {figure && (
            <Tile delay={0.05} surface="bg-(--accent)" className="flex flex-col justify-end text-white md:col-span-2 md:min-h-[200px]">
              <p className={`${display} text-6xl leading-none font-medium tracking-tight tabular-nums`}>{figure.value}</p>
              <p className="mt-2 text-base font-medium text-white/90">{figure.label}</p>
            </Tile>
          )}

          {/* Contact */}
          <Tile delay={0.1} className={`flex flex-col justify-between md:col-span-2 ${figure ? '' : 'md:row-span-2'}`}>
            <Label>Contact</Label>
            <div className="mt-6 space-y-3">
              {basics.email && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex h-11 w-full items-center justify-between gap-3 rounded-lg bg-zinc-100 px-4 text-left text-sm font-medium transition-colors hover:bg-zinc-200"
                >
                  <span className="truncate">{basics.email}</span>
                  {copied ? (
                    <Check {...icon} className="size-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Copy {...icon} className="size-4 shrink-0 text-zinc-500 transition-colors group-hover:text-zinc-800" />
                  )}
                </button>
              )}
              {basics.phone && (
                <a
                  href={`tel:${basics.phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-center gap-2 px-4 text-sm text-zinc-600 tabular-nums transition-colors hover:text-zinc-900"
                >
                  <Phone {...icon} className="size-4 shrink-0 text-zinc-500" /> {basics.phone}
                </a>
              )}
            </div>
          </Tile>

          {/* Links */}
          {has(links) && (
            <Tile delay={0.05} className="md:col-span-6">
              <div className={`grid gap-3 ${links.length >= 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : links.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                {links.map((l) => (
                  <a
                    key={l.id}
                    href={ensureUrl(l.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 rounded-2xl bg-zinc-50 p-2 pr-4 ring-1 ring-black/[0.06] transition-colors hover:bg-zinc-100"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-white transition-colors group-hover:bg-(--accent)">
                      <SocialIcon label={l.label} url={l.url} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{l.label || 'Link'}</span>
                      <span className="block truncate text-xs text-zinc-500">{prettyUrl(l.url)}</span>
                    </span>
                    <ArrowUpRight {...icon} className="ml-auto size-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-900" />
                  </a>
                ))}
              </div>
            </Tile>
          )}

          {/* Experience */}
          {has(experience) && (
            <Tile className={has(skills) ? 'md:col-span-4' : 'md:col-span-6'}>
              <Label>Experience</Label>
              <div className="mt-4 divide-y divide-black/[0.06]">
                {experience.map((job) => (
                  <div key={job.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h3 className="font-medium">{job.role}</h3>
                      <span className="text-sm text-zinc-500 tabular-nums">{dateRange(job.start, job.end)}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-zinc-500">{[job.company, job.location].filter(Boolean).join(' · ')}</p>
                    {has(job.bullets) && (
                      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600">
                        {job.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2">
                            <span aria-hidden="true" className="mt-[9px] size-1 shrink-0 rounded-full bg-zinc-400" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Tile>
          )}

          {/* Skills */}
          {has(skills) && (
            <Tile delay={0.05} className={`flex flex-col ${has(experience) ? 'md:col-span-2' : 'md:col-span-6'}`}>
              <Label>Toolkit</Label>
              <p className={`${display} mt-3 text-3xl font-medium tabular-nums`}>
                {skillList.length} <span className="text-xl text-zinc-400">skills</span>
              </p>
              <div className="mt-6 space-y-5">
                {skills.map((g) => (
                  <div key={g.id}>
                    {g.category && <p className="text-xs text-zinc-500">{g.category}</p>}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {g.items.map((s) => (
                        <span key={s} className="rounded-md bg-zinc-100 px-2 py-1 text-sm text-zinc-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Tile>
          )}

          {/* Projects */}
          {projects.map((p, i) => {
            const Tag = p.url ? 'a' : 'div'
            const span = projects.length % 2 === 1 && i === projects.length - 1 ? 'md:col-span-6' : 'md:col-span-3'
            return (
              <Tile key={p.id} delay={(i % 2) * 0.05} className={`group overflow-hidden p-0! ${span}`}>
                <Tag {...(p.url ? { href: ensureUrl(p.url), target: '_blank', rel: 'noreferrer' } : {})} className="flex h-full flex-col">
                  <div className="relative h-36 overflow-hidden bg-(--accent)/10">
                    <div className={`${display} absolute -bottom-4 left-6 text-8xl leading-none font-medium text-(--accent)/40 tabular-nums`}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    {p.url && (
                      <span className="absolute top-2 right-2 flex size-10 items-center justify-center rounded-lg bg-white text-zinc-700 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-colors group-hover:bg-zinc-900 group-hover:text-white">
                        <ArrowUpRight {...icon} />
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className={`${display} text-2xl font-medium`}>{p.name}</h3>
                    {p.description && <p className="mt-2 flex-1 leading-relaxed text-zinc-600">{p.description}</p>}
                    {has(p.tech) && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {p.tech.map((t) => (
                          <span key={t} className="rounded-md border border-black/[0.08] px-2 py-1 text-xs text-zinc-600">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Tag>
              </Tile>
            )
          })}

          {/* Education */}
          {has(education) && (
            <Tile className={has(certifications) ? 'md:col-span-3' : 'md:col-span-6'}>
              <Label>Education</Label>
              <div className="mt-4 space-y-5">
                {education.map((e) => (
                  <div key={e.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <h3 className="font-medium">{e.school}</h3>
                      <span className="text-xs text-zinc-500 tabular-nums">{dateRange(e.start, e.end)}</span>
                    </div>
                    {e.degree && <p className="text-sm text-zinc-600">{e.degree}</p>}
                    {e.details && <p className="mt-1 text-xs text-zinc-500">{e.details}</p>}
                  </div>
                ))}
              </div>
            </Tile>
          )}

          {has(certifications) && (
            <Tile delay={0.05} className={has(education) ? 'md:col-span-3' : 'md:col-span-6'}>
              <Label>Awards and certificates</Label>
              <div className="mt-4 space-y-4">
                {certifications.map((c) => (
                  <div key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-zinc-500 tabular-nums">{[c.issuer, c.date].filter(Boolean).join(' · ')}</p>
                  </div>
                ))}
              </div>
            </Tile>
          )}

          {/* CTA */}
          <Tile surface="bg-zinc-900" className="text-white md:col-span-6">
            <div className="flex flex-col items-start justify-between gap-8 py-4 sm:flex-row sm:items-end">
              <h2 className={`${display} max-w-xl text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl`}>Let’s work together</h2>
              {basics.email && (
                <a
                  href={`mailto:${basics.email}`}
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
                >
                  Start a conversation <ArrowUpRight {...icon} />
                </a>
              )}
            </div>
          </Tile>
        </div>

        <footer className="px-2 py-8 text-sm text-zinc-500">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {basics.name}
          </p>
        </footer>
      </div>
    </div>
  )
}
