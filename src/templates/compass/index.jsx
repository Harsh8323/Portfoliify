import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { Avatar, EASE, Reveal, SocialIcon, dateRange, ensureUrl, figures, firstSentence, has, isCurrent, useCopy } from '../shared.jsx'

const mono = "font-['JetBrains_Mono',ui-monospace,monospace]"
const icon = { className: 'size-4 shrink-0', strokeWidth: 1.5, 'aria-hidden': true }
const card = 'rounded-2xl bg-white/[0.025] ring-1 ring-white/[0.07] ring-inset'

function SectionHead({ index, title, count }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <p className={`${mono} text-xs text-(--accent) tabular-nums`}>{String(index).padStart(2, '0')}</p>
      <h2 className="text-sm font-semibold tracking-[0.14em] text-slate-100 uppercase">{title}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-white/[0.08]" />
      {count != null && <p className={`${mono} text-xs text-slate-500 tabular-nums`}>{count}</p>}
    </div>
  )
}

export default function Compass({ data, theme }) {
  const { basics, links = [], experience = [], education = [], projects = [], skills = [], certifications = [] } = data
  const accent = theme?.accent || '#e0b062'
  const [copied, copy] = useCopy(basics.email)
  const stats = figures(data).slice(0, 3)
  const lead = basics.summary ? firstSentence(basics.summary) : ''
  const restOfSummary = basics.summary ? basics.summary.slice(lead.length).trim() : ''
  const sections = [
    basics.summary && ['about', 'About', null],
    has(experience) && ['experience', 'Experience', experience.length],
    has(projects) && ['projects', 'Projects', projects.length],
    has(skills) && ['skills', 'Skills', skills.reduce((n, g) => n + g.items.length, 0)],
    (has(education) || has(certifications)) && ['education', 'Education', education.length + certifications.length],
  ].filter(Boolean)
  const number = (id) => sections.findIndex((s) => s[0] === id) + 1
  const [active, setActive] = useState(sections[0]?.[0])
  const sectionKey = sections.map((s) => s[0]).join(',')

  useEffect(() => {
    const els = sectionKey
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!els.length) return undefined
    let frame = 0
    const update = () => {
      frame = 0
      const doc = document.documentElement
      const atBottom = window.scrollY + window.innerHeight >= doc.scrollHeight - 2
      if (atBottom) return setActive(els[els.length - 1].id)
      const line = window.innerHeight * 0.3
      let current = els[0].id
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [sectionKey])

  return (
    <div
      style={{
        '--accent': accent,
        '--default-transition-timing-function': 'cubic-bezier(0.22, 1, 0.36, 1)',
        fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
      id="top"
      className="min-h-screen bg-[#0b1120] text-slate-400 antialiased selection:bg-(--accent)/30 selection:text-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:flex lg:gap-16 lg:px-12">
        <header className={`pt-14 pb-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[40%] lg:shrink-0 lg:flex-col lg:py-14 ${sections.length > 1 ? 'lg:justify-between' : ''}`}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            {basics.avatar && <Avatar src={basics.avatar} name={basics.name} className="mb-8 size-14 rounded-2xl ring-1 ring-white/10" />}
            <h1 className="text-5xl leading-[0.95] font-semibold tracking-[-0.035em] text-balance text-slate-50 xl:text-6xl">
              {basics.name || 'Your Name'}
            </h1>
            {basics.headline && <p className="mt-4 text-xl text-slate-300">{basics.headline}</p>}
            {basics.location && (
              <p className={`${mono} mt-3 flex items-center gap-2 text-xs text-slate-500`}>
                <MapPin {...icon} className="size-3.5" /> {basics.location}
              </p>
            )}

            {sections.length > 1 && (
              <nav aria-label="In-page navigation" className="mt-12 hidden lg:block">
                <ol className="space-y-1">
                  {sections.map(([id, label, count], i) => {
                    const on = active === id
                    return (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          aria-current={on ? 'true' : undefined}
                          className={`group flex items-center gap-4 rounded-lg py-2 pr-3 transition-colors ${on ? 'text-slate-50' : 'text-slate-500 hover:text-slate-200'}`}
                        >
                          <span className={`${mono} w-6 text-xs tabular-nums ${on ? 'text-(--accent)' : ''}`}>{String(i + 1).padStart(2, '0')}</span>
                          <span
                            aria-hidden="true"
                            className={`rounded-full transition-[width,background-color] duration-300 ${on ? 'h-0.5 w-14 bg-(--accent)' : 'h-px w-6 bg-slate-700 group-hover:w-10 group-hover:bg-slate-400'}`}
                          />
                          <span className="text-sm font-medium">{label}</span>
                          {count != null && <span className={`${mono} ml-auto text-xs text-slate-600 tabular-nums`}>{count}</span>}
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </nav>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="mt-10 space-y-5"
          >
            {basics.email && (
              <div className={`${card} flex items-center gap-2 p-1.5 pl-4`}>
                <a href={`mailto:${basics.email}`} className={`${mono} min-w-0 flex-1 truncate text-sm text-slate-200 transition-colors hover:text-(--accent)`}>
                  {basics.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? 'Email copied' : 'Copy email'}
                  className="flex h-9 shrink-0 items-center gap-2 rounded-[10px] bg-white/[0.06] px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.1]"
                >
                  {copied ? <Check {...icon} className="size-3.5 text-(--accent)" /> : <Copy {...icon} className="size-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            )}
            {has(links) && (
              <ul className="flex flex-wrap items-center gap-2" aria-label="Links">
                {links.map((l) => (
                  <li key={l.id}>
                    <a
                      href={ensureUrl(l.url)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={l.label}
                      className="flex size-10 items-center justify-center rounded-xl text-slate-400 ring-1 ring-white/[0.07] transition-colors ring-inset hover:bg-white/[0.05] hover:text-(--accent)"
                    >
                      <SocialIcon label={l.label} url={l.url} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </header>

        <main className="min-w-0 flex-1 pt-12 pb-16 lg:py-14">
          {basics.summary && (
            <section id="about" className="scroll-mt-8 pb-20">
              <SectionHead index={number('about')} title="About" />
              <Reveal>
                <p className="text-2xl leading-snug font-medium tracking-[-0.01em] text-pretty text-slate-100 sm:text-[1.75rem]">{lead}</p>
                {restOfSummary && <p className="mt-5 text-lg leading-relaxed text-pretty text-slate-400">{restOfSummary}</p>}
              </Reveal>
              {stats.length > 0 && (
                <Reveal delay={0.05} as="dl" className={`mt-10 grid gap-3 ${stats.length === 3 ? 'grid-cols-3' : stats.length === 2 ? 'grid-cols-2' : ''}`}>
                  {stats.map((s) => (
                    <div key={s.label} className={`${card} p-5`}>
                      <dd className="text-4xl font-semibold tracking-tight text-slate-50 tabular-nums">{s.value}</dd>
                      <dt className="mt-1 text-sm text-slate-500">{s.label}</dt>
                    </div>
                  ))}
                </Reveal>
              )}
            </section>
          )}

          {has(experience) && (
            <section id="experience" className="scroll-mt-8 pb-20">
              <SectionHead index={number('experience')} title="Experience" count={experience.length} />
              <ol className="relative">
                <span aria-hidden="true" className="absolute top-2 bottom-2 left-[9px] w-px bg-white/[0.08]" />
                {experience.map((job, i) => {
                  const now = isCurrent(job.end)
                  return (
                    <Reveal as="li" key={job.id} delay={Math.min(i, 3) * 0.04} className="relative pb-10 pl-10 last:pb-0">
                      <span
                        aria-hidden="true"
                        className={`absolute top-1.5 left-1 size-[11px] rounded-full ${now ? 'bg-(--accent) shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_20%,transparent)]' : 'bg-[#0b1120] ring-1 ring-slate-600 ring-inset'}`}
                      />
                      <p className={`${mono} text-xs text-slate-500 tabular-nums`}>
                        {dateRange(job.start, job.end)}
                        {job.location && <span className="text-slate-600"> · {job.location}</span>}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-[-0.01em] text-slate-50">
                        {job.role}
                        {job.company && <span className="font-normal text-(--accent)"> · {job.company}</span>}
                      </h3>
                      {has(job.bullets) && (
                        <ul className="mt-3 space-y-2 leading-relaxed text-pretty">
                          {job.bullets.map((b, j) => (
                            <li key={j}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </Reveal>
                  )
                })}
              </ol>
            </section>
          )}

          {has(projects) && (
            <section id="projects" className="scroll-mt-8 pb-20">
              <SectionHead index={number('projects')} title="Projects" count={projects.length} />
              <ul className="grid gap-4 sm:grid-cols-2">
                {projects.map((p, i) => {
                  const Tag = p.url ? 'a' : 'div'
                  return (
                    <Reveal as="li" key={p.id} delay={(i % 2) * 0.05} className="flex">
                      <Tag
                        {...(p.url ? { href: ensureUrl(p.url), target: '_blank', rel: 'noreferrer' } : {})}
                        className={`${card} group flex w-full flex-col p-6 transition-[background-color,box-shadow] ${p.url ? 'hover:bg-white/[0.045] hover:ring-(--accent)/40' : ''}`}
                      >
                        <div className="flex items-center justify-between">
                          <p className={`${mono} text-xs text-(--accent) tabular-nums`}>P-{String(i + 1).padStart(2, '0')}</p>
                          {p.url && (
                            <ArrowUpRight {...icon} className="size-4 text-slate-500 transition-[color,transform] group-hover:translate-x-px group-hover:-translate-y-px group-hover:text-(--accent)" />
                          )}
                        </div>
                        <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em] text-slate-50">{p.name}</h3>
                        {p.description && <p className="mt-2 flex-1 text-[15px] leading-relaxed text-pretty">{p.description}</p>}
                        {has(p.tech) && (
                          <ul className={`${mono} mt-5 flex flex-wrap gap-x-3 gap-y-1 border-t border-white/[0.07] pt-4 text-xs text-slate-500`}>
                            {p.tech.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        )}
                      </Tag>
                    </Reveal>
                  )
                })}
              </ul>
            </section>
          )}

          {has(skills) && (
            <section id="skills" className="scroll-mt-8 pb-20">
              <SectionHead index={number('skills')} title="Skills" count={sections.find((s) => s[0] === 'skills')[2]} />
              <div className={`${card} divide-y divide-white/[0.07]`}>
                {skills.map((g) => (
                  <Reveal key={g.id} className="grid gap-3 p-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <p className={`${mono} pt-1 text-xs text-slate-500`}>{g.category || 'Skills'}</p>
                    <ul className="flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <li key={s} className="rounded-lg bg-white/[0.05] px-2.5 py-1 text-sm text-slate-200">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {(has(education) || has(certifications)) && (
            <section id="education" className="scroll-mt-8 pb-20">
              <SectionHead index={number('education')} title="Education" count={education.length + certifications.length} />
              <div className="grid gap-4">
                {education.map((e) => (
                  <Reveal key={e.id} className={`${card} p-6`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="text-lg font-semibold text-slate-50">{e.school}</h3>
                      <p className={`${mono} text-xs text-slate-500 tabular-nums`}>{dateRange(e.start, e.end)}</p>
                    </div>
                    {e.degree && <p className="mt-1 text-slate-300">{e.degree}</p>}
                    {e.details && <p className="mt-2 text-sm text-slate-500">{e.details}</p>}
                  </Reveal>
                ))}
                {has(certifications) && (
                  <Reveal className={`${card} divide-y divide-white/[0.07]`}>
                    {certifications.map((c) => (
                      <div key={c.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-5">
                        <div>
                          <p className="font-medium text-slate-100">{c.name}</p>
                          {c.issuer && <p className="text-sm text-slate-500">{c.issuer}</p>}
                        </div>
                        {c.date && <p className={`${mono} text-xs text-slate-500 tabular-nums`}>{c.date}</p>}
                      </div>
                    ))}
                  </Reveal>
                )}
              </div>
            </section>
          )}

          {basics.email && (
            <Reveal as="section" className="relative overflow-hidden rounded-2xl bg-(--accent) p-8 text-[#0b1120] sm:p-10">
              <h2 className="max-w-md text-3xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-4xl">Have something in mind? Let’s talk.</h2>
              <a
                href={`mailto:${basics.email}`}
                className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-[#0b1120] px-5 text-sm font-medium text-slate-50 transition-colors hover:bg-[#16203a]"
              >
                Email {basics.name ? basics.name.split(/\s+/)[0] : 'me'} <ArrowUpRight {...icon} />
              </a>
            </Reveal>
          )}

          <footer className={`${mono} mt-10 flex flex-wrap justify-between gap-4 text-xs text-slate-600`}>
            <p className="tabular-nums">
              © {new Date().getFullYear()} {basics.name}
            </p>
            <a href="#top" className="transition-colors hover:text-slate-300">
              Back to top
            </a>
          </footer>
        </main>
      </div>
    </div>
  )
}
