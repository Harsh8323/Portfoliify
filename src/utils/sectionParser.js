/**
 * Section boundary detection — flexible, tolerant, with fallback recovery.
 * Detects section headers in multiple formats: standalone, inline, uppercase, etc.
 * If a section is missed, fallback scans by content keywords.
 */

const SECTION_DEFINITIONS = {
  summary: {
    patterns: [/^(?:summary|about me|professional summary|profile|objective|about)/i],
  },
  experience: {
    patterns: [/^(?:experience|work experience|employment history|work history|professional experience|employment|professional background)/i],
  },
  education: {
    patterns: [/^(?:education|academic background|academic history|studies|educational details|education and training|academic qualifications|educational background)/i],
  },
  skills: {
    patterns: [/^(?:skills|technical skills|technologies|areas of expertise|expertise|technical expertise|core competencies|technical proficiencies)/i],
  },
  projects: {
    patterns: [/^(?:projects|key projects|personal projects|selected projects|academic projects|project work|project experience|professional projects|project portfolio|side projects)/i],
  },
  certifications: {
    patterns: [/^(?:certifications|licenses|credentials|awards|certificates|professional certifications)/i],
  },
};

// Fallback keywords for sections that might be inline or non-standard
const FALLBACK_KEYWORDS = {
  education: {
    priority: [
      /(?:B\.?\s*(?:Tech|S|A|Sc)|M\.?\s*(?:Tech|S|A|Sc)|Ph\.?\s*D|Bachelor|Master|Bachelors|Masters|MBA|BBA|Diploma|High\s+School)/i,
    ],
    secondary: [
      /(?:University|College|Institute|IIT\b|NIT\b|IIIT\b|Academy|School\s+of)/i,
    ],
    years: /\b(?:19|20)\d{2}\s*[–\-—]+\s*(?:19|20)\d{2}\b/,
  },
  projects: {
    priority: [],
    secondary: [
      /^(?!https?:\/\/)[A-Z][A-Za-z0-9+#.\s-]{4,60}$/m,
    ],
  },
};

const normalizeLine = (line) => {
  return line.replace(/^[#*•\-\s]+/, '').replace(/[:\s]+$/, '').trim();
};

const normalizeForMatch = (line) => {
  return normalizeLine(line).toLowerCase();
};

/**
 * Check if a line starts with a section header pattern.
 * Returns { key, matchLength } if found, null otherwise.
 * Works for both standalone and inline headers.
 * Also detects spaced-out headers (PDF extraction artifacts like "E x p e r i e n c e").
 */
const matchSectionHeader = (line) => {
  const normalized = normalizeForMatch(line);
  if (!normalized) return null;

  for (const [key, def] of Object.entries(SECTION_DEFINITIONS)) {
    for (const pattern of def.patterns) {
      const match = normalized.match(pattern);
      if (match && match.index === 0) {
        const matchedText = match[0].trim();
        return { key, matchLength: matchedText.length };
      }
    }
  }

  // Fallback: collapse spaces for spaced-out headers (PDF extraction artifact)
  const collapsed = normalized.replace(/\s+/g, '');
  if (collapsed !== normalized) {
    for (const [key, def] of Object.entries(SECTION_DEFINITIONS)) {
      for (const pattern of def.patterns) {
        const match = collapsed.match(pattern);
        if (match && match.index === 0) {
          return { key, matchLength: normalized.length };
        }
      }
    }
  }

  return null;
};

/**
 * Extract content lines for each section.
 * Handles inline headers by including trailing content on the header line.
 */
export const extractSections = (lines) => {
  const sections = {};
  const detected = []; // [{ key, headerIdx, hasInlineContent }]

  for (let i = 0; i < lines.length; i++) {
    const result = matchSectionHeader(lines[i]);
    if (result) {
      const hasInlineContent = result.matchLength < normalizeLine(lines[i]).length;
      detected.push({ key: result.key, headerIdx: i, hasInlineContent });
    }
  }

  for (let d = 0; d < detected.length; d++) {
    const { key, headerIdx, hasInlineContent } = detected[d];
    const nextHeaderIdx = d + 1 < detected.length ? detected[d + 1].headerIdx : lines.length;

    let content = [];

    if (hasInlineContent) {
      // The header line also contains content after the header keyword
      const headerText = normalizeLine(lines[headerIdx]);
      const afterHeader = headerText.slice(normalizeForMatch(lines[headerIdx]).match(SECTION_DEFINITIONS[key].patterns[0])?.[0].length || 0).replace(/^[:.\-\s|]+/, '').trim();
      if (afterHeader) {
        content.push(afterHeader);
      }
    }

    // Collect lines between this header and the next
    const startIdx = headerIdx + 1;
    if (startIdx < nextHeaderIdx) {
      const sectionLines = lines.slice(startIdx, nextHeaderIdx);
      content = content.concat(sectionLines);
    }

    if (content.length > 0) {
      if (sections[key]) {
        sections[key] = sections[key].concat(content);
      } else {
        sections[key] = content;
      }
    }
  }

  return sections;
};

/**
 * Fallback recovery — if education section is missing, scan lines for degree keywords.
 */
export const recoverEducationSection = (lines) => {
  const result = [];
  let collecting = false;
  let buffer = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const hasPriority = FALLBACK_KEYWORDS.education.priority.some(rx => rx.test(line));
    const hasSecondary = FALLBACK_KEYWORDS.education.secondary.some(rx => rx.test(line));
    const hasYears = FALLBACK_KEYWORDS.education.years.test(line);

    if (hasPriority || (hasSecondary && hasYears)) {
      if (collecting && buffer.length > 0) {
        result.push(...buffer);
      }
      collecting = true;
      buffer = [line];
    } else if (collecting) {
      if (line.trim().length > 0 && line.split(/\s+/).length < 20) {
        buffer.push(line);
      } else {
        if (buffer.length > 0) result.push(...buffer);
        collecting = false;
        buffer = [];
      }
    }
  }

  if (collecting && buffer.length > 0) {
    result.push(...buffer);
  }

  return result.length > 0 ? result : null;
};

/**
 * Fallback recovery — if projects section is missing, scan lines for project title patterns.
 */
export const recoverProjectsSection = (lines) => {
  const result = [];
  let collecting = false;
  let buffer = [];

  const projectIndicators = [
    /^(?:[A-Z][A-Za-z0-9+#.\s-]+)\s*[–—-]\s*/,
    /^[A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,4}\s*[:]\s*/,
  ];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.length < 5) continue;

    const isProjectStart = projectIndicators.some(rx => rx.test(line));
    const containsTech = /(?:React|Node|Python|Django|Flask|Angular|Vue|TypeScript|JavaScript|AWS|Docker|PostgreSQL|MongoDB|GraphQL|API|app|website|platform|system)/i.test(line);

    if (isProjectStart || (containsTech && line.split(/\s+/).length <= 12 && !/^[a-z]/.test(line))) {
      if (collecting && buffer.length > 0) {
        result.push(...buffer);
      }
      collecting = true;
      buffer = [line];
    } else if (collecting) {
      if (line.length > 0 && !/^(?:experience|education|skills|summary|projects|contact|references)/i.test(line)) {
        buffer.push(line);
      } else {
        if (buffer.length > 0) result.push(...buffer);
        collecting = false;
        buffer = [];
      }
    }
  }

  if (collecting && buffer.length > 0) {
    result.push(...buffer);
  }

  return result.length > 0 ? result : null;
};
