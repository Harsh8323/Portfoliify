import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Avatar, EASE, Reveal, dateRange, ensureUrl, has, prettyUrl } from '../shared.jsx'

const serif = "font-['Instrument_Serif',ui-serif,Georgia,serif]"
const caps = 'text-[11px] font-medium tracking-[0.16em] uppercase'
const icon = { className: 'size-4 shrink-0', strokeWidth: 1.5, 'aria-hidden': true }
const wrap = 'mx-auto max-w-6xl px-5 sm:px-8'
const COLS = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' }

function SectionHead({ index, title, note }) {
  return (
    <Reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t-2 border-[#1a1714] pt-4">
      <h2 className={`${serif} text-5xl leading-none tracking-[-0.02em] sm:text-6xl`}>{title}</h2>
      <p className={`${caps} text-[#6b6359] tabular-nums`}>
        No. {index}
        {note ? ` · ${note}` : ''}
      </p>
    </Reveal>
  )
}

function Tech({ items }) {
  if (!has(items)) return null
  return <p className={`${caps} mt-4 text-[#6b6359]`}>{items.join(' · ')}</p>
}

export default function Editorial({ data, theme }) {
  const { basics, links = [], experience = [], education = [], projects = [], skills = [], certifications = [] } = data
  const accent = theme?.accent || '#c2410c'
  const year = new Date().getFullYear()
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`
  const sections = [
    has(experience) && ['experience', 'Experience', plural(experience.length, 'role', 'roles')],
    has(projects) && ['work', 'Selected work', plural(projects.length, 'project', 'projects')],
    has(skills) && ['skills', 'Index of skills', plural(skills.reduce((n, g) => n + g.items.length, 0), 'entry', 'entries')],
    (has(education) || has(certifications)) && [
      'education',
      has(education) && has(certifications) ? 'Education & recognition' : has(education) ? 'Education' : 'Recognition',
      plural(education.length + certifications.length, 'entry', 'entries'),
    ],
  ].filter(Boolean)
  const number = (id) => sections.findIndex((s) => s[0] === id) + 1
  const section = (id) => sections.find((s) => s[0] === id)
  const cols = Math.min(experience.length, 3) || 1
  const [featured, ...rest] = projects
  const lead = basics.summary || basics.headline
  const side = basics.avatar || basics.location || (basics.summary && basics.headline)
  const contents = sections.length > 1
  const middleSpan = side && contents ? 'md:col-span-6' : side || contents ? 'md:col-span-9' : 'md:col-span-12'

  return (
    <div
      style={{
        '--accent': accent,
        '--default-transition-timing-function': 'cubic-bezier(0.22, 1, 0.36, 1)',
        fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
      className="min-h-screen bg-[#f4f0e8] text-[#1a1714] antialiased selection:bg-(--accent)/20"
    >
      <div className={wrap}>
        <header id="top">
          <div className={`${caps} flex items-center justify-between gap-6 border-b border-[#1a1714] py-3`}>
            <p className="tabular-nums">Portfolio · {year}</p>
            <nav aria-label="Sections" className="flex items-center gap-5">
              {sections.slice(0, 2).map(([id, label]) => (
                <a key={id} href={`#${id}`} className="hidden transition-colors hover:text-(--accent) sm:block">
                  {id === 'work' ? 'Work' : label}
                </a>
              ))}
              {basics.email && (
                <a href="#contact" className="transition-colors hover:text-(--accent)">
                  Contact
                </a>
              )}
            </nav>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className={`${serif} pt-8 pb-5 text-[clamp(3.75rem,14vw,11.5rem)] leading-[0.84] tracking-[-0.035em] text-balance sm:pt-10`}
          >
            {basics.name || 'Your Name'}
          </motion.h1>
          <div aria-hidden="true" className="h-[5px] border-y border-[#1a1714]" />

          {(side || lead || has(links) || contents) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="grid gap-10 py-10 md:grid-cols-12 md:gap-8 md:py-12"
            >
              {side && (
                <div className="md:col-span-3">
                  {basics.avatar && <Avatar src={basics.avatar} name={basics.name} className="mb-6 aspect-[4/5] w-full max-w-[220px] grayscale" />}
                  {basics.summary && basics.headline && <p className={`${serif} text-3xl leading-[1.1] text-(--accent) italic`}>{basics.headline}</p>}
                  {basics.location && (
                    <dl className={`text-sm ${basics.summary && basics.headline ? 'mt-6' : ''}`}>
                      <dt className={`${caps} text-[#6b6359]`}>Based in</dt>
                      <dd className="mt-0.5">{basics.location}</dd>
                    </dl>
                  )}
                </div>
              )}

              {(lead || has(links)) && (
                <div className={`${middleSpan} ${side ? 'md:border-l md:border-[#1a1714]/15 md:pl-8' : ''} ${contents ? 'md:border-r md:border-[#1a1714]/15 md:pr-8' : ''}`}>
                  {basics.summary ? (
                    <p
                      className={`text-lg leading-[1.75] text-pretty text-[#2b2620] first-letter:float-left first-letter:mt-1.5 first-letter:mr-3 first-letter:font-['Instrument_Serif',ui-serif,Georgia,serif] first-letter:text-[5.25rem] first-letter:leading-[0.7] first-letter:text-(--accent)`}
                    >
                      {basics.summary}
                    </p>
                  ) : (
                    basics.headline && <p className={`${serif} text-3xl leading-tight italic`}>{basics.headline}</p>
                  )}
                  {has(links) && (
                    <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                      {links.map((l) => (
                        <li key={l.id}>
                          <a
                            href={ensureUrl(l.url)}
                            target="_blank"
                            rel="noreferrer"
                            className={`${caps} group inline-flex items-center gap-1 transition-colors hover:text-(--accent)`}
                          >
                            {l.label || prettyUrl(l.url)}
                            <ArrowUpRight {...icon} className="size-3.5 transition-transform group-hover:translate-x-px group-hover:-translate-y-px" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {contents && (
                <nav aria-label="Contents" className={`md:col-span-3 ${lead || has(links) ? '' : side ? 'md:col-start-10' : ''}`}>
                  <p className={`${caps} border-b border-[#1a1714] pb-2`}>In this issue</p>
                  <ol>
                    {sections.map(([id, label, note], i) => (
                      <li key={id}>
                        <a href={`#${id}`} className="group flex items-baseline gap-2 border-b border-[#1a1714]/10 py-3 text-sm">
                          <span className={`${serif} w-5 shrink-0 text-lg text-[#6b6359] italic`}>{i + 1}</span>
                          <span className="transition-colors group-hover:text-(--accent)">{label}</span>
                          <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-[#1a1714]/35" />
                          <span className="text-xs text-[#6b6359] tabular-nums">{note.split(' ')[0]}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </motion.div>
          )}
        </header>

        <main>
          {has(experience) && (
            <section id="experience" className="scroll-mt-6 pt-14 pb-20 sm:pb-24">
              <SectionHead index={number('experience')} title="Experience" note={section('experience')[2]} />
              <div className={`mt-10 grid gap-y-12 ${COLS[cols]}`}>
                {experience.map((job, i) => {
                  const col = i % cols
                  return (
                    <Reveal
                      as="article"
                      key={job.id}
                      delay={col * 0.06}
                      className={`${col > 0 ? 'md:border-l md:border-[#1a1714]/15 md:pl-8' : ''} ${col < cols - 1 ? 'md:pr-8' : ''}`}
                    >
                      <p className={`${caps} text-[#6b6359] tabular-nums`}>{dateRange(job.start, job.end)}</p>
                      <h3 className={`${serif} mt-3 text-[2.125rem] leading-[1.02] tracking-[-0.01em]`}>{job.role}</h3>
                      {(job.company || job.location) && (
                        <p className="mt-2">
                          {job.company && <span className={`${serif} text-xl text-(--accent) italic`}>{job.company}</span>}
                          {job.location && <span className="text-sm text-[#6b6359]">{job.company ? ' · ' : ''}{job.location}</span>}
                        </p>
                      )}
                      {has(job.bullets) && (
                        <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-pretty text-[#3a342d]">
                          {job.bullets.map((b, j) => (
                            <li key={j} className="flex gap-3">
                              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-[#6b6359]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </Reveal>
                  )
                })}
              </div>
            </section>
          )}

          {featured && (
            <section id="work" className="scroll-mt-6 pb-20 sm:pb-24">
              <SectionHead index={number('work')} title="Selected work" note={section('work')[2]} />
              <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-0">
                <Reveal as="article" className={rest.length ? 'md:col-span-7 md:border-r md:border-[#1a1714]/15 md:pr-10' : 'md:col-span-12'}>
                  <FeaturedProject project={featured} wide={!rest.length} />
                </Reveal>
                {rest.length > 0 && (
                  <ol className="md:col-span-5 md:pl-10">
                    {rest.map((p, i) => {
                      const Tag = p.url ? 'a' : 'div'
                      return (
                        <Reveal as="li" key={p.id} delay={Math.min(i, 3) * 0.05} className={`border-[#1a1714]/15 ${i ? 'border-t pt-7' : ''} pb-7`}>
                          <Tag {...(p.url ? { href: ensureUrl(p.url), target: '_blank', rel: 'noreferrer' } : {})} className="group block">
                            <p className={`${serif} text-lg text-(--accent) italic tabular-nums`}>No. {String(i + 2).padStart(2, '0')}</p>
                            <h3 className={`${serif} mt-1 flex items-start justify-between gap-4 text-3xl leading-[1.05] transition-colors ${p.url ? 'group-hover:text-(--accent)' : ''}`}>
                              {p.name}
                              {p.url && <ArrowUpRight {...icon} className="mt-1.5 size-5 shrink-0 transition-transform group-hover:translate-x-px group-hover:-translate-y-px" />}
                            </h3>
                            {p.description && <p className="mt-2 text-[15px] leading-relaxed text-pretty text-[#3a342d]">{p.description}</p>}
                            <Tech items={p.tech} />
                          </Tag>
                        </Reveal>
                      )
                    })}
                  </ol>
                )}
              </div>
            </section>
          )}

          {has(skills) && (
            <section id="skills" className="scroll-mt-6 pb-20 sm:pb-24">
              <SectionHead index={number('skills')} title="Index of skills" note={section('skills')[2]} />
              <div className={`mt-10 grid gap-10 sm:grid-cols-2 ${skills.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
                {skills.map((g, i) => (
                  <Reveal key={g.id} delay={Math.min(i, 3) * 0.05}>
                    <p className={`${caps} border-b border-[#1a1714]/15 pb-2 text-(--accent)`}>{g.category || 'Skills'}</p>
                    {/* Each item carries its separator in front; the list is pulled left under a clip so the separator that starts a wrapped line is hidden. */}
                    <div className="mt-4 overflow-hidden">
                      <ul className={`${serif} -ml-6 flex flex-wrap text-[1.65rem] leading-[1.35]`}>
                        {g.items.map((s) => (
                          <li key={s} className="flex">
                            <span aria-hidden="true" className="w-6 shrink-0 text-center text-(--accent)">
                              ·
                            </span>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {(has(education) || has(certifications)) && (
            <section id="education" className="scroll-mt-6 pb-20 sm:pb-24">
              <SectionHead index={number('education')} title={section('education')[1]} note={section('education')[2]} />
              <div className={`mt-10 grid gap-12 ${has(education) && has(certifications) ? 'md:grid-cols-2 md:gap-0' : ''}`}>
                {has(education) && (
                  <div className={has(certifications) ? 'md:border-r md:border-[#1a1714]/15 md:pr-10' : ''}>
                    {education.map((e, i) => (
                      <Reveal key={e.id} className={`${i ? 'mt-8 border-t border-[#1a1714]/15 pt-8' : ''}`}>
                        <p className={`${caps} text-[#6b6359] tabular-nums`}>{dateRange(e.start, e.end)}</p>
                        <h3 className={`${serif} mt-2 text-3xl leading-[1.05]`}>{e.school}</h3>
                        {e.degree && <p className={`${serif} mt-1 text-xl text-(--accent) italic`}>{e.degree}</p>}
                        {e.details && <p className="mt-3 text-[15px] text-[#3a342d]">{e.details}</p>}
                      </Reveal>
                    ))}
                  </div>
                )}
                {has(certifications) && (
                  <ul className={has(education) ? 'md:pl-10' : ''}>
                    {certifications.map((c, i) => (
                      <Reveal as="li" key={c.id} delay={0.05} className={`flex items-baseline justify-between gap-6 ${i ? 'border-t border-[#1a1714]/15 pt-5' : ''} pb-5`}>
                        <div>
                          <h3 className={`${serif} text-2xl leading-tight`}>{c.name}</h3>
                          {c.issuer && <p className="mt-1 text-sm text-[#6b6359]">{c.issuer}</p>}
                        </div>
                        {c.date && <p className={`${serif} shrink-0 text-xl text-[#6b6359] italic tabular-nums`}>{c.date}</p>}
                      </Reveal>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          )}
        </main>

        <section id="contact" className="scroll-mt-6 border-t-2 border-[#1a1714] pt-16 pb-20 sm:pt-20 sm:pb-28">
          <Reveal>
            <p className={`${caps} text-[#6b6359]`}>Correspondence</p>
            <h2 className={`${serif} mt-4 text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.88] tracking-[-0.03em] text-balance`}>
              Have a project <span className="text-(--accent) italic">in mind?</span>
            </h2>
          </Reveal>
          {(basics.email || basics.phone) && (
            <Reveal delay={0.06} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-10">
              {basics.email && (
                <a
                  href={`mailto:${basics.email}`}
                  className={`${serif} text-[clamp(1.75rem,4vw,2.75rem)] break-all italic underline decoration-(--accent) decoration-2 underline-offset-[10px] transition-colors hover:text-(--accent)`}
                >
                  {basics.email}
                </a>
              )}
              {basics.phone && (
                <a href={`tel:${basics.phone.replace(/[^\d+]/g, '')}`} className="text-sm text-[#6b6359] tabular-nums transition-colors hover:text-(--accent)">
                  {basics.phone}
                </a>
              )}
            </Reveal>
          )}
        </section>

        <footer className={`${caps} flex flex-col gap-2 border-t border-[#1a1714] py-5 text-[#6b6359] sm:flex-row sm:justify-between`}>
          <p className="tabular-nums">
            © {year} {basics.name}
          </p>
          <p>Set in Instrument Serif &amp; Inter</p>
        </footer>
      </div>
    </div>
  )
}

function FeaturedProject({ project: p, wide }) {
  const Tag = p.url ? 'a' : 'div'
  return (
    <Tag {...(p.url ? { href: ensureUrl(p.url), target: '_blank', rel: 'noreferrer' } : {})} className={`group block ${wide ? 'md:grid md:grid-cols-2 md:gap-10' : ''}`}>
      <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-(--accent) p-6 text-white sm:p-8">
        <p className={`${caps} text-white/80`}>Featured · No. 01</p>
        <p className={`${serif} text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] tracking-[-0.03em] transition-transform duration-500 group-hover:-translate-y-1`}>{p.name}</p>
        {p.url && (
          <span className="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full bg-white/15 transition-colors group-hover:bg-white group-hover:text-(--accent)">
            <ArrowUpRight {...icon} />
          </span>
        )}
      </div>
      <div className={wide ? 'mt-6 md:mt-0' : 'mt-6'}>
        {p.description && <p className={`${serif} text-[1.75rem] leading-[1.2] text-pretty`}>{p.description}</p>}
        <Tech items={p.tech} />
        {p.url && <p className="mt-4 text-sm text-[#6b6359] transition-colors group-hover:text-(--accent)">{prettyUrl(p.url)}</p>}
      </div>
    </Tag>
  )
}
