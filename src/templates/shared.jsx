import { useState } from 'react'
import { motion } from 'motion/react'
import { Globe, Link as LinkIcon, Mail } from 'lucide-react'

export const has = (list) => Array.isArray(list) && list.length > 0

export function ensureUrl(url) {
  if (!url) return ''
  if (/^(https?:|mailto:|tel:)/i.test(url)) return url
  return `https://${url}`
}

export const prettyUrl = (url = '') => url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')

export function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '··'
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase()
}

export const firstName = (name = '') => name.trim().split(/\s+/)[0] || ''

export const dateRange = (start, end) => [start, end].filter(Boolean).join(' - ')

export const allSkills = (skills = []) => [...new Set(skills.flatMap((g) => g.items || []))]

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

/** Months since year 0 for dates like "Mar 2021", "March 2021", "03/2021", "2021-03" or "2021". */
function monthIndex(text = '', yearOnlyMonth = 0) {
  const s = `${text}`.toLowerCase()
  const year = Number((s.match(/(19|20)\d{2}/) || [])[0])
  if (!year) return null
  const named = MONTHS.findIndex((m) => new RegExp(`\\b${m}`).test(s))
  const numeric = s.match(/\b(0?[1-9]|1[0-2])\s*[/.-]\s*(19|20)\d{2}\b/) || s.match(/\b(19|20)\d{2}\s*[/.-]\s*(0?[1-9]|1[0-2])\b/)
  const month = named >= 0 ? named : numeric ? Number(numeric[0].match(/^(19|20)\d{2}/) ? numeric[2] : numeric[1]) - 1 : yearOnlyMonth
  return year * 12 + month
}

/** Whole years actually worked: overlapping roles count once and gaps between roles are left out. */
export function yearsOfExperience(experience = []) {
  const now = new Date()
  const today = now.getFullYear() * 12 + now.getMonth()
  const spans = experience
    .map((e) => {
      const start = monthIndex(e.start, 0)
      if (start === null) return null
      const end = isCurrent(e.end) ? today : (monthIndex(e.end, 11) ?? start)
      return [start, Math.min(Math.max(end, start), today)]
    })
    .filter(Boolean)
    .sort((a, b) => a[0] - b[0])
  let months = 0
  let last = -Infinity
  for (const [start, end] of spans) {
    const from = Math.max(start, last + 1)
    if (end >= from) months += end - from + 1
    last = Math.max(last, end)
  }
  return Math.floor(months / 12)
}

export function firstSentence(text = '') {
  const m = text.match(/^(.{20,180}?[.!?])(\s|$)/)
  return m ? m[1] : text.slice(0, 160)
}

const BRAND_PATHS = {
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
}

function brandKey(label = '', url = '') {
  const s = `${label} ${url}`.toLowerCase()
  if (s.includes('github')) return 'github'
  if (s.includes('linkedin')) return 'linkedin'
  if (/\b(twitter|x\.com)\b|^x\s/.test(s) || label.trim().toLowerCase() === 'x') return 'x'
  if (s.includes('mailto:') || s.includes('email')) return 'mail'
  if (label.toLowerCase() === 'website' || s.includes('portfolio')) return 'globe'
  return 'link'
}

export function SocialIcon({ label, url, className = 'size-4' }) {
  const key = brandKey(label, url)
  if (BRAND_PATHS[key]) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d={BRAND_PATHS[key]} />
      </svg>
    )
  }
  if (key === 'mail') return <Mail className={className} strokeWidth={1.5} aria-hidden="true" />
  if (key === 'globe') return <Globe className={className} strokeWidth={1.5} aria-hidden="true" />
  return <LinkIcon className={className} strokeWidth={1.5} aria-hidden="true" />
}

export const isCurrent = (end = '') => /present|current|now|today/i.test(end)

export function useCopy(value, ms = 1800) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), ms)
    } catch {
      window.location.href = `mailto:${value}`
    }
  }
  return [copied, copy]
}

export function figures({ experience = [], projects = [], skills = [] }) {
  const years = yearsOfExperience(experience)
  const tech = allSkills(skills).length
  return [
    years > 0 && { value: `${years}+`, label: years === 1 ? 'Year of experience' : 'Years of experience' },
    experience.length > 0 && { value: experience.length, label: experience.length === 1 ? 'Role' : 'Roles' },
    projects.length > 0 && { value: projects.length, label: projects.length === 1 ? 'Project' : 'Projects' },
    tech > 0 && { value: tech, label: tech === 1 ? 'Technology' : 'Technologies' },
  ].filter(Boolean)
}
export const EASE = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 8, className, as = 'div' }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.4, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

export function Avatar({ src, name, className = '', fallbackClassName = '' }) {
  if (src) return <img src={src} alt={name} className={`object-cover ${className}`} />
  return (
    <div className={`flex items-center justify-center font-medium ${className} ${fallbackClassName}`} aria-hidden="true">
      {initials(name)}
    </div>
  )
}
