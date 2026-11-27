import SectionHeader, { Container } from './SectionHeader.jsx'

const steps = [
  ['Upload your resume', 'Drop in a PDF exported from Word, Google Docs, Canva or LaTeX. It is read in this browser tab.'],
  ['Check what Portfoliify found', 'Your contact details, roles, projects, education and skills land in editable fields. Fix anything that came out wrong.'],
  ['Pick a template', 'Choose one of four designs, set the accent color and preview it at desktop, tablet and phone widths.'],
  ['Download the code', 'You get a React, Vite and Tailwind CSS project. Run it locally or put it on Vercel or Netlify.'],
]

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-t border-ink/8 py-24 lg:py-32">
      <Container>
        <SectionHeader title="Four steps from PDF to site" body="No account to create and nothing to install. Your resume already has the content, Portfoliify gives it a layout." />
        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], i) => (
            <li key={title} className="border-t border-ink/12 pt-6">
              <p className="text-sm text-ink-3 tabular-nums">Step {i + 1}</p>
              <h3 className="mt-3 text-lg leading-6 font-medium text-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-ink-2">{body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
