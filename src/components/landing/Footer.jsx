import { Link } from 'react-router'
import Logo from '../ui/Logo.jsx'
import { Container } from './SectionHeader.jsx'

const cols = [
  ['Product', [['How it works', '#how'], ['Templates', '#templates'], ['Features', '#features'], ['FAQ', '#faq']]],
  ['Get started', [['Upload a resume', '/build/upload'], ['Try the sample', '/build/upload?sample=1']]],
]

export default function Footer() {
  return (
    <footer className="border-t border-ink/8">
      <Container className="flex flex-col gap-12 py-16 md:flex-row md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-6 text-ink-2">Turns a PDF resume into a portfolio site you download and own.</p>
        </div>
        <div className="flex gap-16">
          {cols.map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-medium text-ink">{title}</p>
              <ul className="mt-4 space-y-3">
                {links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith('#') ? (
                      <a href={href} className="text-sm text-ink-2 transition-colors hover:text-ink">
                        {label}
                      </a>
                    ) : (
                      <Link to={href} className="text-sm text-ink-2 transition-colors hover:text-ink">
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
      <div className="border-t border-ink/8">
        <Container className="flex flex-wrap items-center justify-between gap-2 py-6 text-sm text-ink-3">
          <p>© {new Date().getFullYear()} Portfoliify</p>
          <p>Resume parsing runs in your browser</p>
        </Container>
      </div>
    </footer>
  )
}
