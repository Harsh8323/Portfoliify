import { ArrowRight, ArrowUpRight, Check, Copy, Phone } from 'lucide-react'
import { motion } from 'motion/react'
import { Avatar, EASE, Reveal, SocialIcon, dateRange, ensureUrl, figures, has, isCurrent, useCopy } from '../shared.jsx'

const display = "font-['Space_Grotesk',ui-sans-serif,system-ui,sans-serif]"
const mono = "font-['JetBrains_Mono',ui-monospace,monospace]"
const icon = { className: 'size-4 shrink-0', strokeWidth: 1.5, 'aria-hidden': true }
const wrap = 'mx-auto max-w-6xl px-5 sm:px-8'

const glow = (at) => ({
  background: `radial-gradient(70% 100% at 50% ${at}, color-mix(in oklab, var(--accent) 26%, transparent), transparent 72%)`,
})

function SectionHead({ index, title, note }) {
  return (
    <Reveal className="mb-10 flex items-end justify-between gap-6 sm:mb-14">
      <div>
        <p className={`${mono} text-sm text-(--accent) tabular-nums`}>{String(index).padStart(2, '0')}</p>
        <h2 className={`${display} mt-2 text-4xl font-medium tracking-[-0.03em] text-zinc-50 sm:text-5xl`}>{title}</h2>
      </div>
      {note && <p className={`${mono} hidden pb-2 text-sm text-zinc-500 sm:block`}>{note}</p>}
    </Reveal>
  )
}

