import { useEffect } from 'react'
import Navbar from '../components/landing/Navbar.jsx'
import Hero from '../components/landing/Hero.jsx'
import HowItWorks from '../components/landing/HowItWorks.jsx'
import TemplatesShowcase from '../components/landing/TemplatesShowcase.jsx'
import Features from '../components/landing/Features.jsx'
import FAQ from '../components/landing/FAQ.jsx'
import CTA from '../components/landing/CTA.jsx'
import Footer from '../components/landing/Footer.jsx'

export default function Landing() {
  useEffect(() => {
    document.title = 'Portfoliify · Turn your PDF resume into a portfolio site'
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = ''
    }
  }, [])

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <TemplatesShowcase />
        <Features />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
