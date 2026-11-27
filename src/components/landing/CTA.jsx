import Button from '../ui/Button.jsx'
import { Container } from './SectionHeader.jsx'

export default function CTA() {
  return (
    <section className="pb-24 lg:pb-32">
      <Container>
        <div className="grid gap-8 rounded-[20px] bg-night px-8 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-[32px] leading-[1.1] text-balance text-bone sm:text-[40px] sm:tracking-[-0.02em]">
              Your resume is already most of a portfolio
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-7 text-bone-2">
              Upload the PDF, check what Portfoliify found and download the site. It runs in this browser and needs no account.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <Button to="/build" variant="accent" size="lg">
              Upload your resume
            </Button>
            <Button to="/build/upload?sample=1" variant="on-dark" size="lg">
              Try the sample
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
