import { emptyResume, factories } from '../schema.js'

/* ------------------------------------------------------------------ */
/* Section headings                                                    */
/* ------------------------------------------------------------------ */

const SECTION_ALIASES = {
  summary: [
    'summary', 'professional summary', 'profile', 'about', 'about me', 'objective', 'career objective',
    'professional profile', 'overview', 'personal statement', 'career summary', 'executive summary',
    'profile summary', 'introduction', 'personal profile', 'professional overview',
  ],
  experience: [
    'experience', 'work experience', 'professional experience', 'employment', 'employment history',
    'work history', 'career history', 'internships', 'internship', 'internship experience',
    'relevant experience', 'experience and internships', 'work and experience', 'professional background',
    'industry experience', 'career experience', 'job experience', 'professional history', 'positions',
    'experiences', 'technical experience', 'freelance experience',
  ],
  education: [
    'education', 'academic background', 'academics', 'education and training', 'qualifications',
    'academic qualifications', 'educational qualifications', 'educational background', 'academic history',
    'education history', 'academic details', 'scholastic profile', 'academic profile',
  ],
  projects: [
    'projects', 'personal projects', 'academic projects', 'key projects', 'side projects', 'selected projects',
    'project experience', 'notable projects', 'technical projects', 'project', 'project work', 'open source',
    'open source contributions', 'portfolio', 'featured projects', 'relevant projects', 'major projects',
  ],
  skills: [
    'skills', 'technical skills', 'core competencies', 'key skills', 'technologies', 'tech stack',
    'skills and tools', 'tools', 'expertise', 'competencies', 'skill set', 'skillset', 'technical expertise',
    'areas of expertise', 'tools and technologies', 'technical proficiencies', 'core skills', 'professional skills',
    'skills and expertise', 'technical summary', 'skills summary', 'relevant skills', 'skills and technologies',
    'programming languages', 'technical stack', 'skills and abilities', 'technologies and tools',
  ],
  certifications: [
    'certifications', 'certificates', 'certification', 'licenses and certifications', 'licenses and certificates',
    'awards', 'honors', 'honors and awards', 'awards and honors', 'achievements', 'accomplishments',
    'awards and achievements', 'achievements and awards', 'certifications and awards', 'awards and certifications',
    'achievements and certifications', 'certifications and achievements', 'courses and certifications',
    'certifications and courses', 'licenses', 'recognition', 'awards and recognition', 'key achievements',
    'honours and awards', 'honours', 'scholarships', 'scholarships and awards',
  ],
  other: [
    'languages', 'interests', 'hobbies', 'hobbies and interests', 'references', 'volunteer', 'volunteering',
    'volunteer experience', 'publications', 'activities', 'extracurricular activities', 'extracurriculars',
    'extra curricular activities', 'leadership', 'leadership experience', 'positions of responsibility',
    'personal details', 'personal information', 'declaration', 'additional information', 'coursework',
    'relevant coursework', 'research', 'research experience', 'conferences', 'talks', 'patents', 'memberships',
    'professional affiliations', 'affiliations', 'contact', 'contact information', 'strengths', 'soft skills',
  ],
}

const ALIAS_MAP = new Map()
for (const [section, aliases] of Object.entries(SECTION_ALIASES)) {
  for (const a of aliases) ALIAS_MAP.set(normalizeHeading(a), section)
}

