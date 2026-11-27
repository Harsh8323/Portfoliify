import { useLayoutEffect, useRef } from 'react'
import { Briefcase, Check as Tick, Download, FileUp, FolderOpen, GraduationCap, PenLine, UserRound, Wrench, X } from 'lucide-react'
import { Bar, Button, Check, Count, Meter, Row, Segmented, Spinner, Stage, States, Window } from '../kit/index.js'
import { LogoMark } from '../../components/ui/Logo.jsx'
import { sampleResume } from '../../lib/sample.js'
import { yearsOfExperience } from '../../templates/shared.jsx'
import './hero.css'

// Portfoliify's builder in a browser. A resume PDF is dragged in from off the
// stage onto the drop area and read in place: each field Portfoliify finds gets a
// check on the left and a proofreading mark on the page. Then the Bento
// template is picked, the page becomes the site, and the source is
// downloaded. Removing the file from the chip is the visible cause of the
// reset, and the cursor leaves the way it came, so the loop has no seam.

const resume = sampleResume()
const FILE = 'maya-resume.pdf'
const skillCount = resume.skills.reduce((n, g) => n + g.items.length, 0)
const years = yearsOfExperience(resume.experience)
const firstName = resume.basics.name.split(' ')[0]

const FIELDS = [
  { id: 'name', label: 'Name', value: resume.basics.name, icon: UserRound, bar: 72, n: 1 },
  { id: 'headline', label: 'Headline', value: resume.basics.headline, icon: PenLine, bar: 120, n: 1 },
  { id: 'experience', label: 'Experience', value: `${resume.experience.length} roles`, icon: Briefcase, bar: 52, n: resume.experience.length },
  { id: 'projects', label: 'Projects', value: `${resume.projects.length} projects`, icon: FolderOpen, bar: 64, n: resume.projects.length },
  { id: 'skills', label: 'Skills', value: `${skillCount} skills`, icon: Wrench, bar: 56, n: skillCount },
  { id: 'education', label: 'Education', value: resume.education[0]?.school.replace('University of California, ', 'UC ') ?? '1 school', icon: GraduationCap, bar: 96, n: resume.education.length },
]
const RUNNING = FIELDS.reduce((acc, f) => [...acc, (acc.at(-1) ?? 0) + f.n], [])
const STEPS = ['Upload', 'Review', 'Template', 'Download']
const TEMPLATES = ['Aurora', 'Editorial', 'Compass', 'Bento']

const ghost0 = { on: false, dropped: false, off: { x: 0, y: 0 }, at: { x: 0, y: 0 } }
const initial = { phase: 'empty', found: 0, progress: 0, items: 0, tpl: -1, step: 0, done: false, ghost: ghost0 }
const BENTO = TEMPLATES.indexOf('Bento')
const POSTER = { ...initial, phase: 'read', found: FIELDS.length, progress: 1, items: RUNNING.at(-1), tpl: BENTO, step: 3, done: true }

// One gutter above the window and to its left; it runs off the right and the
// bottom (corner bleed) at both sizes. The file arrives from past the left
// edge, where the cursor rests between loops.
const GEO = {
  wide: { win: { x: 48, y: 48, w: 1140, h: 600 }, bleed: 52 },
  compact: { win: { x: 16, y: 16, w: 400, h: 400 }, bleed: 58 },
}
const OFF = { wide: { x: -60, y: 330 }, compact: { x: -60, y: 250 } }
// Where the drag image hangs from the pointer: the middle of the PDF icon
const HOLD = { x: 23, y: 29 }

