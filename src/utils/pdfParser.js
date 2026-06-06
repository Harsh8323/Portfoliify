import * as pdfjsLib from 'pdfjs-dist';

// Point PDF.js worker to a reliable unpkg CDN matching the library version
const version = pdfjsLib.version || '4.0.370';
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;

/**
 * Extracts text from a PDF file as an ArrayBuffer.
 * Sorts elements by Y coordinate descending (lines) and X coordinate ascending (reading order).
 * 
 * @param {ArrayBuffer} arrayBuffer The uploaded PDF file binary
 * @returns {Promise<string>} The parsed text content
 */
export const extractTextFromPdf = async (arrayBuffer) => {
  try {
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const items = textContent.items;
      
      if (!items || items.length === 0) continue;

      // Group text items by Y coordinate (lines)
      // item.transform is [scaleX, skewY, skewX, scaleY, x, y]
      const linesMap = {};
      items.forEach(item => {
        if (!item.str || !item.str.trim()) return;
        
        const y = Math.round(item.transform[5] / 4) * 4; // 4px vertical tolerance for lines
        if (!linesMap[y]) {
          linesMap[y] = [];
        }
        linesMap[y].push(item);
      });
      
      // Sort Y coordinates descending (top of page has highest Y coordinate in PDF space)
      const sortedY = Object.keys(linesMap)
        .map(Number)
        .sort((a, b) => b - a);
      
      const pageText = sortedY
        .map(y => {
          // Sort items on the same line horizontally (left to right)
          const lineItems = linesMap[y].sort((a, b) => a.transform[4] - b.transform[4]);
          return lineItems.map(item => item.str).join(' ');
        })
        .join('\n');
      
      fullText += pageText + '\n';
    }
    
    return fullText;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to extract text from PDF. The file may be scanned or secured.');
  }
};