export default function Aurora({ data, theme }) {
  const { basics, links = [], experience = [], education = [], projects = [], skills = [], certifications = [] } = data
  const accent = theme?.accent || '#5fc9a0'
  const [copied, copy] = useCopy(basics.email)
  const stats = figures(data)
  const sections = [
    has(projects) && ['work', 'Work'],
    has(experience) && ['experience', 'Experience'],
    has(skills) && ['skills', 'Toolkit'],
    (has(education) || has(certifications)) && ['education', 'Education'],
  ].filter(Boolean)
  const number = (id) => sections.findIndex((s) => s[0] === id) + 1
  const meta = [basics.headline, basics.location].filter(Boolean)

  return (
    <div
      style={{
        '--accent': accent,
        '--default-transition-timing-function': 'cubic-bezier(0.22, 1, 0.36, 1)',
        fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
      className="min-h-screen bg-[#0e0f12] text-zinc-400 antialiased selection:bg-(--accent)/30 selection:text-white"
    >
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#0e0f12]/80 backdrop-blur-md">
        <div className={`${wrap} flex h-16 items-center justify-between gap-6`}>
          <a href="#top" className="flex min-w-0 items-center gap-3 text-zinc-100">
            {basics.avatar && <Avatar src={basics.avatar} name={basics.name} className="size-8 shrink-0 rounded-full" />}
            <span className={`${display} font-medium`}>{basics.name || 'Your Name'}</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
            {sections.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-sm text-zinc-400 transition-colors hover:text-zinc-100">
                {label}
              </a>
            ))}
          </nav>
          {basics.email && (
            <a
              href="#contact"
              className="inline-flex h-9 shrink-0 items-center rounded-full bg-zinc-100 px-4 text-sm font-medium text-zinc-900 transition-colors hover:bg-white"
            >
              Get in touch
            </a>
          )}
        </div>
      </header>

      <section id="top" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 h-[560px]" style={glow('0%')} />
        <div className={`${wrap} relative pt-20 pb-16 sm:pt-28 sm:pb-20`}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            {meta.length > 0 && (
              <p className={`${mono} flex items-baseline gap-3 text-sm text-zinc-400`}>
                <span aria-hidden="true" className="size-1.5 shrink-0 -translate-y-px self-center rounded-full bg-(--accent)" />
                <span>{meta.join(' · ')}</span>
              </p>
            )}
            <h1
              className={`${display} mt-6 text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.9] font-medium tracking-[-0.045em] text-balance text-zinc-50`}
            >
              {basics.name || 'Your Name'}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end"
          >
            {basics.summary && <p className="text-lg leading-relaxed text-pretty text-zinc-300 sm:text-xl md:col-span-7">{basics.summary}</p>}
            <div className={`flex flex-col gap-5 ${basics.summary ? 'md:col-span-5 md:items-end' : 'md:col-span-12'}`}>
              <div className="flex flex-wrap gap-3">
                {basics.email && (
                  <a
                    href="#contact"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-(--accent) px-5 text-sm font-medium text-zinc-950 transition-[filter] hover:brightness-110"
                  >
                    Get in touch <ArrowRight {...icon} />
                  </a>
                )}
                {has(projects) && (
                  <a
                    href="#work"
                    className="inline-flex h-11 items-center rounded-full px-5 text-sm font-medium text-zinc-100 ring-1 ring-white/15 transition-colors ring-inset hover:bg-white/[0.06]"
                  >
                    View work
                  </a>
                )}
              </div>
              {has(links) && (
                <ul className={`-ml-3 flex items-center gap-1 ${basics.summary ? 'md:-mr-3 md:ml-0' : ''}`} aria-label="Links">
                  {links.map((l) => (
                    <li key={l.id}>
                      <a
                        href={ensureUrl(l.url)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={l.label}
                        className="flex size-10 items-center justify-center text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        <SocialIcon label={l.label} url={l.url} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>

        {stats.length > 0 && (
          <div className="relative border-y border-white/[0.08]">
            <dl className={`${wrap} grid grid-cols-2 ${stats.length >= 4 ? 'md:grid-cols-4' : stats.length === 3 ? 'md:grid-cols-3' : ''}`}>
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`py-8 sm:py-10 ${i % 2 === 1 ? 'border-l border-white/[0.08] pl-6 sm:pl-8' : ''} ${i > 0 ? 'md:border-l md:border-white/[0.08] md:pl-8' : ''} ${i >= 2 ? 'border-t border-white/[0.08] md:border-t-0' : ''}`}
                >
                  <dt className="text-sm text-zinc-500">{s.label}</dt>
                  <dd className={`${display} mt-2 text-5xl font-medium tracking-tight text-zinc-50 tabular-nums sm:text-6xl`}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {has(projects) && (
        <section id="work" className={`${wrap} scroll-mt-16 py-24 sm:py-32`}>
          <SectionHead index={number('work')} title="Selected work" note={`${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`} />
          <ul className="border-b border-white/[0.08]">
            {projects.map((p, i) => {
              const Tag = p.url ? 'a' : 'div'
              return (
                <Reveal as="li" key={p.id} delay={Math.min(i, 3) * 0.04} className="border-t border-white/[0.08]">
                  <Tag
                    {...(p.url ? { href: ensureUrl(p.url), target: '_blank', rel: 'noreferrer' } : {})}
                    className="group grid gap-4 py-8 sm:py-10 md:grid-cols-12 md:gap-8"
                  >
                    <p className={`${mono} text-sm text-(--accent) tabular-nums md:col-span-1 md:pt-3`}>{String(i + 1).padStart(2, '0')}</p>
                    <h3
                      className={`${display} text-3xl font-medium tracking-[-0.03em] text-zinc-50 transition-colors sm:text-4xl md:col-span-5 ${p.url ? 'group-hover:text-(--accent)' : ''}`}
                    >
                      {p.name}
                    </h3>
                    <div className="md:col-span-5 md:pt-2">
                      {p.description && <p className="leading-relaxed text-pretty text-zinc-400">{p.description}</p>}
                      {has(p.tech) && <p className={`${mono} mt-4 text-xs text-zinc-500`}>{p.tech.join('  /  ')}</p>}
                    </div>
                    {p.url && (
                      <span className="hidden size-11 items-center justify-center justify-self-end rounded-full text-zinc-400 ring-1 ring-white/10 transition-colors ring-inset group-hover:bg-(--accent) group-hover:text-zinc-950 md:col-span-1 md:flex">
                        <ArrowUpRight {...icon} className="size-5 transition-transform group-hover:translate-x-px group-hover:-translate-y-px" />
                      </span>
                    )}
                  </Tag>
                </Reveal>
              )
            })}
          </ul>
        </section>
      )}

      {has(experience) && (
        <section id="experience" className={`${wrap} scroll-mt-16 py-24 sm:py-32 ${has(projects) ? 'pt-0 sm:pt-0' : ''}`}>
          <SectionHead index={number('experience')} title="Experience" note={`${experience.length} ${experience.length === 1 ? 'role' : 'roles'}`} />
          <ol>
            {experience.map((job, i) => (
              <Reveal as="li" key={job.id} delay={Math.min(i, 3) * 0.04} className="grid gap-4 border-t border-white/[0.08] py-10 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <p className={`${mono} text-sm text-zinc-300 tabular-nums`}>{dateRange(job.start, job.end)}</p>
                  {job.location && <p className="mt-1 text-sm text-zinc-500">{job.location}</p>}
                  {isCurrent(job.end) && (
                    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-(--accent)/10 px-2.5 py-1 text-xs font-medium text-(--accent)">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-(--accent)" /> Current role
                    </p>
                  )}
                </div>
                <div className="md:col-span-8">
                  <h3 className={`${display} text-2xl font-medium tracking-[-0.02em] text-zinc-50 sm:text-3xl`}>
                    {job.role}
                    {job.company && <span className="text-zinc-500"> at {job.company}</span>}
                  </h3>
                  {has(job.bullets) && (
                    <ul className="mt-5 space-y-3 leading-relaxed text-pretty">
                      {job.bullets.map((b, j) => (
                        <li key={j} className="flex gap-4">
                          <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-(--accent)" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </section>
      )}

      {has(skills) && (
        <section id="skills" className="scroll-mt-16 border-y border-white/[0.08] bg-white/[0.015] py-24 sm:py-32">
          <div className={wrap}>
            <SectionHead index={number('skills')} title="Toolkit" />
            <div className={`grid gap-12 sm:grid-cols-2 ${skills.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
              {skills.map((g, i) => (
                <Reveal key={g.id} delay={Math.min(i, 3) * 0.05}>
                  <p className={`${mono} border-b border-white/[0.08] pb-3 text-xs tracking-[0.12em] text-zinc-500 uppercase`}>{g.category || 'Skills'}</p>
                  <ul className="mt-5 space-y-2">
                    {g.items.map((s) => (
                      <li key={s} className={`${display} text-2xl font-medium tracking-[-0.02em] text-zinc-200`}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {(has(education) || has(certifications)) && (
        <section id="education" className={`${wrap} scroll-mt-16 py-24 sm:py-32`}>
          <SectionHead index={number('education')} title={has(education) ? 'Education' : 'Certificates'} />
          <div className={`grid gap-12 ${has(education) && has(certifications) ? 'md:grid-cols-2' : ''}`}>
            {has(education) && (
              <ul>
                {education.map((e) => (
                  <Reveal as="li" key={e.id} className="border-t border-white/[0.08] py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className={`${display} text-xl font-medium text-zinc-50`}>{e.school}</h3>
                      <span className={`${mono} text-sm text-zinc-500 tabular-nums`}>{dateRange(e.start, e.end)}</span>
                    </div>
                    {e.degree && <p className="mt-1 text-zinc-300">{e.degree}</p>}
                    {e.details && <p className="mt-2 text-sm text-zinc-500">{e.details}</p>}
                  </Reveal>
                ))}
              </ul>
            )}
            {has(certifications) && (
              <ul>
                {certifications.map((c) => (
                  <Reveal as="li" key={c.id} className="border-t border-white/[0.08] py-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className={`${display} text-xl font-medium text-zinc-50`}>{c.name}</h3>
                      {c.date && <span className={`${mono} text-sm text-zinc-500 tabular-nums`}>{c.date}</span>}
                    </div>
                    {c.issuer && <p className="mt-1 text-zinc-400">{c.issuer}</p>}
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section id="contact" className="relative scroll-mt-16 overflow-hidden border-t border-white/[0.08]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-24 h-[520px]" style={glow('100%')} />
        <div className={`${wrap} relative py-24 sm:py-36`}>
          <Reveal>
            <p className={`${mono} text-sm text-(--accent)`}>Contact</p>
            <h2 className={`${display} mt-4 max-w-4xl text-5xl leading-[0.95] font-medium tracking-[-0.04em] text-balance text-zinc-50 sm:text-7xl`}>
              Let’s build something together
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            {basics.email && (
              <div className="flex min-w-0 items-center gap-3">
                <a
                  href={`mailto:${basics.email}`}
                  className={`${display} min-w-0 truncate text-[clamp(1.5rem,4.5vw,3rem)] font-medium tracking-[-0.03em] text-zinc-100 underline decoration-white/20 decoration-2 underline-offset-[10px] transition-colors hover:text-(--accent) hover:decoration-(--accent)`}
                >
                  {basics.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? 'Email copied' : 'Copy email'}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full text-zinc-400 ring-1 ring-white/10 transition-colors ring-inset hover:bg-white/[0.06] hover:text-zinc-100"
                >
                  {copied ? <Check {...icon} className="size-4 text-(--accent)" /> : <Copy {...icon} />}
                </button>
              </div>
            )}
            {basics.phone && (
              <a
                href={`tel:${basics.phone.replace(/[^\d+]/g, '')}`}
                className={`${mono} inline-flex items-center gap-2 text-sm text-zinc-400 tabular-nums transition-colors hover:text-zinc-100`}
              >
                <Phone {...icon} /> {basics.phone}
              </a>
            )}
          </Reveal>
        </div>
        <footer className={`${wrap} relative flex flex-col gap-4 border-t border-white/[0.08] py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="tabular-nums">
            © {new Date().getFullYear()} {basics.name}
          </p>
          <a href="#top" className="transition-colors hover:text-zinc-200">
            Back to top
          </a>
        </footer>
      </section>
    </div>
  )
}
