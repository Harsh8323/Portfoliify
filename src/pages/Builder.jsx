import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useNavigate, useParams } from 'react-router'
import { motion } from 'motion/react'
import { Check, RotateCcw } from 'lucide-react'
import Logo from '../components/ui/Logo.jsx'
import Button from '../components/ui/Button.jsx'
import Modal from '../components/ui/Modal.jsx'
import UploadStep from '../components/builder/UploadStep.jsx'
import ReviewStep from '../components/builder/review/ReviewStep.jsx'
import DesignStep from '../components/builder/DesignStep.jsx'
import ExportStep from '../components/builder/ExportStep.jsx'
import { resetResume } from '../store/resumeSlice.js'
import { resetBuilder } from '../store/builderSlice.js'
import { rise } from '../lib/motion.js'
import { cn } from '../lib/cn.js'

export const STEPS = [
  { id: 'upload', label: 'Upload', title: 'Upload' },
  { id: 'review', label: 'Review', title: 'Review details' },
  { id: 'design', label: 'Design', title: 'Choose a design' },
  { id: 'export', label: 'Export', title: 'Download' },
]

const VIEWS = { upload: UploadStep, review: ReviewStep, design: DesignStep, export: ExportStep }

function Stepper({ current, hasData }) {
  const navigate = useNavigate()
  return (
    <ol className="flex items-center gap-2" aria-label="Steps">
      {STEPS.map((s, i) => {
        const done = i < current
        const active = i === current
        const reachable = i === 0 || hasData
        return (
          <li key={s.id} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="h-px w-4 bg-ink/12 sm:w-8" />}
            <button
              type="button"
              disabled={!reachable}
              aria-current={active ? 'step' : undefined}
              onClick={() => navigate(`/build/${s.id}`)}
              className={cn(
                'flex h-8 items-center gap-2 rounded-full pl-1.5 text-sm transition-colors',
                active ? 'pr-2.5' : 'pr-1.5 sm:pr-2.5',
                active ? 'font-medium text-ink' : 'text-ink-2 hover:bg-ink/5 hover:text-ink',
                !reachable && 'cursor-not-allowed text-ink-3 hover:bg-transparent hover:text-ink-3',
              )}
            >
              <span
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center rounded-full text-xs tabular-nums',
                  active && 'bg-accent text-white',
                  done && 'bg-ink/8 text-ink',
                  !active && !done && 'border border-ink/16 text-ink-3',
                )}
              >
                {done ? <Check className="size-3" strokeWidth={2} /> : <span className="[text-box:trim-both_cap_alphabetic]">{i + 1}</span>}
              </span>
              <span className={cn('hidden sm:inline', active && 'inline')}>{s.label}</span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

export default function Builder() {
  const { step } = useParams()
  const hasData = useSelector((s) => !!s.resume.meta.importedAt)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [confirmReset, setConfirmReset] = useState(false)
  const index = STEPS.findIndex((s) => s.id === step)

  useEffect(() => {
    if (index >= 0) document.title = `${STEPS[index].title} · Portfoliify`
    window.scrollTo(0, 0)
  }, [index])

  if (index < 0) return <Navigate to="/build/upload" replace />
  if (index > 0 && !hasData) return <Navigate to="/build/upload" replace />

  const View = VIEWS[step]

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-40 border-b border-ink/8 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center">
            <Logo compact />
          </div>
          <Stepper current={index} hasData={hasData} />
          <div className="flex flex-1 justify-end">
            {hasData && (
              <Button variant="ghost" size="sm" onClick={() => setConfirmReset(true)} aria-label="Start over">
                <RotateCcw className="size-4" />
                <span className="hidden md:inline">Start over</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      <motion.div key={step} {...rise(0)}>
        <View />
      </motion.div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Start over?"
        description="This clears your imported resume, edits and design choices from this browser."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={() => {
                dispatch(resetResume())
                dispatch(resetBuilder())
                setConfirmReset(false)
                navigate('/build/upload')
              }}
            >
              Clear everything
            </Button>
          </>
        }
      />
    </div>
  )
}
