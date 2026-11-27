import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import Logo from '../ui/Logo.jsx'
import Button from '../ui/Button.jsx'
import { ease } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

const links = [
  ['How it works', '#how'],
  ['Templates', '#templates'],
  ['Features', '#features'],
  ['FAQ', '#faq'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200',
        scrolled || open ? 'border-ink/8 bg-paper/90 backdrop-blur-md' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm text-ink-2 transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button to="/build" size="sm">
            Upload resume
          </Button>
        </div>
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-ink/5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease }}
            className="border-t border-ink/8 bg-paper md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="flex h-11 items-center rounded-lg px-3 text-[15px] text-ink-2 hover:bg-ink/5 hover:text-ink">
                  {label}
                </a>
              ))}
              <Button to="/build" className="mt-2">
                Upload resume
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
