import { motion } from 'motion/react'
import { ease } from '../../lib/motion.js'
import { prettyUrl } from '../../templates/shared.jsx'

function Block({ mark, index, children, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {children}
      {mark && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.5 + index * 0.06, ease }}
          className="absolute inset-y-0 left-[calc(100%+40px)] flex items-center gap-2"
        >
          <span className="h-full w-1.5 border-y border-r border-accent" />
          <span className="text-xs whitespace-nowrap text-accent">{mark}</span>
        </motion.span>
      )}
    </div>
  )
}

function Heading({ children }) {
  return <p className="mb-2 border-b border-ink/10 pb-1 text-xs font-medium text-ink">{children}</p>
}

/** The sample resume typeset as a PDF page, with Portfoliify's margin marks for what it extracts. */
export default function ResumeSheet({ data }) {
  const { basics, experience, skills, education } = data
  const skillList = skills.flatMap((g) => g.items)
  const contact = [basics.email, basics.location, prettyUrl(basics.website)].filter(Boolean)

  return (
    <div className="relative w-[380px] shrink-0 rounded-[4px] border border-ink/6 bg-[#fffefb] px-7 py-7 text-ink shadow-sheet">
      <Block mark="name · headline" index={0}>
        <p className="font-display text-[22px] leading-7">{basics.name}</p>
        <p className="text-xs leading-4 text-ink-2">{basics.headline}</p>
      </Block>
      <Block mark={`contact · ${contact.length}`} index={1} className="mt-2">
        <p className="text-[11px] leading-4 text-ink-3">{contact.join('  ·  ')}</p>
      </Block>

      <Block mark={`experience · ${experience.length}`} index={2} className="mt-5">
        <Heading>Experience</Heading>
        <div className="space-y-3">
          {experience.map((job) => (
            <div key={job.id}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-xs leading-4 font-medium">
                  {job.role}, {job.company}
                </p>
                <p className="shrink-0 text-[11px] leading-4 text-ink-3 tabular-nums">
                  {job.start} - {job.end}
                </p>
              </div>
              <p className="mt-1 line-clamp-2 pl-3 text-[11px] leading-4 text-ink-2 -indent-2">• {job.bullets[0]}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block mark={`skills · ${skillList.length}`} index={3} className="mt-5">
        <Heading>Skills</Heading>
        <p className="line-clamp-2 text-[11px] leading-4 text-ink-2">{skillList.join(', ')}</p>
      </Block>

      <Block mark={`education · ${education.length}`} index={4} className="mt-5">
        <Heading>Education</Heading>
        {education.map((e) => (
          <div key={e.id} className="flex items-baseline justify-between gap-3">
            <p className="text-[11px] leading-4 text-ink-2">
              <span className="font-medium text-ink">{e.school}</span>
              <br />
              {e.degree}
            </p>
            <p className="shrink-0 text-[11px] leading-4 text-ink-3 tabular-nums">
              {e.start} - {e.end}
            </p>
          </div>
        ))}
      </Block>
    </div>
  )
}
