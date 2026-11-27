import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, FileCode2, FileText, Folder, Image, Terminal } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Mark from '../ui/Mark.jsx'
import ScaledFrame from '../preview/ScaledFrame.jsx'
import { previewUrl } from '../../lib/preview.js'
import { getTemplate, accentFor } from '../../templates/registry.js'
import { markExported } from '../../store/builderSlice.js'
import { buildPortfolioZip, saveBlob, slugify } from '../../lib/exporter.js'
import { cn } from '../../lib/cn.js'

function CopyLine({ cmd }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="group flex h-9 items-center justify-between gap-3 rounded-lg pr-1 pl-3 hover:bg-bone/4">
      <code className="truncate font-mono text-[13px] text-bone">
        <span className="text-bone-3 select-none">$ </span>
        {cmd}
      </code>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(cmd)
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        }}
        className="flex size-7 shrink-0 items-center justify-center rounded text-bone-3 transition-opacity hover:text-bone [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100"
        aria-label={`Copy ${cmd}`}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </button>
    </div>
  )
}

const formatSize = (b) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`)

const HOSTS = [
  ['Vercel', 'Push the folder to GitHub, then import it at vercel.com/new', 'https://vercel.com/new'],
  ['Netlify', 'Run npm run build and drop the dist folder onto Netlify Drop', 'https://app.netlify.com/drop'],
  ['Cloudflare Pages', 'Connect the repo. Build command npm run build, output dist', 'https://pages.cloudflare.com'],
]

export default function ExportStep() {
  const dispatch = useDispatch()
  const data = useSelector((s) => s.resume.data)
  const { templateId, accents } = useSelector((s) => s.builder)
  const template = getTemplate(templateId)
  const accent = accentFor(templateId, accents)
  const slug = `${slugify(data.basics.name)}-portfolio`
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)

  useEffect(() => {
    document.title = 'Your portfolio is ready · Portfoliify'
  }, [])

  const download = async () => {
    setStatus('building')
    try {
      const zip = await buildPortfolioZip({ data, templateId, accent })
      saveBlob(zip.blob, zip.fileName)
      setResult({ size: zip.blob.size, fileName: zip.fileName })
      setStatus('done')
      dispatch(markExported())
      toast.success('Download started', { description: `${zip.fileName} · ${formatSize(zip.blob.size)}` })
    } catch (err) {
      console.error(err)
      setStatus('idle')
      toast.error('The zip couldn’t be built', { description: 'Try again, or reload the page if it keeps failing' })
    }
  }

  const tree = [
    [Folder, `${slug}/`, 0],
    [FileText, 'README.md', 1],
    [FileCode2, 'index.html', 1],
    [FileCode2, 'package.json', 1],
    [FileCode2, 'vite.config.js', 1],
    [Folder, 'public/', 1],
    [Image, data.basics.avatar ? 'favicon.svg, avatar.jpg' : 'favicon.svg', 2],
    [Folder, 'src/', 1],
    [FileCode2, 'App.jsx, main.jsx, index.css', 2],
    [FileCode2, 'data.js', 2, true],
    [Folder, `templates/${template.id}/index.jsx`, 2],
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-24 sm:px-6 sm:pt-12">
      <h1 className="font-display text-[32px] leading-[1.15] text-ink">Your portfolio is ready</h1>
      <p className="mt-3 max-w-xl text-[15px] leading-6 text-ink-2">
        Download a React, Vite and Tailwind CSS project with your details built in. Run it locally, change anything, and host it wherever you like.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-ink/8 bg-card">
          <ScaledFrame src={previewUrl()} width={1280} title="Final preview" className="aspect-[16/9] w-full border-b border-ink/8" style={{ background: template.background }} />
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium text-ink">{data.basics.name || 'Untitled'}</span>
              <span className="text-ink-3">/</span>
              <span className="inline-flex items-center gap-1.5 text-ink-2">
                <span className="size-2 rounded-full" style={{ background: accent }} /> {template.name}
              </span>
            </div>
            <Button variant="accent" size="lg" className="mt-5 w-full" onClick={download} loading={status === 'building'}>
              {status === 'building' ? (
                'Packaging your site'
              ) : (
                <>
                  <Download className="size-4" /> {status === 'done' ? 'Download again' : 'Download source code (.zip)'}
                </>
              )}
            </Button>
            <div className="mt-3 flex min-h-7 items-center justify-between gap-3">
              <Button variant="ghost" size="xs" to="/build/design" className="-ml-2.5">
                <ArrowLeft className="size-4" /> Change design
              </Button>
              {result && (
                <span className="flex items-center gap-1.5 text-xs text-ink-3 tabular-nums">
                  <Check className="size-4 text-positive" /> {result.fileName} · {formatSize(result.size)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-ink/8 bg-card p-5 sm:p-6">
          <p className="text-sm font-medium text-ink">What’s inside</p>
          <ul className="mt-4 space-y-2 font-mono text-[13px] leading-5">
            {tree.map(([Icon, label, depth, highlight]) => (
              <li key={label} className="flex items-center gap-2" style={{ paddingLeft: depth * 20 }}>
                <Icon className={cn('size-4 shrink-0', highlight ? 'text-ink' : 'text-ink-3')} />
                <span className={highlight ? 'text-ink' : 'text-ink-2'}>{label}</span>
                {highlight && <Mark className="ml-1 font-sans">your content</Mark>}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-ink/8 pt-4 text-xs leading-5 text-ink-3">React 19 · Vite · Tailwind CSS v4 · Motion · Lucide</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-night">
          <div className="flex h-12 items-center gap-2 border-b border-bone/8 px-5 text-sm text-bone-2">
            <Terminal className="size-4 text-bone-3" /> Run it locally
          </div>
          <div className="p-2">
            <CopyLine cmd={`unzip ${slug}.zip`} />
            <CopyLine cmd={`cd ${slug}`} />
            <CopyLine cmd="npm install" />
            <CopyLine cmd="npm run dev" />
          </div>
          <p className="border-t border-bone/8 px-5 py-3 text-xs leading-5 text-bone-3">
            Needs Node.js 20 or newer. Edit <span className="font-mono text-bone-2">src/data.js</span> to update your content any time.
          </p>
        </div>

        <div className="rounded-2xl border border-ink/8 bg-card p-5 sm:p-6">
          <p className="text-sm font-medium text-ink">Put it online for free</p>
          <ul className="mt-4 space-y-2">
            {HOSTS.map(([name, body, href]) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-ink/8 px-4 py-3 transition-colors hover:border-ink/16 hover:bg-raised/50"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-ink">{name}</span>
                    <span className="mt-0.5 block text-[13px] text-ink-3">{body}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