function normalizeHeading(text) {
  let t = text.replace(/\t/g, ' ').trim()
  // "E X P E R I E N C E" -> "EXPERIENCE"
  if (/^(?:\S\s){3,}\S$/.test(t)) t = t.replace(/\s/g, '')
  return t
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function headingSection(line, bodySize) {
  const raw = line.text.trim()
  if (raw.length > 48 || raw.length < 3) return null
  const norm = normalizeHeading(raw)
  if (!norm) return null
  if (ALIAS_MAP.has(norm)) {
    // "Projects" inside a sentence is not a heading; headings are short and usually end without punctuation.
    if (/[.,;]$/.test(raw)) return null
    return ALIAS_MAP.get(norm)
  }
  const letters = raw.replace(/[^A-Za-z]/g, '')
  const isCaps = letters.length > 2 && letters === letters.toUpperCase()
  const emphasized = isCaps || line.bold || line.size > bodySize * 1.12
  if (!emphasized) return null
  const words = norm.split(' ')
  if (words.length > 5) return null
  for (let n = Math.min(words.length, 4); n >= 1; n--) {
    const head = words.slice(0, n).join(' ')
    if (head.length >= 5 && ALIAS_MAP.has(head) && words.length - n <= 2) return ALIAS_MAP.get(head)
  }
  return null
}

/* ------------------------------------------------------------------ */
/* Token helpers                                                       */
/* ------------------------------------------------------------------ */

const MONTHS =
  'jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?'
const SEASONS = 'spring|summer|fall|autumn|winter'
const DATE = `(?:(?:${MONTHS}|${SEASONS})\\.?\\s*,?\\s*'?(?:19|20)?\\d{2}\\b|\\b\\d{1,2}\\s*[/.]\\s*(?:19|20)\\d{2}\\b|\\b(?:19|20)\\d{2}\\b)`
const END = `(?:${DATE}|present\\b|current(?:ly)?\\b|now\\b|ongoing\\b|today\\b|till date\\b|to date\\b|date\\b)`
const RANGE_RE = new RegExp(`\\(?\\b(${DATE})\\s*(?:-|–|—|−|to\\b|until\\b|till\\b|~|→)\\s*(${END})\\)?`, 'i')
const SINGLE_RE = new RegExp(`\\(?(?:expected|graduat(?:ed|ion|ing)|since|issued|completed|class of)?\\s*:?\\s*\\b(${DATE})\\)?`, 'i')

const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/
const PHONE_RE = /(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?)?\d[\d\s.-]{6,}\d/
const URL_RE =
  /\b((?:https?:\/\/)?(?:www\.)?[a-z0-9][a-z0-9-]*(?:\.[a-z0-9-]+)*\.(?:com|io|dev|me|net|org|co|in|app|tech|ai|xyz|site|page|design|us|uk|ca|de|so|ly|sh|link|blog|codes|works|studio|info|art|space|website|online|pro|fr|eu|au)(?:\/[^\s|,)\]]*)?)/gi
const BULLET_RE = /^\s*(?:[•●▪◦‣∙○■□➢➤►▶✓✔❖◆◇➔→✦★–—*]|[-](?=\s)|\u2023|\u2043|\u25aa|\u25cf|\u25e6)\s*/

const ROLE_RE =
  /\b(engineer(?:ing)?|developer|manager|intern(?:ship)?|designer|analyst|lead|consultant|scientist|architect|specialist|director|assistant|associate|officer|coordinator|head|founder|co-?founder|president|researcher|research|teacher|administrator|programmer|technician|executive|representative|strategist|editor|writer|marketer|accountant|advisor|adviser|trainee|fellow|instructor|tutor|cto|ceo|cfo|coo|vp|sde|swe|devops|sre|owner|freelancer?|contractor|staff|principal|senior|junior|sr\.?|jr\.?|member|volunteer|ambassador|mentor|professor|lecturer|nurse|artist|photographer|apprentice|supervisor|chief|partner|product owner|scrum master)\b/i
const SCHOOL_RE =
  /(universit|college|institut|school|academy|polytechnic|\biit\b|\bnit\b|\biiit\b|\bbits\b|\bmit\b|campus|conservatory|vidyalaya|vidyapeeth|vidyapith|\bucla\b|\bnyu\b|\buc\s|\bcmu\b|\bepfl\b|\beth\b|faculty of)/i
