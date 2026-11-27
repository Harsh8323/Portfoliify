import { uid } from './id.js'

export const SECTIONS = ['links', 'experience', 'education', 'projects', 'skills', 'certifications']

export const emptyResume = () => ({
  basics: {
    name: '',
    headline: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
    avatar: '',
  },
  links: [],
  experience: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
})

export const factories = {
  links: (v = {}) => ({ id: uid('lnk'), label: '', url: '', ...v }),
  experience: (v = {}) => ({
    id: uid('exp'),
    role: '',
    company: '',
    location: '',
    start: '',
    end: '',
    bullets: [],
    ...v,
  }),
  education: (v = {}) => ({
    id: uid('edu'),
    school: '',
    degree: '',
    location: '',
    start: '',
    end: '',
    details: '',
    ...v,
  }),
  projects: (v = {}) => ({ id: uid('prj'), name: '', description: '', tech: [], url: '', ...v }),
  skills: (v = {}) => ({ id: uid('skl'), category: '', items: [], ...v }),
  certifications: (v = {}) => ({ id: uid('crt'), name: '', issuer: '', date: '', ...v }),
}

const END_WORD = /^(present|now|current|today|ongoing)\b/i

/**
 * Em and en dashes read as machine-written in a portfolio, so they become what
 * a person would type: a hyphen in a range (2019–2022, May 2021 – Present),
 * a comma where the dash joins two clauses.
 */
export function plainDashes(text) {
  if (typeof text !== 'string' || !/[\u2013\u2014\u2015]/.test(text)) return text
  return text
    .replace(/(\d)\s*[\u2013\u2014\u2015]\s*(?=\d)/g, '$1-')
    .replace(/(\d)\s*[\u2013\u2014\u2015]\s*(?=\p{L})/gu, (m, d, i, s) => (END_WORD.test(s.slice(i + m.length)) ? `${d} - ` : `${d}, `))
    .replace(/^\s*[\u2013\u2014\u2015]+\s*|\s*[\u2013\u2014\u2015]+\s*$/g, '')
    .replace(/\s*[\u2013\u2014\u2015]+\s*/g, ', ')
    .replace(/,\s*([.,;:!?)])/g, '$1')
}

const RAW_KEYS = new Set(['id', 'url', 'avatar', 'website', 'email'])

export function cleanStrings(value, key) {
  if (RAW_KEYS.has(key)) return value
  if (typeof value === 'string') return plainDashes(value)
  if (Array.isArray(value)) return value.map((v) => cleanStrings(v))
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cleanStrings(v, k)]))
  return value
}

/** Fills missing keys and ids so persisted or parsed data always matches the schema. */
export function normalizeResume(input) {
  const base = emptyResume()
  if (!input || typeof input !== 'object') return base
  input = cleanStrings(input)
  const out = { ...base, basics: { ...base.basics, ...(input.basics || {}) } }
  for (const key of SECTIONS) {
    const list = Array.isArray(input[key]) ? input[key] : []
    out[key] = list.map((item) => factories[key]({ ...item, id: item.id || undefined }))
    out[key].forEach((item) => {
      if (!item.id) item.id = uid(key.slice(0, 3))
    })
  }
  return out
}

export function countFilled(data) {
  return {
    links: data.links.length,
    experience: data.experience.length,
    education: data.education.length,
    projects: data.projects.length,
    skills: data.skills.reduce((n, g) => n + g.items.length, 0),
    certifications: data.certifications.length,
  }
}
