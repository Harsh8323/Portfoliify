import { extractSkillsFromText, COMMON_WORDS } from './skillsDatabase.js';
import { classifyDocument } from './resumeDetector.js';
import { extractSections, recoverEducationSection, recoverProjectsSection } from './sectionParser.js';

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i;
const PHONE_REGEX = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
const LINKEDIN_REGEX = /linkedin\.com\/in\/([a-zA-Z0-9_-]+)/i;
const GITHUB_REGEX = /github\.com\/([a-zA-Z0-9_-]+)/i;
const WEBSITE_REGEX = /https?:\/\/(?!.*(?:linkedin|github|google|localhost))[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}[^\s]*/i;
const DATE_RANGE_REGEX = /(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s?\d{4}\s?[–\-—to]+\s?(?:present|current|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s?\d{4}|\d{2}\/\d{4})/i;
const YEAR_RANGE_REGEX = /\b(?:19|20)\d{2}\s?[–\-—to]+\s?(?:present|current|(?:19|20)\d{2})\b/i;
const YEAR_REGEX = /\b(?:19|20)\d{2}\b/g;

export const validateResumeText = (rawText) => {
  const result = classifyDocument(rawText);
  return result.isResume;
};

const extractContactInfo = (rawText) => {
  const info = { name: '', title: '', email: '', phone: '', location: '', website: '', linkedin: '', github: '', summary: '' };

  const foundEmail = rawText.match(EMAIL_REGEX);
  const foundPhone = rawText.match(PHONE_REGEX);
  const foundLinkedin = rawText.match(LINKEDIN_REGEX);
  const foundGithub = rawText.match(GITHUB_REGEX);
  const foundWebsite = rawText.match(WEBSITE_REGEX);

  if (foundEmail) info.email = foundEmail[0];
  if (foundPhone) info.phone = foundPhone[0];
  if (foundLinkedin) info.linkedin = foundLinkedin[0].startsWith('http') ? foundLinkedin[0] : `https://${foundLinkedin[0]}`;
  if (foundGithub) info.github = foundGithub[0].startsWith('http') ? foundGithub[0] : `https://${foundGithub[0]}`;
  if (foundWebsite) info.website = foundWebsite[0];

  return info;
};

const extractLocation = (lines) => {
  for (const line of lines.slice(0, 8)) {
    if (line.includes('@') || PHONE_REGEX.test(line)) continue;
    if (line.split(/\s+/).length > 8) continue;
    const patterns = [
      /[A-Z][a-z]+(?:[\s,]+[A-Z][a-z]+)*,\s*[A-Z]{2}/,
      /[A-Z][a-z]+(?:[\s,]+[A-Z][a-z]+)*,\s*(?:USA|UK|India|Canada|Germany|Australia)/i,
      /\b(?:San Francisco|New York|London|Seattle|Berlin|Toronto|Bangalore|Mumbai|Delhi|Austin|Boston|Chicago|Los Angeles|Sydney|Singapore|Dubai|Amsterdam|Paris)\b/
    ];
    for (const pat of patterns) {
      const match = line.match(pat);
      if (match) return match[0].trim();
    }
  }
  return '';
};

// ===== NAME EXTRACTION (scoring-based) =====

const NAME_PATTERN = /^[A-Z][a-z]+(?: [A-Z][a-z]+\.?)+(?: [A-Z][a-z]+)?$/;
const TWO_CAPS_PATTERN = /\b[A-Z][a-z]+ [A-Z][a-z]+\b/;
const ACTION_VERB_START = /^(?:built|implemented|designed|developed|created|worked|integrated|optimized|achieved|assisted|engineered|led|managed|spearheaded)/i;
const GENERIC_HEADINGS = new Set([
  'resume', 'cv', 'curriculum vitae', 'skills', 'summary', 'about', 'about me',
  'professional summary', 'profile', 'objective', 'experience', 'work experience',
  'education', 'projects', 'certifications', 'technical skills', 'technologies',
  'areas of expertise', 'expertise', 'references', 'languages', 'interests',
  'publications', 'contact', 'contact information', 'employment', 'studies',
  'academic background', 'academic history', 'work history', 'key projects',
  'personal projects', 'selected projects', 'academic projects'
]);

const scoreNameLine = (line, lineIdx) => {
  const lower = line.toLowerCase();
  const trimmed = line.trim();
  if (!trimmed) return -100;
  if (lower.includes('@')) return -100;
  if (PHONE_REGEX.test(trimmed)) return -100;
  if (LINKEDIN_REGEX.test(trimmed) || GITHUB_REGEX.test(trimmed)) return -100;
  if (GENERIC_HEADINGS.has(lower) || GENERIC_HEADINGS.has(lower.replace(/[:\s]+$/, ''))) return -100;
  if (trimmed.length > 60) return -10;

  let score = 0;

  if (NAME_PATTERN.test(trimmed.replace(/[:\s]+$/, ''))) {
    score += 5;
  } else if (TWO_CAPS_PATTERN.test(trimmed) && !lower.includes(' and ')) {
    score += 3;
  }

  const words = trimmed.split(/\s+/).filter(w => w.length > 0);
  if (words.length >= 2 && words.length <= 4) {
    score += 2;
  } else if (words.length > 6) {
    score -= 2;
  }

  if (trimmed.endsWith('.')) score -= 2;
  if (/^[a-z]/.test(trimmed)) score -= 3;
  if (ACTION_VERB_START.test(trimmed)) score -= 5;

  if (lineIdx === 0) score += 3;
  else if (lineIdx === 1) score += 2;
  else if (lineIdx <= 3) score += 1;
  else if (lineIdx > 6) score -= 1;

  if (/^[A-Z][a-z]+ [A-Z]\.? [A-Z][a-z]/.test(trimmed)) score += 1;

  return score;
};

const extractName = (lines) => {
  let bestScore = -100;
  let bestName = '';

  for (let i = 0; i < Math.min(12, lines.length); i++) {
    const score = scoreNameLine(lines[i], i);
    if (score > bestScore) {
      bestScore = score;
      bestName = lines[i].replace(/[:\s]+$/, '').replace(/[^a-zA-Z\s.-]/g, '').trim();
    }
  }

  return bestScore >= 2 ? bestName : '';
};

// ===== EXPERIENCE PARSING =====

const JOB_POSTING_FRAGMENTS = /(?:we are|responsibilities|requirements?:|nice to have|benefits?:|apply now|equal opportunity)/i;
const isNonResumeLine = (line) => JOB_POSTING_FRAGMENTS.test(line);

const parseExperienceBlocks = (lines) => {
  const experiences = [];
  let currentJob = null;

  for (const line of lines) {
    const dateMatch = line.match(DATE_RANGE_REGEX) || line.match(YEAR_RANGE_REGEX);

    if (dateMatch) {
      if (currentJob) {
        experiences.push(currentJob);
      }

      const dateString = dateMatch[0];
      let textWithoutDates = line.replace(dateMatch[0], '').trim();
      textWithoutDates = textWithoutDates.replace(/^[,|\-\s]+|[,|\-\s]+$/g, '').trim();

      // Reject if line contains job posting language
      if (isNonResumeLine(textWithoutDates)) {
        currentJob = null;
        continue;
      }

      // Split description text from role/company
      const descSplitMatch = textWithoutDates.match(/^\s*(.+?)\s+((?:Led|Built|Developed|Implemented|Designed|Created|Managed|Engineered|Spearheaded|Established|Founded|Architected|Delivered|Reduced|Improved|Increased|Optimized|Mentored|Collaborated|Integrated|Achieved|Launched|Scaled|Drove|Initiated|Transformed|Authored|Conducted|Defined|Directed|Generated|Led|Orchestrated|Proposed|Executed|Deployed|Negotiated|Pioneered|Programmed|Revamped|Streamlined|Strengthened|Wrote|Automated|Configured|Contributed|Coordinated|Cultivated|Customized|Facilitated|Formulated|Handled|Implemented|Introduced|Maintained|Monitored|Operationalized|Orchestrated|Overhauled|Performed|Produced|Promoted|Recommended|Reorganized|Resolved|Restructured|Revealed|Reviewed|Spearheaded|Standardized|Suggested|Supervised|Supported|Taught|Tested|Trained|Translated|Tripled|Upgraded|Utilized))/i);
      let roleCompanyPart = textWithoutDates;
      if (descSplitMatch) {
        roleCompanyPart = descSplitMatch[1].trim();
      }

      const parts = roleCompanyPart.split(/\s*\|\s*|\s+at\s+|\s+–\s+|\s+—\s+/);
      let company = '';
      let position = '';

      if (parts.length >= 2) {
        position = parts[0].trim();
        company = parts[parts.length - 1].trim();
      } else if (parts.length === 1) {
        const words = roleCompanyPart.split(/\s+/);
        if (words.length >= 3) {
          // Try splitting at known company indicators
          let companyIdx = -1;
          for (let wi = words.length - 1; wi >= 0; wi--) {
            const w = words[wi];
            if (/^(?:Inc|Corp|LLC|Ltd|Technologies|Technology|Systems|System|Solutions|Services|Group|Labs|Studio|Studios|Consulting|Software|Corporation|Company|Enterprises)$/i.test(w) ||
                /^[A-Z][a-z]+(?:Corp|Inc|Ltd|Tech)$/i.test(w)) {
              companyIdx = wi;
              break;
            }
          }
          if (companyIdx > 0) {
            position = words.slice(0, companyIdx).join(' ');
            company = words.slice(companyIdx).join(' ');
          } else if (words.length <= 6) {
            const mid = Math.ceil(words.length / 2);
            position = words.slice(0, mid).join(' ');
            company = words.slice(mid).join(' ');
          }
        }
      }

      // Validate company — reject sentences and action verbs
      if (company) {
        const companyWords = company.split(/\s+/).filter(Boolean);
        if (companyWords.length > 6) company = '';
        if (ACTION_VERB_START.test(company)) company = '';
        if (isNonResumeLine(company)) company = '';
      }

      if (position) {
        const posWords = position.split(/\s+/).filter(Boolean);
        if (posWords.length > 10) position = '';
        if (isNonResumeLine(position)) position = '';
      }

      if (!company || !position) {
        currentJob = null;
        continue;
      }

      const dateParts = dateString.split(/[–\-—to]+/);
      const startDate = dateParts[0] ? dateParts[0].trim() : '';
      const endPart = dateParts[1] ? dateParts[1].trim() : '';
      const isCurrent = /present|current/i.test(endPart);

      currentJob = {
        id: crypto.randomUUID(),
        company,
        position,
        startDate,
        endDate: isCurrent ? 'Present' : endPart,
        description: [],
        current: isCurrent,
      };
    } else if (currentJob) {
      const cleanLine = line.replace(/^[•\-*\s]+/, '').trim();
      if (cleanLine.length > 5 && !isNonResumeLine(cleanLine)) {
        currentJob.description.push(cleanLine);
      }
    }
  }

  if (currentJob) {
    experiences.push(currentJob);
  }

  return experiences;
};

// ===== EDUCATION PARSING =====

const DEGREE_PATTERNS = [
  /\b(?:B\.?\s*Tech|Bachelor\s+of\s+Technology)\b/i,
  /\b(?:M\.?\s*Tech|Master\s+of\s+Technology)\b/i,
  /\bB\.?\s*S\b\.?/i,
  /\bM\.?\s*S\b\.?/i,
  /\bPh\.?\s*D\b/i,
  /\bB\.?\s*A\b/i,
  /\bM\.?\s*A\b/i,
  /\bBachelor(?:'s)?\s+of\s+\w+/i,
  /\bMaster(?:'s)?\s+of\s+\w+/i,
  /\bBachelor(?:'s)?\s+in\s+\w+/i,
  /\bMaster(?:'s)?\s+in\s+\w+/i,
  /\bHigh\s+School\b/i,
  /\bDiploma\b/i,
  /\bAssociate(?:'s)?\s+(?:of|in|degree)\b/i,
  /\bMBA\b/i,
  /\bBBA\b/i,
];

const INSTITUTION_PATTERNS = [
  /University/i,
  /College/i,
  /Institute\s+of\s+Technology/i,
  /Institute/i,
  /School\s+of\s+\w+/i,
  /Academy/i,
  /IIT\b/i,
  /NIT\b/i,
  /IIIT\b/i,
];

const findDegree = (text) => {
  for (const pat of DEGREE_PATTERNS) {
    const match = text.match(pat);
    if (match) return match[0].trim();
  }
  return '';
};

const findInstitution = (text) => {
  for (const pat of INSTITUTION_PATTERNS) {
    const match = text.match(pat);
    if (match) {
      const idx = text.indexOf(match[0]);
      const start = Math.max(0, text.lastIndexOf('|', idx) + 1);
      const end = text.indexOf('|', idx);
      const endPos = end === -1 ? text.length : end;
      const before = text.slice(start, idx).trim();
      const after = text.slice(idx, endPos).trim();
      const combined = before ? `${before} ${after}` : after;
      return combined.replace(/[,;|-]+$/, '').trim();
    }
  }
  return '';
};

const parseEducationBlocks = (lines) => {
  const educations = [];
  let currentEdu = null;

  for (const line of lines) {
    const degree = findDegree(line);
    const institution = findInstitution(line);
    const yearMatches = line.match(YEAR_REGEX);
    const hasYear = yearMatches && yearMatches.length > 0;

    if (degree || institution || hasYear) {
      // Require at least degree or institution to create an entry
      if (hasYear && !degree && !institution) continue;

      if (currentEdu) {
        educations.push(currentEdu);
      }

      let field = '';
      if (degree) {
        const afterDegree = line.slice(line.indexOf(degree) + degree.length);
        const fieldMatch = afterDegree.match(/(?:in|–|—|-)\s+([A-Za-z\s]+?)(?:\s*(?:University|College|Institute|School|\||\d{4}))/i);
        if (fieldMatch) {
          field = fieldMatch[1].trim();
        } else {
          const pipeMatch = afterDegree.match(/^\s*\|\s*([A-Za-z\s]+?)(?:\s*\|)/);
          if (pipeMatch) field = pipeMatch[1].trim();
        }
      }

      let startDate = '';
      let endDate = '';

      if (yearMatches) {
        if (yearMatches.length >= 2) {
          startDate = yearMatches[0];
          endDate = yearMatches[yearMatches.length - 1];
        } else if (yearMatches.length === 1) {
          endDate = yearMatches[0];
        }
      }

      const gpa = line.match(/gpa:?\s*(\d\.\d+)/i)?.[1] || '';

      currentEdu = {
        id: crypto.randomUUID(),
        institution: institution || '',
        degree: degree || '',
        field,
        startDate,
        endDate,
        gpa,
      };
    } else if (currentEdu) {
      const gpaMatch = line.match(/gpa:?\s*(\d\.\d+)/i);
      if (gpaMatch) {
        currentEdu.gpa = gpaMatch[1];
      } else if (line.toLowerCase().includes('gpa')) {
        const words = line.split(/\s+/);
        for (const w of words) {
          if (/^\d\.\d+$/.test(w)) {
            currentEdu.gpa = w;
            break;
          }
        }
      }
    }
  }

  if (currentEdu) {
    educations.push(currentEdu);
  }

  return educations;
};

// ===== PROJECTS PARSING =====

const isLikelyProjectTitle = (line) => {
  const cleanLine = line.trim();
  if (cleanLine.length < 5) return false;
  if (/^[•\-*]/.test(cleanLine)) return false;

  // Extract the title part before any separator (description text follows)
  const titlePart = cleanLine.split(/\s+[–—]\s+|\s+:\s+|\s+-\s+/)[0].trim();
  if (titlePart.length < 5) return false;

  const words = titlePart.replace(/[^a-z0-9+#.-]/gi, ' ').split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 10) return false;

  if (/https?:\/\//i.test(cleanLine)) return false;
  if (/www\./i.test(cleanLine)) return false;

  // Allow parenthesized URLs like "ProjectName (domain.com) Description"
  if (!/\(.+\)/.test(cleanLine) && /\b[a-zA-Z0-9-]+(?:\.[a-zA-Z]{3,}){1,}\b/.test(cleanLine)) return false;

  const linkStopWords = new Set([
    'vercel', 'netlify', 'github', 'gitlab', 'heroku', 'render', 'aws', 'link',
    'url', 'website', 'demo', 'live', 'deployment', 'hosted', 'repository',
    'repo', 'code', 'app', 'site', 'deployed', 'at', 'on', 'via', 'click',
    'here', 'the', 'a', 'an', 'for', 'with', 'my', 'its', 'this', 'that'
  ]);
  if (words.every(w => linkStopWords.has(w.toLowerCase()))) return false;

  const firstWord = words[0].toLowerCase().replace(/[^a-z]/g, '');
  const actionVerbs = new Set([
    'built', 'implemented', 'designed', 'developed', 'created', 'worked',
    'integrated', 'optimized', 'achieved', 'assisted', 'collaborated',
    'engineered', 'programmed', 'wrote', 'deployed', 'managed', 'led',
    'spearheaded', 'setup', 'configured', 'maintained', 'improved',
    'enhanced', 'reduced', 'increased', 'leveraged', 'utilized', 'using',
    'used', 'added', 'customized', 'established', 'facilitated', 'formulated',
    'generated', 'initiated', 'monitored', 'revamped', 'supported',
    'developed', 'designed', 'built'
  ]);
  if (actionVerbs.has(firstWord)) return false;

  const continuationWords = new Set([
    'and', 'or', 'with', 'to', 'for', 'by', 'using', 'in', 'on', 'at',
    'from', 'through', 'of', 'about', 'as'
  ]);
  if (continuationWords.has(firstWord)) return false;

  if (/^[a-z]/.test(cleanLine)) {
    const techKeywords = new Set(['react', 'vue', 'angular', 'node', 'python', 'django',
      'flask', 'tailwind', 'bootstrap', 'mongodb', 'postgresql', 'mysql', 'aws', 'docker',
      'kubernetes', 'typescript', 'javascript', 'html', 'css', 'ios', 'android', 'java',
      'c++', 'go', 'rust', 'next', 'nuxt', 'svelte', 'express', 'sass', 'scss', 'less',
      'graphql', 'firebase', 'redux', 'three', 'framer']);
    if (!techKeywords.has(firstWord)) return false;
  }

  return true;
};

const TECH_KEYWORDS = ['react', 'vue', 'angular', 'node', 'python', 'django', 'flask', 'tailwind', 'bootstrap', 'mongodb', 'postgresql', 'mysql', 'aws', 'docker', 'kubernetes', 'typescript', 'javascript', 'java', 'c++', 'go', 'rust'];

const parseProjectsBlocks = (lines) => {
  const projects = [];
  let currentProj = null;

  for (const line of lines) {
    const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*');

    // Strip bullet prefix so isLikelyProjectTitle can evaluate the content
    const checkLine = isBullet ? line.replace(/^[•\-*\s]+/, '').trim() : line.trim();

    if (isLikelyProjectTitle(checkLine)) {
      if (currentProj) projects.push(currentProj);

      // Use bullet-free line for parsing when applicable
      const parseLine = isBullet ? checkLine : line.trim();
      const projSplit = parseLine.split(/\s+[–—]\s+|\s+:\s+|\s+-\s+/);
      let projName = projSplit[0].trim().replace(/^[:,\-\s]+|[:,\-\s]+$/g, '');
      let projDescription = projSplit.length > 1 ? projSplit.slice(1).join(' ').trim() : '';

      // Handle no-separator format: "ProjectName (url.com) Subtitle Text"
      if (!projDescription) {
        const parenUrlMatch = projName.match(/^(.+?)\s*\([a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\)\s*(.*)/);
        if (parenUrlMatch) {
          projName = parenUrlMatch[1].trim();
          projDescription = parenUrlMatch[2].trim() || '';
        }
      }

      currentProj = {
        id: crypto.randomUUID(),
        name: projName,
        description: projDescription,
        technologies: [],
        link: '',
      };
    } else if (currentProj) {
      const words = line.toLowerCase().split(/[^a-zA-Z0-9#+.]/);
      for (const word of words) {
        if (TECH_KEYWORDS.includes(word) && !currentProj.technologies.some(t => t.toLowerCase() === word)) {
          const caps = word === 'aws' || word === 'xml' ? 'AWS' : word.charAt(0).toUpperCase() + word.slice(1);
          currentProj.technologies.push(caps);
        }
      }

      const urlMatch = line.match(/https?:\/\/[^\s]+/i);
      if (urlMatch) currentProj.link = urlMatch[0];

      const cleanLine = line.replace(/^[•\-*\s]+/, '').trim();
      if (cleanLine.length > 5 && !cleanLine.includes('http')) {
        currentProj.description += (currentProj.description ? ' ' : '') + cleanLine;
      }
    }
  }

  if (currentProj) projects.push(currentProj);
  return projects;
};

// ===== CERTIFICATIONS PARSING =====

const parseCertificationsBlocks = (lines) => {
  const certifications = [];
  for (const line of lines) {
    const cleanLine = line.replace(/^[•\-*\s]+/, '').trim();
    if (cleanLine.length < 5) continue;

    const parts = cleanLine.split(/\s*[,–—-]\s*|\s+by\s+|\s+from\s+/);
    let name = parts[0]?.trim() || cleanLine;
    let issuer = parts[1]?.trim() || '';

    const yearMatch = cleanLine.match(/\b(19|20)\d{2}\b/);
    let date = '';
    if (yearMatch) {
      date = yearMatch[0];
      name = name.replace(/\b(19|20)\d{2}\b/g, '').replace(/[()]/g, '').trim();
      issuer = issuer.replace(/\b(19|20)\d{2}\b/g, '').replace(/[()]/g, '').trim();
    }

    if (name) {
      certifications.push({ id: crypto.randomUUID(), name, issuer, date });
    }
  }
  return certifications;
};

// ===== MAIN PARSER =====

export const parseResumeText = (rawText) => {
  const classification = classifyDocument(rawText);

  if (!classification.isResume && classification.confidence < 0.4) {
    throw new Error("This file does not appear to be a valid resume or CV. Please upload a PDF containing your contact info, skills, experience, or education.");
  }

  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  if (lines.length === 0) {
    throw new Error("No readable content found in the uploaded file.");
  }

  const data = {
    personalInfo: {
      name: '', title: '', email: '', phone: '', location: '',
      website: '', linkedin: '', github: '', summary: '',
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
  };

  // Contact info (full-text regex)
  const contactInfo = extractContactInfo(rawText);
  data.personalInfo.email = contactInfo.email;
  data.personalInfo.phone = contactInfo.phone;
  data.personalInfo.linkedin = contactInfo.linkedin;
  data.personalInfo.github = contactInfo.github;
  data.personalInfo.website = contactInfo.website;

  // Name (scoring-based)
  const name = extractName(lines);
  data.personalInfo.name = name;

  // Location
  data.personalInfo.location = extractLocation(lines);

  // Section-based parsing
  const sections = extractSections(lines);
  console.log("[2. resumeParser] sectionParser extractSections output keys:", Object.keys(sections));
  console.log("[2. resumeParser] sectionParser raw projects section:", sections.projects);

  // Fallback recovery for missed sections
  if (!sections.education) {
    const recovered = recoverEducationSection(lines);
    if (recovered) sections.education = recovered;
  }
  if (!sections.projects) {
    const recovered = recoverProjectsSection(lines);
    if (recovered) {
      sections.projects = recovered;
      console.log("[2. resumeParser] sectionParser recoverProjectsSection output:", recovered);
    }
  }

  // Title — first non-generic line after name, before any section header
  if (name) {
    const nameIdx = lines.findIndex(l => l.replace(/[:\s]+$/, '').replace(/[^a-zA-Z\s.-]/g, '').trim() === name);
    if (nameIdx !== -1) {
      for (let i = nameIdx + 1; i < Math.min(nameIdx + 4, lines.length); i++) {
        const tl = lines[i].trim();
        if (!tl) continue;
        if (tl.includes('@') || PHONE_REGEX.test(tl)) continue;
        if (GENERIC_HEADINGS.has(tl.toLowerCase()) || GENERIC_HEADINGS.has(tl.toLowerCase().replace(/[:\s]+$/, ''))) continue;
        if (tl.split(/\s+/).length > 8) continue;
        if (ACTION_VERB_START.test(tl)) continue;
        if (tl.endsWith('.')) continue;
        data.personalInfo.title = tl;
        break;
      }
    }
  }

  // Summary
  if (sections.summary) {
    data.personalInfo.summary = sections.summary.join(' ');
  } else if (name) {
    const nameIdx = lines.findIndex(l => l.replace(/[:\s]+$/, '').replace(/[^a-zA-Z\s.-]/g, '').trim() === name);
    if (nameIdx !== -1) {
      const allSectionLines = new Set();
      for (const secLines of Object.values(sections)) {
        for (const sl of secLines) {
          const idx = lines.indexOf(sl);
          if (idx !== -1) allSectionLines.add(idx);
        }
      }
      const summaryCandidate = [];
      const titleOffset = data.personalInfo.title ? 2 : 1;
      for (let i = nameIdx + titleOffset; i < Math.min(nameIdx + 7, lines.length); i++) {
        if (allSectionLines.has(i)) break;
        const sl = lines[i];
        if (sl.includes('@') || PHONE_REGEX.test(sl) || LINKEDIN_REGEX.test(sl) || GITHUB_REGEX.test(sl)) continue;
        summaryCandidate.push(sl);
      }
      if (summaryCandidate.length > 0) {
        data.personalInfo.summary = summaryCandidate.join(' ');
      }
    }
  }

  // Skills (from Skills section only)
  if (sections.skills) {
    const skillsText = sections.skills.join(' ');
    if (skillsText.length > 5) {
      data.skills = extractSkillsFromText(skillsText);
    }
  }

  // Experience
  if (sections.experience) {
    data.experience = parseExperienceBlocks(sections.experience);
  }

  // Education
  if (sections.education) {
    data.education = parseEducationBlocks(sections.education);
  }

  // Projects
  if (sections.projects) {
    data.projects = parseProjectsBlocks(sections.projects);
    console.log("[3. resumeParser] parseProjectsBlocks output:", data.projects);
  }

  // Certifications
  if (sections.certifications) {
    data.certifications = parseCertificationsBlocks(sections.certifications);
  }

  const warnings = [];

  if (!classification.isResume && classification.confidence >= 0.4) {
    warnings.push(`Low confidence (${classification.confidence}): This document may not be a standard resume.`);
  }

  if (!data.experience.length && !data.education.length) {
    throw new Error("Not a valid resume structure");
  }

  if (classification.confidence < 0.65 && classification.confidence >= 0.4) {
    warnings.push(`Low confidence (${classification.confidence}): Please verify all extracted data.`);
  }

  safetyValidation(data);

  data._meta = {
    classification,
    warnings,
  };

  console.log("[4. resumeParser] Final Returned Data (Projects):", data.projects);

  return data;
};

// ===== SAFETY VALIDATION =====

const safetyValidation = (data) => {
  if (data.projects?.length) {
    for (const proj of data.projects) {
      if (/https?:\/\//i.test(proj.name)) {
        throw new Error("Not a valid resume structure");
      }
      if (/\b[a-zA-Z0-9-]+(?:\.[a-zA-Z]{3,}){1,}\b/.test(proj.name)) {
        throw new Error("Not a valid resume structure");
      }
    }
  }

  if (data.experience?.length) {
    for (const exp of data.experience) {
      const words = exp.company.split(/\s+/).filter(Boolean);
      if (words.length > 8) {
        throw new Error("Not a valid resume structure");
      }
      if (/^[A-Z][a-z]+ [A-Z][a-z]+(?: [A-Z][a-z]+){3,}$/.test(exp.company.trim())) {
        throw new Error("Not a valid resume structure");
      }
    }
  }

  if (data.skills?.length) {
    for (const cat of data.skills) {
      if (cat.items?.length) {
        for (const item of cat.items) {
          if (item.length <= 1) {
            throw new Error("Not a valid resume structure");
          }
          if (COMMON_WORDS.has(item.toLowerCase())) {
            throw new Error("Not a valid resume structure");
          }
        }
      }
    }
  }
};