async function script(a) {
  await a.wait(300)

  // 1. The PDF is carried in from past the left edge; the drop area lights up under it
  a.mark('drag')
  const drop = a.rect('drop')
  await a.drag(
    { x: drop.x + drop.width * 0.5, y: drop.y + drop.height * 0.46 },
    (at) => a.put({ ghost: { on: true, dropped: false, off: HOLD, at } }),
    { duration: 1500, cursor: 'preserve' },
  )

  // 2. Drop: the page appears and Portfoliify reads it, one field at a time
  a.mark('drop')
  await a.set((s) => ({ phase: 'reading', ghost: { ...s.ghost, dropped: true } }))
  await a.wait(500)
  for (let i = 0; i < FIELDS.length; i++) {
    await a.set({ found: i + 1, progress: (i + 1) / FIELDS.length, items: RUNNING[i] })
    await a.wait(380)
  }
  a.mark('read')
  await a.wait(200)
  await a.set({ phase: 'read', step: 1 })
  await a.wait(900)

  // 3. Pick a template: the page becomes the site
  a.mark('template')
  await a.move('tpl-bento')
  await a.wait(180)
  await a.click()
  await a.set({ tpl: BENTO, step: 2 })
  await a.wait(1700)

  // 4. Download the source
  a.mark('download')
  await a.move('download')
  await a.wait(180)
  await a.click()
  await a.set({ done: true, step: 3 })
  await a.wait(2600)

  // Remove the file: everything goes back to the empty builder, and the
  // cursor leaves the way the file came in
  a.mark('reset')
  await a.move('remove')
  await a.wait(200)
  await a.click()
  // The count holds its last value while the chip fades, so it never rolls down in view
  await a.set((s) => ({ ...initial, items: s.items }))
  await a.wait(400)
  await a.set({ items: initial.items })
  await a.move(OFF[a.layout], { duration: 650 })
}

export default function HeroDemo() {
  return (
    <Stage
      width={1136}
      height={560}
      compact={{ below: 760, width: 358, height: 340 }}
      initial={initial}
      poster={POSTER}
      script={script}
      accent="#c23b1e"
      tokens={TOKENS}
      cursor={{ at: OFF }}
      className="fh"
    >
      {(s, _rect, layout) => {
        const g = GEO[layout]
        const wide = layout === 'wide'
        const view = s.phase === 'empty' ? 'drop' : s.tpl >= 0 ? 'site' : 'page'
        const download = (
          <Button
            data-target="download"
            variant="primary"
            size={wide ? 'large' : 'medium'}
            icon={<States value={s.done ? 'done' : 'dl'} states={{ dl: <Download size={wide ? 16 : 14} strokeWidth={2} />, done: <Tick size={wide ? 16 : 14} strokeWidth={2.25} /> }} />}
          >
            {s.done ? 'Downloaded' : wide ? 'Download .zip' : 'Download'}
          </Button>
        )
        const templates = (
          <Segmented
            className="fh-seg"
            data-none={s.tpl < 0 || undefined}
            items={TEMPLATES}
            value={s.tpl >= 0 ? s.tpl : BENTO}
            targets={TEMPLATES.map((t) => `tpl-${t.toLowerCase()}`)}
            cursor="pointer"
          />
        )
        return (
          <>
            <Window
              url="localhost:5173/build"
              className="fh-window"
              style={{ left: g.win.x, top: g.win.y, width: g.win.w, height: g.win.h, '--bleed': `${g.bleed}px` }}
              body={{ className: 'fh-body', 'data-crop': true }}
            >
              <header className="fh-header">
                <span className="fh-brand">
                  <LogoMark className="fh-logo" />
                  {wide && 'Portfoliify'}
                </span>
                {wide ? (
                <ol className="fh-steps">
                  {STEPS.map((label, i) => (
                    <li key={label} className="fh-step" data-state={i < s.step ? 'done' : i === s.step ? 'current' : undefined}>
                      <span className="fh-step__n">
                        <States value={i < s.step ? 'done' : 'n'} states={{ n: String(i + 1), done: <Tick size={11} strokeWidth={2.5} /> }} />
                      </span>
                      {label}
                    </li>
                  ))}
                </ol>
                ) : (
                  templates
                )}
                {wide && download}
              </header>

              <div className="fh-main">
                {wide && (
                  <section className="fh-fields">
                    <p className="fh-label">Found in your resume</p>
                    {FIELDS.map((f, i) => {
                      const found = i < s.found
                      const Glyph = f.icon
                      return (
                        <Row
                          key={f.id}
                          pad={10}
                          className="fh-row"
                          data-found={found || undefined}
                          lead={<Glyph size={16} strokeWidth={1.6} className="fh-row__icon" />}
                          title={f.label}
                          subtitle={<States value={found ? 'v' : 'bar'} align="start" states={{ bar: <Bar w={f.bar} h={6} tone={2} />, v: f.value }} />}
                        >
                          <Check on={found} pending={s.phase === 'reading' && !found} size={16} className="fh-check" />
                        </Row>
                      )
                    })}
                    <Row pad={10} className="fh-row" lead={<Bar w={16} h={16} r={4} tone={1} />} title={<Bar w={64} h={6} tone={2} />} subtitle={<Bar w={110} h={6} tone={1} />} />
                  </section>
                )}

                <section className="fh-pane">
                  <div className="fh-panebar">
                    <States
                      value={s.phase === 'empty' ? 'none' : 'file'}
                      align="start"
                      className="fh-filestate"
                      states={{
                        none: <span className="fh-hint">No resume yet</span>,
                        file: (
                          <span className="fh-chip" data-read={s.phase === 'read' || undefined}>
                            <PdfIcon small />
                            <span className="fh-chip__name">{FILE}</span>
                            <span className="fh-chip__dot" aria-hidden />
                            <span className="fh-chip__count">
                              <Count value={s.items} duration={420} stagger={30} format={(n) => `${Math.round(n)} fields`} />
                            </span>
                            <States
                              value={s.phase === 'read' ? 'x' : 'busy'}
                              className="fh-chip__end"
                              states={{
                                busy: <Spinner size={14} />,
                                x: (
                                  <span className="fh-chip__x" data-target="remove" data-cursor="pointer">
                                    <X size={12} strokeWidth={2} />
                                  </span>
                                ),
                              }}
                            />
                            <Meter className="fh-chip__meter" value={s.progress} />
                          </span>
                        ),
                      }}
                    />
                    {wide ? templates : download}
                  </div>

                  <div className="fh-frame">
                    <div className="fh-drop" data-target="drop" data-drop data-show={view === 'drop' || undefined}>
                      <span className="fh-drop__icon">
                        <FileUp size={22} strokeWidth={1.6} />
                      </span>
                      <span className="fh-drop__title">Drop your resume PDF</span>
                      <span className="fh-drop__sub">Read in your browser, never uploaded</span>
                    </div>
                    <Page found={s.found} show={view === 'page'} />
                    <Site show={view === 'site'} />
                  </div>
                </section>
              </div>
            </Window>

            <DragImage ghost={s.ghost}>
              <PdfIcon />
            </DragImage>
          </>
        )
      }}
    </Stage>
  )
}

