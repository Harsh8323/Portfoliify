import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import Logo from '../components/ui/Logo.jsx'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found · Portfoliify'
  }, [])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center text-ink">
      <Logo />
      <p className="mt-12 font-display text-[72px] leading-none text-ink-3 tabular-nums">404</p>
      <p className="mt-4 text-[15px] text-ink-2">This page doesn’t exist</p>
      <Button to="/" className="mt-8">
        <ArrowLeft className="size-4" /> Back to home
      </Button>
    </div>
  )
}
