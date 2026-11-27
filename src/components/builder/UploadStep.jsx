import { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router'
import { toast } from 'sonner'
import { ArrowRight, Check, CircleAlert, FileText, LoaderCircle, PenLine, ShieldCheck, Upload } from 'lucide-react'
import Button from '../ui/Button.jsx'
import { loadResume } from '../../store/resumeSlice.js'
import { sampleResume } from '../../lib/sample.js'
import { cn } from '../../lib/cn.js'

const STAGES = ['Reading the PDF', 'Extracting text and links', 'Finding sections', 'Filling in your details']
const MAX_SIZE = 10 * 1024 * 1024
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const formatSize = (bytes) => (bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`)

function ParseProgress({ file, stage }) {
  return (
    <div className="w-full max-w-sm text-left">
      <div className="flex items-center gap-3 rounded-xl border border-ink/8 bg-card p-3">
        <span className="flex size-10 items-center justify-center rounded-lg bg-raised text-ink-2">
          <FileText className="size-[18px]" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink">{file?.name}</p>
          <p className="text-xs text-ink-3 tabular-nums">{file ? formatSize(file.size) : ''}</p>
        </div>
      </div>
      <div className="mt-6 h-1 overflow-hidden rounded-full bg-ink/8">
        <div
          className="h-full origin-left rounded-full bg-accent transition-transform duration-500"
          style={{ transform: `scaleX(${Math.max(0.04, stage / STAGES.length)})` }}
        />
      </div>
      <ul className="mt-6 space-y-3">
        {STAGES.map((label, i) => {
          const done = i < stage
          const active = i === stage
          return (
            <li key={label} className={cn('flex items-center gap-3 text-sm transition-colors', done || active ? 'text-ink' : 'text-ink-3')}>
              <span className="flex size-4 items-center justify-center">
                {done ? (
                  <Check className="size-4 text-ink-2" />
                ) : active ? (
                  <LoaderCircle className="size-4 animate-spin text-accent" />
                ) : (
                  <span className="size-1 rounded-full bg-ink/20" />
                )}
              </span>
              {label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function UploadStep() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const draft = useSelector((s) => s.resume.meta)
  const draftName = useSelector((s) => s.resume.data.basics.name)
  const inputRef = useRef(null)
  const [drag, setDrag] = useState(false)
  const [state, setState] = useState({ status: 'idle', file: null, stage: 0, error: '' })

  const loadSample = useCallback(() => {
    dispatch(loadResume({ data: sampleResume(), source: 'sample', fileName: 'sample-resume.pdf', rawText: '', sections: [] }))
    toast.success('Sample resume loaded', { description: 'You are editing Maya Chen’s details' })
    navigate('/build/review')
  }, [dispatch, navigate])

  useEffect(() => {
    if (params.get('sample') === '1') {
      setParams({}, { replace: true })
      loadSample()
    }
  }, [params, setParams, loadSample])

  async function handleFile(file) {
    if (!file || state.status === 'parsing') return
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name)
    if (!isPdf) {
      setState({ status: 'error', file, stage: 0, error: 'That file isn’t a PDF. Export your resume as a PDF and try again.' })
      return
    }
    if (file.size > MAX_SIZE) {
      setState({ status: 'error', file, stage: 0, error: 'That PDF is larger than 10 MB. Try exporting a smaller version.' })
      return
    }
    setState({ status: 'parsing', file, stage: 0, error: '' })
    const setStage = (stage) => setState((s) => ({ ...s, stage }))
    try {
      const parsing = import('../../lib/parser/index.js').then((m) => m.parsePdfFile(file))
      await wait(450)
      setStage(1)
      const result = await parsing
      await wait(400)
      setStage(2)
      await wait(400)
      setStage(3)
      await wait(350)
      if (!result.rawText.trim()) throw new Error('NO_TEXT')
      dispatch(
        loadResume({
          data: result.data,
          source: 'pdf',
          fileName: file.name,
          rawText: result.rawText,
          sections: result.sections,
          pages: result.pages,
        }),
      )
      setStage(4)
      const found = result.sections.filter((s) => s !== 'other').length
      toast.success('Resume read', {
        description: found ? `Found ${found} section${found === 1 ? '' : 's'} to review` : 'No clear sections found, so some fields need filling in',
      })
      await wait(300)
      navigate('/build/review')
    } catch (err) {
      console.error(err)
      setState({
        status: 'error',
        file,
        stage: 0,
        error:
          err.message === 'NO_TEXT'
            ? 'This PDF has no readable text. It may be a scanned image. Try a PDF exported from Word or Google Docs.'
            : err?.name === 'PasswordException'
              ? 'This PDF is password protected. Remove the password and try again.'
              : 'This PDF couldn’t be read. It may be damaged or in an unusual format.',
      })
    }
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDrag(false)
    handleFile(e.dataTransfer.files?.[0])
  }

  const parsing = state.status === 'parsing'

  return (
    <div className="mx-auto max-w-2xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16">
      <h1 className="font-display text-[32px] leading-[1.15] text-ink">Upload your resume</h1>
      <p className="mt-3 max-w-lg text-[15px] leading-6 text-ink-2">
        Portfoliify pulls your experience, projects, education and skills out of the PDF.
      </p>

      {draft.importedAt && !parsing && (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-ink/8 bg-card p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-raised text-ink-2">
              <PenLine className="size-[18px]" />
            </span>
            <div className="text-sm">
              <p className="font-medium text-ink">Draft in progress</p>
              <p className="text-ink-3">
                {draftName || 'Untitled'} · from {draft.fileName || 'manual entry'}
              </p>
            </div>
          </div>
          <Button size="sm" variant="secondary" to="/build/review">
            Continue editing <ArrowRight className="size-4" />
          </Button>
        </div>
      )}

      <div
        role="button"
        tabIndex={parsing ? -1 : 0}
        aria-label="Upload a PDF resume"
        aria-disabled={parsing}
        onClick={() => !parsing && inputRef.current?.click()}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && !parsing && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          if (!parsing) setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        className={cn(
          'mt-6 flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center transition-colors',
          drag ? 'border-accent bg-accent/4' : 'border-ink/20 bg-card',
          !parsing && !drag && 'cursor-pointer hover:border-ink/30 hover:bg-raised/40',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            handleFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        {parsing ? (
          <ParseProgress file={state.file} stage={state.stage} />
        ) : (
          <div className="flex flex-col items-center">
            <span className="flex size-10 items-center justify-center rounded-lg border border-ink/8 bg-raised text-ink-2">
              <Upload className="size-[18px]" />
            </span>
            <p className="mt-5 text-base font-medium text-ink">{drag ? 'Release to upload' : 'Drop your resume here'}</p>
            <p className="mt-1 text-sm text-ink-3">
              or <span className="text-ink underline decoration-ink/30 underline-offset-4">choose a file</span> · PDF up to 10 MB
            </p>
            {state.status === 'error' && (
              <div className="mt-6 flex max-w-md items-start gap-2 rounded-lg border border-negative/15 bg-negative/5 px-4 py-3 text-left text-sm text-negative">
                <CircleAlert className="mt-0.5 size-4 shrink-0" />
                {state.error}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink-2">
        <span>No resume handy?</span>
        <Button variant="secondary" size="sm" onClick={loadSample} disabled={parsing}>
          Try the sample resume
        </Button>
      </div>

      <ul className="mt-16 grid gap-6 border-t border-ink/8 pt-8 sm:grid-cols-3">
        {[
          [ShieldCheck, 'Read in this browser, never uploaded'],
          [FileText, 'Works with text-based PDFs, not scans'],
          [PenLine, 'Every field is editable on the next step'],
        ].map(([Icon, label]) => (
          <li key={label} className="flex gap-3 text-sm leading-5 text-ink-2">
            <Icon className="size-4 shrink-0 translate-y-0.5 text-ink-3" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
