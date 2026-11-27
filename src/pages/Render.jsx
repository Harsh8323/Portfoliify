import { useEffect, useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams } from 'react-router'
import { followExternalChanges } from '../store/index.js'
import { accentFor, getTemplate } from '../templates/registry.js'
import { sampleResume } from '../lib/sample.js'

/** Standalone page loaded inside preview iframes so templates get their own viewport. */
export default function Render() {
  const [params] = useSearchParams()
  const resume = useSelector((s) => s.resume)
  const builder = useSelector((s) => s.builder)
  const useSample = params.get('sample') === '1' || !resume.meta.importedAt
  const sample = useMemo(() => (useSample ? sampleResume() : null), [useSample])
  const template = getTemplate(params.get('t') || builder.templateId)
  const accent = params.get('accent')
    ? `#${params.get('accent')}`
    : params.get('sample') === '1'
      ? template.defaultAccent
      : accentFor(template.id, builder.accents)

  useEffect(() => followExternalChanges(), [])

  useEffect(() => {
    document.body.style.background = template.background
    document.documentElement.style.colorScheme = template.dark ? 'dark' : 'light'
    window.scrollTo(0, 0)
  }, [template])

  const Component = template.Component
  return <Component data={sample || resume.data} theme={{ accent }} />
}
