import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import * as minimalLuxe from '../templates/minimalLuxe/index.jsx';
import * as instrumentMinimal from '../templates/instrumentMinimal/index.jsx';
import * as sidefolio from '../templates/sidefolio/index.jsx';
import * as neoBrutal from '../templates/neoBrutal/index.jsx';

const templates = {
  minimalLuxe,
  instrumentMinimal,
  sidefolio,
  neoBrutal
};

/**
 * Generates the complete file tree for a selected template and resume data
 * 
 * @param {string} templateKey The template key (e.g. 'minimalLuxe')
 * @param {object} resumeData The parsed resume JSON
 * @returns {object} Map of relative paths to file contents
 */
export const getTemplateFiles = (templateKey, resumeData) => {
  const template = templates[templateKey] || minimalLuxe;
  return template.generateFiles(resumeData);
};

/**
 * Packages the generated template files into a ZIP and triggers browser download
 * 
 * @param {string} templateKey The template key (e.g. 'midnightCosmos')
 * @param {object} resumeData The parsed resume JSON
 */
export const downloadPortfolioZip = async (templateKey, resumeData) => {
  try {
    const files = getTemplateFiles(templateKey, resumeData);
    const zip = new JSZip();
    
    // Iterate over the files and add them to the zip instance
    Object.entries(files).forEach(([path, content]) => {
      zip.file(path, content);
    });
    
    // Generate ZIP file as a blob
    const zipBlob = await zip.generateAsync({ 
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 } // Good balance of compression and speed
    });
    
    // Trigger download
    const filename = `${(resumeData.personalInfo.name || 'portfolio').toLowerCase().replace(/\s+/g, '-')}-website.zip`;
    saveAs(zipBlob, filename);
  } catch (error) {
    console.error('Error generating portfolio ZIP:', error);
    throw new Error('Failed to package your portfolio files. Please try again.');
  }
};