const DEGREE_RE =
  /(\bbachelor|\bmaster|\bdoctor|\bph\.?\s?d\b|\bb\.?\s?(?:s|sc|a|e|tech|com|des|arch|ba|ca)\b\.?|\bm\.?\s?(?:s|sc|a|e|tech|com|des|ba|ca|phil)\b\.?|\bmba\b|\bdiploma\b|\bassociate(?:'s)? (?:degree|of)|\bhigh school\b|\bsecondary\b|\bhsc\b|\bssc\b|\bcbse\b|\bicse\b|\bcertificate\b|\bdegree\b|\bmajor\b|\ba-?levels?\b|\bgcse\b|\bclass (?:x|xii|10|12)\b|\b1[02]th\b|\bintermediate\b|\bmatriculation\b|\bb\.?eng\b|\bm\.?eng\b)/i
const GPA_RE = /(?:\b(?:c?gpa|cpi|grade|percentage|score|marks|aggregate)\b\s*[:\-–]?\s*[\d.]+(?:\s*\/\s*[\d.]+)?\s*%?|\b\d{2}(?:\.\d+)?\s*%|\b[\d.]+\s*\/\s*(?:4|5|10)(?:\.0+)?\b)/i

const SEP_RE = /\s*(?:\t|\s\|\s|\||•|·|◦|▪|●|\s[–—]\s|\s-\s|\s{2,})\s*/

const LINK_LABELS = [
  [/linkedin\./i, 'LinkedIn'],
  [/github\./i, 'GitHub'],
  [/gitlab\./i, 'GitLab'],
  [/(?:twitter|x)\.com/i, 'X'],
  [/dribbble\./i, 'Dribbble'],
  [/behance\./i, 'Behance'],
  [/medium\./i, 'Medium'],
  [/stackoverflow\./i, 'Stack Overflow'],
  [/leetcode\./i, 'LeetCode'],
  [/youtube\.|youtu\.be/i, 'YouTube'],
  [/instagram\./i, 'Instagram'],
  [/kaggle\./i, 'Kaggle'],
  [/codepen\./i, 'CodePen'],
  [/hashnode\.|dev\.to/i, 'Blog'],
]

const clean = (s) =>
  (s || '')
    .replace(/\t/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^[\s,;:|·•–—-]+|[\s,;:|·•–—-]+$/g, '')
    .trim()

const stripBullet = (s) => s.replace(BULLET_RE, '').trim()
const isBullet = (line) => BULLET_RE.test(line.text)

function titleCaseIfCaps(s) {
  const letters = s.replace(/[^A-Za-z]/g, '')
  if (letters.length < 2 || letters !== letters.toUpperCase()) return s
  return s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase())
}

function formatDate(s) {
  if (!s) return ''
  let t = clean(s.replace(/[()]/g, ''))
  if (/^(present|current(ly)?|now|ongoing|today|till date|to date|date)$/i.test(t)) return 'Present'
  t = t.replace(/^'(\d{2})$/, '20$1')
  return t
    .replace(/\b([a-z])([a-z]*)/gi, (m, a, b) => a.toUpperCase() + b.toLowerCase())
    .replace(/\s*,\s*/, ' ')
    .replace(/(\D)\.?\s*'(\d{2})$/, '$1 20$2')
}

export function findDates(text) {
  const range = text.match(RANGE_RE)
  if (range) {
    return { start: formatDate(range[1]), end: formatDate(range[2]), match: range[0], range: true }
  }
  const single = text.match(SINGLE_RE)
  if (single && single[1]) {
    return { start: '', end: formatDate(single[1]), match: single[0], range: false }
  }
  return null
}

function isLocation(s) {
  const t = clean(s.replace(/[()]/g, ''))
  if (!t || t.length > 45) return false
  if (/^(remote|hybrid|on-?site|worldwide|anywhere)$/i.test(t)) return true
  if (/\d|@|https?:/.test(t)) return false
  if (ROLE_RE.test(t) || SCHOOL_RE.test(t) || DEGREE_RE.test(t)) return false
  const parts = t.replace(/\s*\((?:remote|hybrid)\)$/i, '').split(/\s*,\s*/)
  if (parts.length < 2 || parts.length > 3) return false
  return parts.every((p) => /^[A-Z][A-Za-z.'’-]*(?: [A-Z][A-Za-z.'’-]*){0,2}$/.test(p))
}

function labelForUrl(url) {
  for (const [re, label] of LINK_LABELS) if (re.test(url)) return label
  return 'Website'
}

export function normalizeUrl(url) {
  let u = (url || '').trim().replace(/[.,;)]+$/, '')
  if (!u) return ''
  if (/^mailto:|^tel:/i.test(u)) return u
  if (!/^https?:\/\//i.test(u)) u = `https://${u}`
  return u
}

function urlKey(url) {
  return normalizeUrl(url)
    .toLowerCase()
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/+$/, '')
}

function findUrls(text) {
  const withoutEmails = text.replace(new RegExp(EMAIL_RE.source, 'g'), ' ')
  return [...withoutEmails.matchAll(URL_RE)].map((m) => m[1]).filter((u) => !/^\d/.test(u))
}

function median(nums) {
  if (!nums.length) return 10
  const s = [...nums].sort((a, b) => a - b)
  return s[Math.floor(s.length / 2)]
}

function splitSegments(text) {
  return text
    .split(SEP_RE)
    .map(clean)
    .filter((s) => s && !/^(link|links|live|demo|live demo|github|code|source|view|website|here)$/i.test(s))
}

/** Splits "Google, Mountain View, CA" into ["Google", "Mountain View, CA"]. */
function splitTrailingLocation(seg) {
  if (isLocation(seg)) return { rest: '', location: clean(seg) }
  const parts = seg.split(/\s*,\s*/)
  for (let i = 1; i < parts.length; i++) {
    const suffix = parts.slice(i).join(', ')
    if (isLocation(suffix)) return { rest: parts.slice(0, i).join(', '), location: suffix }
  }
  const paren = seg.match(/^(.*?)\s*\(([^)]+)\)\s*$/)
  if (paren && isLocation(paren[2])) return { rest: paren[1], location: paren[2] }
  return { rest: seg, location: '' }
}

