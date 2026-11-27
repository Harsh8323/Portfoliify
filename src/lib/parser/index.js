import * as pdfjs from 'pdfjs-dist'
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { extractLines } from './extract.js'
import { parseResume } from './parse.js'

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc

export async function parsePdfFile(file) {
  const buffer = await file.arrayBuffer()
  const extracted = await extractLines(pdfjs, new Uint8Array(buffer))
  const { data, sections } = parseResume(extracted)
  return { data, sections, rawText: extracted.text, pages: extracted.pages }
}
