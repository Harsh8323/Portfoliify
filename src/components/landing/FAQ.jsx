import { useState } from 'react'
import { motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import SectionHeader, { Container } from './SectionHeader.jsx'
import { ease } from '../../lib/motion.js'
import { cn } from '../../lib/cn.js'

const faqs = [
  ['Is Portfoliify free?', 'Yes. Upload, edit, preview and download as many times as you like. There are no accounts and no watermarks.'],
  [
    'Is my resume uploaded anywhere?',
    'No. The PDF is read with PDF.js in your browser and your edits are saved to this browser’s local storage only. Nothing is sent to a server.',
  ],
  [
    'Which files work best?',
    'Text-based PDFs exported from Word, Google Docs, Pages, Canva or LaTeX. Scanned images have no selectable text, so they can’t be read. You can still fill in your details by hand.',
  ],
  [
    'What if Portfoliify gets something wrong?',
    'Resumes come in every shape, so the review step lets you fix, add, remove and reorder anything before you choose a design. You can also see the raw text it extracted.',
  ],
  [
    'What do I get in the download?',
    'A React, Vite and Tailwind CSS v4 project with Motion animations and Lucide icons. Your content lives in src/data.js, so updating it later is one file.',
  ],
  [
    'How do I put it online?',
    'Run npm install and npm run build, then drop the dist folder on Netlify, or import the project on Vercel. The included README walks you through it.',
  ],
]

function Item({ id, q, a, open, onToggle }) {
  return (
    <div className="border-b border-ink/8 last:border-0">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-left"
          aria-expanded={open}
          aria-controls={`faq-${id}`}
        >
          <span className="text-[15px] leading-6 font-medium text-ink">{q}</span>
          <ChevronDown className={cn('size-4 shrink-0 text-ink-3 transition-transform duration-200', open && 'rotate-180')} />
        </button>
      </h3>
      {open && (
        <motion.p
          id={`faq-${id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease }}
          className="max-w-2xl pr-10 pb-5 text-[15px] leading-6 text-ink-2"
        >
          {a}
        </motion.p>
      )}
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="scroll-mt-16 border-t border-ink/8 py-24 lg:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionHeader title="Questions" body="Everything runs in your browser, so you can try it with the sample resume before you use your own." />
        <div className="rounded-2xl border border-ink/8 bg-card px-6">
          {faqs.map(([q, a], i) => (
            <Item key={q} id={i} q={q} a={a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </Container>
    </section>
  )
}