/** The PDF as it was read: a printed page with a proofreading mark beside each block Portfoliify found. */
function Page({ found, show }) {
  const at = (id) => FIELDS.findIndex((f) => f.id === id) < found || undefined
  return (
    <div className="fh-page" data-show={show || undefined} aria-hidden>
      <div className="fh-page__sheet">
        <div className="fh-block" data-found={at('name')}>
          <span className="fh-page__name">{resume.basics.name}</span>
        </div>
        <div className="fh-block" data-found={at('headline')}>
          <Bar w={150} h={6} tone={4} />
        </div>
        <div className="fh-page__contact">
          <Bar w={64} h={4} tone={2} />
          <Bar w={52} h={4} tone={2} />
          <Bar w={76} h={4} tone={2} />
        </div>
        <span className="fh-page__rule" />
        <div className="fh-block" data-found={at('experience')}>
          <Bar w={62} h={5} tone={5} />
          {[180, 150, 168].map((w, i) => (
            <div key={i} className="fh-page__entry">
              <Bar w={w} h={5} tone={4} />
              <Bar w="100%" h={4} tone={2} />
              <Bar w="84%" h={4} tone={2} />
            </div>
          ))}
        </div>
        <div className="fh-block" data-found={at('projects')}>
          <Bar w={52} h={5} tone={5} />
          {[132, 116].map((w, i) => (
            <div key={i} className="fh-page__entry">
              <Bar w={w} h={5} tone={4} />
              <Bar w="92%" h={4} tone={2} />
            </div>
          ))}
        </div>
        <div className="fh-block" data-found={at('skills')}>
          <Bar w={40} h={5} tone={5} />
          <Bar w="96%" h={4} tone={2} />
        </div>
      </div>
    </div>
  )
}

