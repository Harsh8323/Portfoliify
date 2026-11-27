import { readFileSync } from 'node:fs'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = new URL('../node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs', import.meta.url).href
const doc = await pdfjs.getDocument({ data: new Uint8Array(readFileSync(process.argv[2])), isEvalSupported: false, useSystemFonts: true, fontExtraProperties: true }).promise
const page = await doc.getPage(1)
await page.getOperatorList()
const c = await page.getTextContent()
const seen = new Set()
for (const it of c.items) {
  if (!it.fontName || seen.has(it.fontName)) continue
  seen.add(it.fontName)
  let f = null
  try { f = page.commonObjs.has(it.fontName) ? page.commonObjs.get(it.fontName) : 'MISSING' } catch (e) { f = 'ERR ' + e.message }
  console.log(it.fontName, JSON.stringify(c.styles[it.fontName]), typeof f === 'string' ? f : { name: f.name, loadedName: f.loadedName, bold: f.bold, black: f.black, italic: f.italic, keys: Object.keys(f).slice(0, 30) }, '|', it.str.slice(0, 30))
}