/* ------------------------------------------------------------------ */
/* Entry grouping                                                      */
/* ------------------------------------------------------------------ */

/**
 * Groups section lines into entries of header lines + bullet lines.
 * Uses bullet glyphs, indentation, bold weight, dates and vertical gaps.
 */
function groupEntries(lines) {
  if (!lines.length) return []
  const minX = Math.min(...lines.map((l) => l.x))
  const gaps = lines.map((l) => l.gap).filter((g) => g > 0.8)
  const tightGap = gaps.length ? Math.min(...gaps) : 1.1
  const hasGlyphBullets = lines.some(isBullet)
  const entries = []
  let cur = null
  let lastWasBullet = false

  const start = (line) => {
    cur = { header: [line], bullets: [], desc: false, hasDate: !!findDates(line.text) }
    entries.push(cur)
    lastWasBullet = false
  }
  const addBullet = (text) => {
    if (!cur) {
      cur = { header: [], bullets: [], desc: false, hasDate: false }
      entries.push(cur)
    }
    cur.bullets.push(text)
    lastWasBullet = true
  }
  const appendToLast = (text) => {
    cur.bullets[cur.bullets.length - 1] += ` ${text}`
  }

  for (const line of lines) {
    const text = line.text
    const dates = findDates(text)
    const indented = line.x > minX + 6
    const startsLower = /^[a-z(&,]/.test(text)
    const prev = cur?.bullets[cur.bullets.length - 1]
    const prevOpen = prev !== undefined && !/[.!?;:]$/.test(prev)

    if (isBullet(line)) {
      addBullet(stripBullet(text))
      continue
    }

    if (lastWasBullet && cur?.bullets.length && !line.bold && !dates) {
      // Wrapped text of the previous bullet.
      const wrapped = hasGlyphBullets
        ? indented || startsLower
        : indented && (startsLower || (prevOpen && line.gap < tightGap + 0.06))
      if (wrapped) {
        appendToLast(text)
        continue
      }
    }

    // PDFs printed from HTML draw bullets as shapes, so indentation is the only signal.
    if (!hasGlyphBullets && indented && !line.bold && cur && cur.header.length) {
      addBullet(text)
      continue
    }

    if (!cur || lastWasBullet) {
      start(line)
      continue
    }

    if (cur.desc) {
      const looksNew =
        line.bold || (dates && cur.hasDate) || (line.gap > 1.45 && !startsLower && text.length < 70)
      if (looksNew) start(line)
      else if (prevOpen && !(line.gap > 1.45)) appendToLast(text)
      else cur.bullets.push(text)
      continue
    }

    // Header phase
    if ((dates && cur.hasDate) || (line.gap > 1.6 && cur.header.length)) {
      start(line)
      continue
    }
    const shortish = text.length < 75 && !/[.!?]$/.test(text)
    const looksHeader = line.bold || !!dates || (shortish && cur.header.length < 2)
    if (looksHeader && cur.header.length < 3) {
      cur.header.push(line)
      if (dates) cur.hasDate = true
    } else {
      cur.desc = true
      cur.bullets.push(text)
    }
  }
  return entries.filter((e) => e.header.length || e.bullets.length)
}
function headerInfo(entry) {
  const text = entry.header.map((l) => l.text).join('\t')
  const dates = findDates(text)
  let rest = text
  if (dates) rest = rest.replace(dates.match, '\t')
  const segs = []
  for (const line of rest.split('\t')) {
    for (const s of splitSegments(line)) {
      const at = s.match(/^(.+?)\s+(?:at|@)\s+(.+)$/i)
      if (at && ROLE_RE.test(at[1])) segs.push(clean(at[1]), clean(at[2]))
      else segs.push(s)
    }
  }
  const links = entry.header.flatMap((l) => l.links || [])
  return { dates, segs: segs.filter(Boolean), links }
}

function tidyBullets(bullets) {
  return bullets
    .map((b) => clean(b.replace(/(\w)- (\w)/g, '$1$2')))
    .filter((b) => b.length > 1)
}

/* ------------------------------------------------------------------ */
/* Section parsers                                                     */
/* ------------------------------------------------------------------ */

function parseExperience(lines) {
  return groupEntries(lines)
    .map((entry) => {
      const { dates, segs } = headerInfo(entry)
      let location = ''
      const parts = []
      for (const seg of segs) {
        const { rest, location: loc } = splitTrailingLocation(seg)
        if (loc && !location) location = loc
        if (rest) parts.push(rest)
      }
      let role = ''
      let company = ''
      const roleIdx = parts.findIndex((p) => ROLE_RE.test(p))
      if (roleIdx >= 0) {
        role = parts[roleIdx]
        company = parts.find((_, i) => i !== roleIdx) || ''
        // "Senior Engineer, Google" in a single segment
        if (!company && role.includes(',')) {
          const [a, ...b] = role.split(/\s*,\s*/)
          if (ROLE_RE.test(a)) {
            role = a
            company = b.join(', ')
          }
        }
      } else if (entry.header.length >= 2) {
        company = parts[0] || ''
        role = parts[1] || ''
      } else {
        role = parts[0] || ''
        company = parts[1] || ''
      }
      return factories.experience({
        role: titleCaseIfCaps(role),
        company: titleCaseIfCaps(company),
        location,
        start: dates?.range ? dates.start : dates?.end || '',
        end: dates?.range ? dates.end : '',
        bullets: tidyBullets(entry.bullets),
      })
    })
    .filter((e) => e.role || e.company || e.bullets.length)
}

function parseEducation(lines) {
  return groupEntries(lines)
    .map((entry) => {
      const { dates, segs } = headerInfo(entry)
      let location = ''
      const parts = []
      const details = []
      for (const raw of segs) {
        const gpa = raw.match(GPA_RE)
        let seg = raw
        if (gpa) {
          details.push(clean(gpa[0]))
          seg = clean(raw.replace(gpa[0], ''))
          if (!seg) continue
        }
        const { rest, location: loc } = splitTrailingLocation(seg)
        if (loc && !location) location = loc
        if (rest) parts.push(rest)
      }
      let school = parts.find((p) => SCHOOL_RE.test(p) && !DEGREE_RE.test(p)) || parts.find((p) => SCHOOL_RE.test(p)) || ''
      let degree = parts.find((p) => p !== school && DEGREE_RE.test(p)) || ''
      const leftovers = parts.filter((p) => p !== school && p !== degree)
      if (!school && leftovers.length) school = leftovers.shift()
      if (!degree && leftovers.length) degree = leftovers.shift()
      if (leftovers.length && degree && /^(in|of)\b/i.test(leftovers[0])) degree += ` ${leftovers.shift()}`
      const bullets = tidyBullets(entry.bullets)
      return factories.education({
        school: titleCaseIfCaps(school),
        degree,
        location,
        start: dates?.range ? dates.start : '',
        end: dates?.range ? dates.end : dates?.end || '',
        details: [...details, ...bullets].join(' · '),
      })
    })
    .filter((e) => e.school || e.degree)
}

function splitTech(s) {
  return s
    .replace(/^(?:tech(?:nologies)?(?: stack)?|stack|tools|built (?:with|using)|tech used|technologies used|skills)\s*[:\-–]\s*/i, '')
    .split(/\s*(?:,|;|\||•|·|\/(?=\s)|\s{2,}|\band\b)\s*/)
    .map(clean)
    .filter((t) => t && t.length <= 30)
}

const looksLikeTechList = (s) => {
  const parts = s.split(/\s*[,;|]\s*/)
  return parts.length >= 2 && parts.every((p) => p.split(' ').length <= 3) && !/[.!?]$/.test(s)
}

function parseProjects(lines) {
  return groupEntries(lines)
    .map((entry) => {
      const { segs, links } = headerInfo(entry)
      let tech = []
      const parts = []
      for (const seg of segs) {
        if (/^(?:tech(?:nologies)?(?: stack)?|stack|tools|built (?:with|using))\s*[:\-–]/i.test(seg) || (parts.length && looksLikeTechList(seg))) {
          tech.push(...splitTech(seg))
        } else if (!findUrls(seg).length || parts.length === 0) {
          parts.push(seg)
        }
      }
      const desc = []
      for (const b of tidyBullets(entry.bullets)) {
        if (/^(?:tech(?:nologies)?(?: stack)?|stack|tools|built (?:with|using)|tech used|technologies used)\s*[:\-–]/i.test(b)) {
          tech.push(...splitTech(b))
        } else desc.push(b)
      }
      const headerUrls = entry.header.flatMap((l) => findUrls(l.text))
      const url = normalizeUrl(links[0] || headerUrls[0] || '')
      let name = parts[0] || ''
      if (findUrls(name).length && parts[1]) name = parts[1]
      else if (parts[1] && parts[1].length < 45 && !findUrls(parts[1]).length) name = `${name}: ${parts[1]}`
      name = clean(name.replace(URL_RE, ''))
      if (!name && desc.length) name = desc.shift().slice(0, 60)
      return factories.projects({
        name: titleCaseIfCaps(name),
        description: desc.join(' ').replace(/\s+/g, ' '),
        tech: [...new Set(tech)],
        url,
      })
    })
    .filter((p) => p.name)
}

function parseSkills(lines) {
  const groups = []
  let general = null
  let last = null
  for (const line of lines) {
    const text = stripBullet(line.text).replace(/\t/g, '  ')
    const m = text.match(/^([A-Za-z][^:]{1,40}?)\s*[:–—]\s*(.+)$/)
    if (m) {
      last = factories.skills({ category: clean(m[1]), items: splitTech(m[2]) })
      groups.push(last)
    } else if (last && /[,;]\s*$/.test(last._raw || '')) {
      last.items.push(...splitTech(text))
    } else if (last && !isBullet(line) && line.x > Math.min(...lines.map((l) => l.x)) + 4) {
      last.items.push(...splitTech(text))
    } else {
      if (!general) {
        general = factories.skills({ category: 'Skills', items: [] })
        groups.push(general)
      }
      general.items.push(...splitTech(text))
      last = general
    }
    last._raw = text
  }
  return groups
    .map(({ _raw, ...g }) => {
      const seen = new Set()
      g.items = g.items.filter((i) => {
        const k = i.toLowerCase()
        if (seen.has(k) || i.length > 40) return false
        seen.add(k)
        return true
      })
      return g
    })
    .filter((g) => g.items.length)
}

function parseCertifications(lines) {
  const items = []
  const hasBullets = lines.some(isBullet)
  for (const line of lines) {
    const text = stripBullet(line.text)
    const continuation =
      items.length && ((hasBullets && !isBullet(line)) || (/^[a-z(]/.test(text) && line.gap < 1.6))
    if (continuation) items[items.length - 1] += ` ${text}`
    else items.push(text)
  }
  return items
    .map((raw) => {
      const dates = findDates(raw)
      const rest = dates ? raw.replace(dates.match, '\t') : raw
      const segs = splitSegments(rest)
      let name = segs[0] || ''
      let issuer = ''
      if (segs[1] && !/\d/.test(segs[1]) && segs[1].length <= 45) issuer = segs[1]
      else if (segs[1]) name = segs.join(' · ')
      const by = name.match(/^(.+?)\s+(?:by|from)\s+(.+)$/i)
      if (!issuer && by) {
        name = by[1]
        issuer = by[2]
      }
      return factories.certifications({
        name: clean(name),
        issuer: clean(issuer),
        date: dates ? (dates.range ? dates.end : dates.end) : '',
      })
    })
    .filter((c) => c.name)
}

/* ------------------------------------------------------------------ */
/* Header (name + contact)                                             */
/* ------------------------------------------------------------------ */

function parseHeader(headerLines, allLinks, out) {
  const basics = out.basics
  const candidates = headerLines.slice(0, 5).filter((l) => {
    const t = l.text
    return !EMAIL_RE.test(t) && !findUrls(t).length && (t.match(/\d/g) || []).length < 4 && t.length < 50
  })
  if (candidates.length) {
    const nameLine = candidates.reduce((best, l) => (l.size > best.size + 0.5 ? l : best), candidates[0])
    basics.name = titleCaseIfCaps(clean(nameLine.text.split('\t')[0]))
    nameLine._used = true
  }

  const linkUrls = []
  const summaryParts = []
  for (const line of headerLines) {
    if (line._used) continue
    let text = line.text
    const email = text.match(EMAIL_RE)
    if (email && !basics.email) basics.email = email[0]
    for (const u of findUrls(text)) linkUrls.push(u)
    linkUrls.push(...(line.links || []))

    const stripped = text.replace(new RegExp(EMAIL_RE.source, 'g'), '\t').replace(URL_RE, '\t')
    const segs = splitSegments(stripped)
    let contactLine = !!email || findUrls(text).length > 0
    for (const seg of segs) {
      const phone = seg.match(PHONE_RE)
      if (phone && !basics.phone && phone[0].replace(/\D/g, '').length >= 7) {
        basics.phone = clean(phone[0])
        contactLine = true
        continue
      }
      if (!basics.location && isLocation(seg)) {
        basics.location = clean(seg)
        contactLine = true
      }
    }
    if (contactLine) continue
    if (segs.length === 1 && isLocation(segs[0])) continue
    const plain = clean(text)
    if (plain.length > 90) summaryParts.push(plain)
    else if (!basics.headline && plain.length >= 3 && !/^(linkedin|github|portfolio|email|phone)$/i.test(plain)) {
      basics.headline = plain.replace(/\t/g, ' | ')
    } else if (plain.length > 40) summaryParts.push(plain)
  }

  for (const url of allLinks) linkUrls.push(url)
  const seen = new Set()
  for (const raw of linkUrls) {
    if (/^mailto:/i.test(raw)) {
      if (!basics.email) basics.email = raw.replace(/^mailto:/i, '')
      continue
    }
    if (/^tel:/i.test(raw)) {
      if (!basics.phone) basics.phone = raw.replace(/^tel:/i, '')
      continue
    }
    const key = urlKey(raw)
    if (!key || seen.has(key) || key.includes('@')) continue
    seen.add(key)
    out.links.push(factories.links({ label: labelForUrl(raw), url: normalizeUrl(raw) }))
  }
  if (summaryParts.length && !basics.summary) basics.summary = summaryParts.join(' ')
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

/**
 * Turns extracted PDF lines into resume data.
 * @param {{ lines: Array, links: string[] }} extracted
 */
export function parseResume({ lines, links = [] }) {
  const out = emptyResume()
  if (!lines?.length) return { data: out, sections: [] }

  const bodySize = median(lines.map((l) => l.size))
  const buckets = []
  let current = { section: 'header', lines: [] }
  buckets.push(current)

  for (const line of lines) {
    // Inline headings like "Skills: React, Node" keep their content.
    const inline = line.text.match(/^([A-Za-z &]{3,30}):\s+(.+)$/)
    const section = headingSection(line, bodySize)
    if (section) {
      current = { section, lines: [] }
      buckets.push(current)
      continue
    }
    if (inline && current.section === 'header') {
      const s = ALIAS_MAP.get(normalizeHeading(inline[1]))
      if (s && s !== 'other' && s !== 'skills') {
        current = { section: s, lines: [{ ...line, text: inline[2] }] }
        buckets.push(current)
        continue
      }
    }
    current.lines.push(line)
  }

  const header = buckets[0].lines
  const firstSection = buckets.length > 1
  parseHeader(firstSection ? header.slice(0, 14) : header.slice(0, 6), links, out)
  if (firstSection && header.length > 14) {
    out.basics.summary = [out.basics.summary, header.slice(14).map((l) => l.text).join(' ')].filter(Boolean).join(' ')
  }

  const found = []
  for (const b of buckets.slice(1)) {
    if (!b.lines.length) continue
    found.push(b.section)
    switch (b.section) {
      case 'summary': {
        const text = b.lines.map((l) => stripBullet(l.text)).join(' ')
        out.basics.summary = clean([out.basics.summary, text.replace(/(\w)- (\w)/g, '$1$2')].filter(Boolean).join(' '))
        break
      }
      case 'experience':
        out.experience.push(...parseExperience(b.lines))
        break
      case 'education':
        out.education.push(...parseEducation(b.lines))
        break
      case 'projects':
        out.projects.push(...parseProjects(b.lines))
        break
      case 'skills':
        out.skills.push(...parseSkills(b.lines))
        break
      case 'certifications':
        out.certifications.push(...parseCertifications(b.lines))
        break
      default:
        break
    }
  }

  // Project links found in the body should not be listed as profile links.
  const projectKeys = new Set(out.projects.map((p) => urlKey(p.url)).filter(Boolean))
  out.links = out.links.filter((l) => !projectKeys.has(urlKey(l.url)))
  const site = out.links.find((l) => l.label === 'Website')
  if (site && !out.basics.website) out.basics.website = site.url
  if (!out.basics.headline && out.experience[0]?.role) out.basics.headline = out.experience[0].role

  return { data: out, sections: [...new Set(found)] }
}
