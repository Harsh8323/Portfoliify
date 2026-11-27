import { Globe, Lock, Monitor, PenLine, ScanText } from 'lucide-react'
import SectionHeader, { Container } from './SectionHeader.jsx'

const features = [
  [ScanText, 'Reads the structure of your resume', 'Headings, dates, bullet points and links are mapped to experience, projects, education and skills.'],
  [Lock, 'Stays on your device', 'The PDF is parsed with PDF.js in this tab. Edits are saved in this browser’s local storage, not on a server.'],
  [PenLine, 'Every field is editable', 'Fix, add, remove and reorder roles, projects, bullet points and skill groups before you pick a design.'],
  [Monitor, 'Preview at every width', 'See the site at desktop, tablet and phone sizes with your own details before you download it.'],
  [Globe, 'Host it anywhere', 'The build is a static site, so it runs on Vercel, Netlify, Cloudflare Pages or GitHub Pages.'],
]

function Code() {
  const s = (v) => <span className="text-accent-light">{v}</span>
  return (
    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-bone-2">
      <code>
        <span className="text-bone-3">{'// src/data.js · your content, in one file'}</span>
        {'\n'}export const theme = {'{'} accent: {s("'#5fc9a0'")} {'}'}
        {'\n\n'}const data = {'{'}
        {'\n'}  basics: {'{'}
        {'\n'}    name: {s("'Maya Chen'")},
        {'\n'}    headline: {s("'Senior Product Engineer'")},
        {'\n'}    location: {s("'San Francisco, CA'")},
        {'\n'}  {'}'},
        {'\n'}  experience: [<span className="text-bone-3">/* 3 roles */</span>],
        {'\n'}  projects: [<span className="text-bone-3">/* 4 projects */</span>],
        {'\n'}{'}'}
      </code>
    </pre>
  )
}

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 border-t border-ink/8 py-24 lg:py-32">
      <Container>
        <SectionHeader title="What Portfoliify takes care of" body="The slow parts of making a portfolio, done in your browser so you can spend the time on what you write." />
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_520px] lg:gap-16">
          <ul className="divide-y divide-ink/8 border-y border-ink/8">
            {features.map(([Icon, title, body]) => (
              <li key={title} className="flex gap-4 py-5">
                <Icon className="mt-0.5 size-[18px] shrink-0 text-ink-3" />
                <div>
                  <h3 className="text-[15px] leading-6 font-medium text-ink">{title}</h3>
                  <p className="mt-1 text-[15px] leading-6 text-ink-2">{body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="min-w-0 self-start lg:sticky lg:top-24">
            <h3 className="text-[15px] font-medium text-ink">Real source code you own</h3>
            <p className="mt-1 text-[15px] leading-6 text-ink-2">
              Not a hosted page builder. The download is a React, Vite and Tailwind CSS v4 project with your content in a single data file.
            </p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-ink/10 bg-night">
              <div className="flex h-10 items-center border-b border-bone/8 px-5 font-mono text-xs text-bone-3">src/data.js</div>
              <Code />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
