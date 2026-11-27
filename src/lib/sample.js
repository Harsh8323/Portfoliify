import { normalizeResume } from './schema.js'

export const sampleResume = () =>
  normalizeResume({
    basics: {
      name: 'Maya Chen',
      headline: 'Senior Product Engineer',
      email: 'maya.chen@hey.com',
      phone: '+1 (415) 555-0198',
      location: 'San Francisco, CA',
      website: 'https://mayachen.dev',
      summary:
        'Product engineer with 7+ years of experience building fast, accessible interfaces for developer tools and fintech. I care about the details people notice: motion, typography, performance budgets and design systems.',
      avatar: '',
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/mayachen' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/mayachen' },
      { label: 'X', url: 'https://x.com/mayabuilds' },
      { label: 'Website', url: 'https://mayachen.dev' },
    ],
    experience: [
      {
        role: 'Senior Product Engineer',
        company: 'Linear',
        location: 'Remote',
        start: 'Mar 2022',
        end: 'Present',
        bullets: [
          'Led the rebuild of the issue editor, cutting input latency by 60% and lifting weekly active editors by 18%.',
          'Designed and shipped the command menu used by 90% of daily users.',
          'Mentored four engineers and introduced a motion guideline adopted across the product.',
        ],
      },
      {
        role: 'Frontend Engineer',
        company: 'Stripe',
        location: 'San Francisco, CA',
        start: 'Jun 2019',
        end: 'Feb 2022',
        bullets: [
          'Built core components of the Stripe Dashboard design system, used by 40+ product teams.',
          'Owned the billing analytics redesign that reduced support tickets by 30%.',
        ],
      },
      {
        role: 'Software Engineer Intern',
        company: 'Figma',
        location: 'San Francisco, CA',
        start: 'May 2018',
        end: 'Aug 2018',
        bullets: ['Prototyped multiplayer cursors chat, which later shipped as part of FigJam.'],
      },
    ],
    education: [
      {
        school: 'University of California, Berkeley',
        degree: 'B.S. in Electrical Engineering & Computer Science',
        location: 'Berkeley, CA',
        start: '2015',
        end: '2019',
        details: 'GPA 3.9/4.0 · Teaching assistant for CS 61A',
      },
    ],
    projects: [
      {
        name: 'Glyph',
        description: 'An open-source icon editor for the browser with real-time collaboration and SVG optimisation built in.',
        tech: ['React', 'Canvas', 'Yjs', 'Rust/WASM'],
        url: 'https://github.com/mayachen/glyph',
      },
      {
        name: 'Tempo',
        description: 'A minimalist time tracker for focused work sessions. 12k monthly users and featured on Product Hunt.',
        tech: ['Next.js', 'Supabase', 'Tailwind CSS'],
        url: 'https://tempo.app',
      },
      {
        name: 'Motionkit',
        description: 'A tiny library of spring-based animation presets for React with zero runtime dependencies.',
        tech: ['TypeScript', 'React', 'Motion'],
        url: 'https://github.com/mayachen/motionkit',
      },
      {
        name: 'Ledger UI',
        description: 'A finance dashboard template with accessible data visualisations and keyboard-first navigation.',
        tech: ['React', 'D3', 'Radix UI'],
        url: '',
      },
    ],
    skills: [
      { category: 'Languages', items: ['TypeScript', 'JavaScript', 'Rust', 'Python', 'SQL'] },
      { category: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Motion', 'Redux', 'WebGL'] },
      { category: 'Tools', items: ['Figma', 'Node.js', 'PostgreSQL', 'Vercel', 'Playwright', 'Storybook'] },
    ],
    certifications: [
      { name: 'AWS Certified Developer (Associate)', issuer: 'Amazon Web Services', date: '2023' },
      { name: 'Web Accessibility Specialist', issuer: 'IAAP', date: '2021' },
    ],
  })
