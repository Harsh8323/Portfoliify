import { describe, test, expect } from 'vitest';
import { classifyDocument } from '../resumeDetector.js';
import { parseResumeText } from '../resumeParser.js';
import { extractSections } from '../sectionParser.js';
import { TEST_CASES } from './testFixtures.js';

describe('Resume Parser - Classification', () => {
  for (const tc of TEST_CASES) {
    test(`${tc.label} — classification`, () => {
      const result = classifyDocument(tc.input);

      if (tc.expected.isResume) {
        expect(result.isResume).toBe(true);
        if (tc.expected.minConfidence !== undefined) {
          expect(result.confidence).toBeGreaterThanOrEqual(tc.expected.minConfidence);
        }
        if (tc.expected.maxConfidence !== undefined) {
          expect(result.confidence).toBeLessThanOrEqual(tc.expected.maxConfidence);
        }
        // Verify name extraction
        if (tc.expected.name) {
          expect(result.name.toLowerCase()).toBe(tc.expected.name.toLowerCase());
        }
      } else {
        expect(result.isResume).toBe(false);
        if (tc.expected.maxConfidence !== undefined) {
          expect(result.confidence).toBeLessThanOrEqual(tc.expected.maxConfidence);
        }
      }

      console.log(`  ${tc.label}: confidence=${result.confidence}, isResume=${result.isResume}, name="${result.name}", signals=`, result.signals);
    });
  }
});

describe('Resume Parser - Section Detection', () => {
  for (const tc of TEST_CASES) {
    test(`${tc.label} — sections`, () => {
      const lines = tc.input.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      const sections = extractSections(lines);

      // Most resumes have experience or education sections
      // (minimal resume with only contact info is a valid exception)
      if (tc.expected.isResume && tc.id !== 'minimal-resume') {
        const hasExpOrEdu = sections.experience || sections.education;
        expect(!!hasExpOrEdu).toBe(true);
      }

      console.log(`  ${tc.label}: sections=`, Object.keys(sections));
    });
  }
});

describe('Resume Parser - Full Parse', () => {
  for (const tc of TEST_CASES) {
    test(`${tc.label} — parse`, () => {
      if (!tc.expected.isResume) {
        // Non-resumes should throw
        expect(() => parseResumeText(tc.input)).toThrow();
        return;
      }

      let data;
      try {
        data = parseResumeText(tc.input);
      } catch (e) {
        // Minimal resume might throw if it truly can't extract experience/education
        if (tc.id === 'minimal-resume') {
          console.log(`  ${tc.label}: threw (expected for minimal) — ${e.message}`);
          return;
        }
        throw e;
      }

      // Name
      if (tc.expected.name) {
        expect(data.personalInfo.name.toLowerCase()).toBe(tc.expected.name.toLowerCase());
      }

      // Email
      if (tc.expected.email) {
        expect(data.personalInfo.email.toLowerCase()).toBe(tc.expected.email.toLowerCase());
      }

      // Experience count
      if (typeof tc.expected.experienceCount === 'number') {
        expect(data.experience.length).toBe(tc.expected.experienceCount);
      } else if (tc.expected.experienceCount) {
        expect(data.experience.length).toBeGreaterThanOrEqual(tc.expected.experienceCount.min);
        expect(data.experience.length).toBeLessThanOrEqual(tc.expected.experienceCount.max);
      }

      // Education count
      if (tc.expected.educationCount !== undefined) {
        expect(data.education.length).toBe(tc.expected.educationCount);
      }

      // Skills count
      if (tc.expected.skillsCount) {
        let totalItems = 0;
        for (const cat of data.skills) {
          totalItems += cat.items.length;
        }
        expect(totalItems).toBeGreaterThanOrEqual(tc.expected.skillsCount.min);
        expect(totalItems).toBeLessThanOrEqual(tc.expected.skillsCount.max);
      }

      // Projects count
      if (tc.expected.projectsCount !== undefined) {
        expect(data.projects.length).toBe(tc.expected.projectsCount);
      }

      // Verify no hallucinated fields
      for (const exp of data.experience) {
        expect(exp.company).toBeTruthy();
        expect(exp.position).toBeTruthy();
        expect(exp.company.split(/\s+/).length).toBeLessThanOrEqual(8);
      }

      for (const edu of data.education) {
        expect(edu.institution || edu.degree).toBeTruthy();
      }

      console.log(`  ${tc.label}: name="${data.personalInfo.name}", email="${data.personalInfo.email}", exp=${data.experience.length}, edu=${data.education.length}, projects=${data.projects.length}`);
      if (data._meta?.warnings?.length) {
        console.log(`  warnings: ${data._meta.warnings.join('; ')}`);
      }
    });
  }
});
