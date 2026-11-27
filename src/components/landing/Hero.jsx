import { motion } from 'motion/react'
import Button from '../ui/Button.jsx'
import { Container } from './SectionHeader.jsx'
import HeroDemo from '../../stage/hero/HeroDemo.jsx'
import { rise } from '../../lib/motion.js'

export default function Hero() {
  return (
    <section className="overflow-hidden pt-16">
      <Container>
        <motion.div {...rise(0)} className="grid gap-8 pt-16 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-24">
          <h1 className="font-display text-[40px] leading-[1.06] tracking-[-0.02em] text-balance text-ink sm:text-[56px] lg:col-span-7 lg:text-[64px] lg:tracking-[-0.03em]">
            Turn your PDF resume into a portfolio site you own
          </h1>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-lg leading-7 text-pretty text-ink-2">
              Portfoliify reads your resume in the browser, lets you fix what it found, and hands you a React project to host anywhere. No account,
              and the PDF never leaves your device.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/build" variant="accent" size="lg">
                Upload your resume
              </Button>
              <Button href="#templates" variant="secondary" size="lg">
                See the templates
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div {...rise(0.08)} id="hero-demo" className="relative mt-12 lg:mt-16" aria-label="Portfoliify reading a resume PDF, applying the Aurora template and downloading the site" role="img">
          <HeroDemo />
        </motion.div>
      </Container>
    </section>
  )
}
