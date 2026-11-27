import { readFileSync } from 'node:fs'
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs'
import { extractLines } from '../src/lib/parser/extract.js'
import { parseResume } from '../src/lib/parser/parse.js'

pdfjs.GlobalWorkerOptions.workerSrc = new URL('../node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs', import.meta.url).href

const file = process.argv[2]
const showLines = process.argv.includes('--lines')
const ex = await extractLines(pdfjs, new Uint8Array(readFileSync(file)))
if (showLines) {
  for (const l of ex.lines) console.log(`${l.bold ? 'B' : ' '} x=${l.x.toFixed(0).padStart(3)} s=${l.size.toFixed(1)} g=${l.gap.toFixed(1)} | ${l.text.replace(/\t/g, ' ⇥ ')}${l.links.length ? '  ' + l.links.join(',') : ''}`)
}
const { data, sections } = parseResume(ex)
const strip = (o) => JSON.parse(JSON.stringify(o, (k, v) => (k === 'id' ? undefined : v)))
console.log(JSON.stringify({ sections, ...strip(data) }, null, 1))
