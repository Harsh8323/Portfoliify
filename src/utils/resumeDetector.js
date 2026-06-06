/**
 * Resume detection with confidence scoring.
 * Uses structural signals — NOT keyword scoring.
 */

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i;
const PHONE_REGEX = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
const LINKEDIN_REGEX = /linkedin\.com\/in\//i;
const GITHUB_REGEX = /github\.com\//i;
const DATE_RANGE_REGEX = /(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s?\d{4}\s?[–\-—to]+\s?(?:present|current|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s?\d{4})/i;
const YEAR_RANGE_REGEX = /\b(?:19|20)\d{2}\s?[–\-—to]+\s?(?:present|current|(?:19|20)\d{2})\b/i;

const SECTION_HEADERS = {
  experience: [/^(?:experience|work experience|employment history|work history|professional experience|employment)$/i],
  education: [/^(?:education|academic background|academic history|studies)$/i],
  skills: [/^(?:skills|technical skills|technologies|areas of expertise|expertise)$/i],
  projects: [/^(?:projects|key projects|personal projects|selected projects|academic projects)$/i],
  summary: [/^(?:summary|about me|professional summary|profile|objective|about)$/i],
  certifications: [/^(?:certifications|licenses|credentials|awards|certificates)$/i]
};

const ALL_SECTION_PATTERNS = Object.values(SECTION_HEADERS).flat();

const JOB_POSTING_SIGNALS = [
  /we are (?:hiring|looking|seeking)/i,
  /apply now/i,
  /job (?:type|posting)/i,
  /responsibilities include/i,
  /requirements?:/i,
  /nice to have/i,
  /benefits?:/i,
  /equal opportunity employer/i,
  /salary/i,
  /position (?:type|summary)/i
];

const BLOG_SIGNALS = [
  /posted (?:on|by)/i,
  /share this/i,
  /related (?:posts|articles)/i,
  /subscribe/i,
  /in this (?:article|post|tutorial)/i,
  /conclusion/i,
  /\btags?:/i
];

const QA_SIGNALS = [
  /test case \d+/i,
  /expected (?:result|behavior|outcome)/i,
  /test environment/i,
  /steps:/i,
  /regression test/i,
  /\bstatus: (?:pass|fail)/i
];

const README_SIGNALS = [
  /^## (?:installation|usage|deploy|test)/im,
  /npm (?:install|run|start|test|build)/i,
  /```(?:bash|sh|json)/,
  /clone (?:the )?repository/i,
  /getting started/i,
  /git clone/i
];

const NAME_PATTERN = /^[A-Z][a-z]+(?: [A-Z][a-z]+\.?)+(?: [A-Z][a-z]+)?$/;
const TWO_CAPS_PATTERN = /\b[A-Z][a-z]+ [A-Z][a-z]+\b/;
const HEADING_START = /^(?:How|Why|What|When|Where|Which|Who|The |A |An |A Guide|Getting Started|Welcome|About|Our |We |This )/i;
const ACTION_VERBS = /^(?:built|implemented|designed|developed|created|worked|integrated|optimized|achieved|assisted|engineered|led|managed|spearheaded)/i;
const GENERIC_HEADINGS = new Set([
  'resume', 'cv', 'curriculum vitae', 'skills', 'summary', 'about', 'about me',
  'professional summary', 'profile', 'objective', 'experience', 'work experience',
  'education', 'projects', 'certifications', 'technical skills', 'technologies',
  'areas of expertise', 'expertise', 'references', 'languages', 'interests',
  'publications', 'contact', 'contact information'
]);

const isSectionHeader = (line) => {
  const cleaned = line.replace(/^[#*•\-\s]+/, '').replace(/[:\s]+$/, '').trim();
  return ALL_SECTION_PATTERNS.some(rx => rx.test(cleaned));
};

const countSectionHeaders = (lines) => {
  let count = 0;
  for (const line of lines) {
    if (isSectionHeader(line)) count++;
  }
  return count;
};

const countBulletLines = (lines) => {
  return lines.filter(l => /^[•\-*\s]/.test(l.trim())).length;
};

const countDateRanges = (lines) => {
  let count = 0;
  for (const line of lines) {
    if (DATE_RANGE_REGEX.test(line) || YEAR_RANGE_REGEX.test(line)) count++;
  }
  return count;
};

const scoreNameCandidate = (line, lines) => {
  const lower = line.toLowerCase();
  const cleaned = line.replace(/[:\s]+$/, '').trim();

  // Reject outright
  if (lower.includes('@')) return -10;
  if (PHONE_REGEX.test(line)) return -10;
  if (LINKEDIN_REGEX.test(line) || GITHUB_REGEX.test(line)) return -10;
  if (GENERIC_HEADINGS.has(lower) || GENERIC_HEADINGS.has(lower.replace(/[:\s]+$/, ''))) return -10;
  if (line.length > 60) return -5;
  if (ACTION_VERBS.test(line)) return -5;

  let score = 0;

  // Reject article/blog-style headings
  if (HEADING_START.test(line.trim())) score -= 5;

  // Two capitalized words (first name + last name)
  if (NAME_PATTERN.test(cleaned)) {
    score += 4;
  } else if (TWO_CAPS_PATTERN.test(cleaned)) {
    score += 3;
  }

  // Length penalty for sentences
  const words = cleaned.split(/\s+/).filter(w => w.length > 0);
  if (words.length >= 2 && words.length <= 4) {
    score += 2;
  } else if (words.length > 4 && words.length <= 8) {
    score -= 1;
  } else if (words.length > 8) {
    score -= 3;
  }

  // Ends with period — sentence, not name
  if (line.trim().endsWith('.')) score -= 1;

  // Contains lowercase letters in first word — likely not a name
  if (/^[a-z]/.test(line.trim())) score -= 2;

  // Check if it's the first or second line (names are at the top)
  const lineIdx = lines.indexOf(line);
  if (lineIdx === 0) score += 2;
  else if (lineIdx === 1) score += 1;
  else if (lineIdx <= 3) score += 0;
  else score -= 1;

  return score;
};

const extractName = (lines) => {
  let bestScore = -100;
  let bestName = '';

  for (let i = 0; i < Math.min(10, lines.length); i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const score = scoreNameCandidate(line, lines);
    if (score > bestScore) {
      bestScore = score;
      bestName = line.replace(/[:\s]+$/, '').replace(/[^a-zA-Z\s.-]/g, '').trim();
    }
  }

  return bestScore >= 2 ? bestName : '';
};

/**
 * Classify a document as resume or not, with confidence score.
 */
export const classifyDocument = (rawText) => {
  if (!rawText || rawText.trim().length < 20) {
    return { isResume: false, confidence: 0, signals: {}, name: '' };
  }

  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const totalLines = lines.length;

  if (totalLines < 3) {
    return { isResume: false, confidence: 0, signals: {}, name: '' };
  }

  // ===== Extract signals =====

  // 1. Personal info signals
  const hasEmail = EMAIL_REGEX.test(rawText);
  const hasPhone = PHONE_REGEX.test(rawText);
  const hasLinkedin = LINKEDIN_REGEX.test(rawText);
  const hasGithub = GITHUB_REGEX.test(rawText);

  const personalInfoScore = (hasEmail ? 0.4 : 0) + (hasPhone ? 0.2 : 0) +
    (hasLinkedin ? 0.2 : 0) + (hasGithub ? 0.2 : 0);
  const personalInfoNormalized = Math.min(personalInfoScore, 1);

  // 2. Section presence
  const sectionCount = countSectionHeaders(lines);
  const sectionScore = Math.min(sectionCount / 4, 1);

  // 3. Structure density
  const bulletCount = countBulletLines(lines);
  const bulletRatio = totalLines > 0 ? bulletCount / totalLines : 0;
  const structureDensity = bulletRatio > 0.15 ? Math.min(bulletRatio * 2, 1) : bulletRatio * 2;

  // 4. Date patterns
  const dateRangeCount = countDateRanges(lines);
  const dateScore = Math.min(dateRangeCount / 3, 1);

  // 5. Name extraction
  const name = extractName(lines);
  const hasName = name.length > 0;

  // ===== Anti-signals =====

  let antiScore = 0;

  // Job posting signals
  for (const sig of JOB_POSTING_SIGNALS) {
    if (sig.test(rawText)) antiScore += 0.15;
  }
  // Blog signals
  for (const sig of BLOG_SIGNALS) {
    if (sig.test(rawText)) antiScore += 0.12;
  }
  // QA signals
  for (const sig of QA_SIGNALS) {
    if (sig.test(rawText)) antiScore += 0.2;
  }
  // README signals
  for (const sig of README_SIGNALS) {
    if (sig.test(rawText)) antiScore += 0.15;
  }

  const antiSignalNormalized = Math.min(antiScore, 1);

  // ===== Compute confidence =====

  let confidence = 0;

  // Weighted combination
  confidence += personalInfoNormalized * 0.20;
  confidence += sectionScore * 0.30;
  confidence += structureDensity * 0.15;
  confidence += dateScore * 0.15;
  confidence += (hasName ? 0.20 : 0);

  // Apply anti-signal penalty
  confidence -= antiSignalNormalized * 0.35;

  // Clamp
  confidence = Math.max(0, Math.min(1, confidence));

  // Additional hard rules
  if (!hasEmail && !hasPhone) {
    confidence *= 0.5; // No contact info — unlikely resume
  }

  if (sectionCount === 0 && dateRangeCount === 0 && bulletCount === 0) {
    // No structure at all — minimally structured document
    if (hasName && hasEmail) {
      confidence = Math.max(confidence, 0.15);
    } else {
      confidence *= 0.3;
    }
  }

  const isResume = confidence >= 0.25;

  return {
    isResume,
    confidence: Math.round(confidence * 100) / 100,
    signals: {
      hasEmail,
      hasPhone,
      hasLinkedin,
      hasGithub,
      hasName,
      sectionCount,
      bulletCount,
      bulletRatio,
      dateRangeCount,
      antiSignalCount: Math.round(antiScore / 0.15)
    },
    name
  };
};