/** The Bento template with the resume in it, as the preview draws it. */
function Site({ show }) {
  return (
    <div className="fh-site" data-show={show || undefined} aria-hidden>
      <div className="fh-site__head">
        <span className="fh-site__brand">
          {firstName}
          <span className="fh-site__stop">.</span>
        </span>
        <span className="fh-site__hello" />
      </div>
      <div className="fh-site__grid">
        <div className="fh-tile fh-tile--intro">
          <Bar w={104} h={5} tone={3} />
          <div>
            <span className="fh-site__name">{resume.basics.name}</span>
            <span className="fh-site__headline">{resume.basics.headline}</span>
            <span className="fh-site__summary">
              <Bar w="92%" h={5} tone={2} />
              <Bar w="70%" h={5} tone={2} />
            </span>
          </div>
        </div>
        <div className="fh-tile fh-tile--accent">
          <span className="fh-site__figure">{years}+</span>
          <Bar w={92} h={5} className="fh-site__onaccent" />
        </div>
        <div className="fh-tile fh-tile--contact">
          <Bar w={44} h={5} tone={3} />
          <span className="fh-site__field">
            <Bar w={96} h={5} tone={3} />
          </span>
        </div>
        <div className="fh-tile fh-tile--links">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="fh-site__link">
              <span className="fh-site__linkicon" />
              <span className="fh-site__linktext">
                <Bar w={44} h={5} tone={4} />
                <Bar w={64} h={4} tone={2} />
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/** A page with a folded corner and a vermilion band: the resume being dropped. The band has no
 *  word on it, so the drag image entering past the stage edge never shows a cut label. */
function PdfIcon({ small }) {
  return (
    <span className="fh-pdf" data-small={small || undefined}>
      <span className="fh-pdf__band" />
    </span>
  )
}

/** The drag image follows the cursor on the drag's own frame callback, and
 *  lights whatever [data-drop] it is over. */
function DragImage({ ghost, children }) {
  const ref = useRef(null)
  const over = useRef(null)
  const following = ghost.on && !ghost.dropped
  const { x: ox, y: oy } = ghost.off
  const { x, y } = ghost.at
  useLayoutEffect(() => {
    const root = ref.current?.closest('.ss-stage')
    let next = null
    if (following && root) {
      const box = root.getBoundingClientRect()
      const scale = box.width / root.offsetWidth || 1
      const hit = document.elementFromPoint(box.left + x * scale, box.top + y * scale)?.closest('[data-drop]') ?? null
      if (hit && root.contains(hit)) next = hit
    }
    if (next !== over.current) {
      over.current?.removeAttribute('data-over')
      next?.setAttribute('data-over', '')
      over.current = next
    }
  }, [following, x, y])
  useLayoutEffect(() => () => over.current?.removeAttribute('data-over'), [])
  return (
    <div
      ref={ref}
      className="fh-drag"
      data-show={following || undefined}
      data-dropped={ghost.dropped || undefined}
      style={{ transform: `translate(${x - ox}px, ${y - oy}px)` }}
      aria-hidden
    >
      <div className="fh-drag__inner" style={{ transformOrigin: `${ox}px ${oy}px` }}>
        {children}
      </div>
    </div>
  )
}

// Portfoliify's paper ramp mapped onto the kit's tokens
const TOKENS = {
  '--ss-font': '"Instrument Sans", ui-sans-serif, system-ui, sans-serif',
  '--ss-canvas': '#f3f0ea',
  '--ss-surface': '#fefdfb',
  '--ss-chrome': '#faf8f4',
  '--ss-raised': '#ffffff',
  '--ss-well': '#ebe6dc',
  '--ss-text-strong': '#1f1b16',
  '--ss-text': '#6f665a',
  '--ss-text-faint': '#9a9184',
  '--ss-icon': '#7b7266',
  '--ss-icon-faint': '#c9c1b4',
  '--ss-ink-1': 'rgba(31, 27, 22, 0.04)',
  '--ss-ink-2': 'rgba(31, 27, 22, 0.065)',
  '--ss-ink-3': 'rgba(31, 27, 22, 0.09)',
  '--ss-ink-4': 'rgba(31, 27, 22, 0.12)',
  '--ss-ink-5': 'rgba(31, 27, 22, 0.17)',
  '--ss-line': 'rgba(31, 27, 22, 0.08)',
  '--ss-line-faint': 'rgba(31, 27, 22, 0.05)',
  '--ss-success': '#c23b1e',
}
