import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import * as lucide from 'lucide-react'
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
const missing = []
for (const f of walk('src').filter((f) => /\.(jsx?|mjs)$/.test(f))) {
  const src = readFileSync(f, 'utf8')
  for (const m of src.matchAll(/import\s*\{([^}]+)\}\s*from\s*'lucide-react'/g)) {
    for (const raw of m[1].split(',')) {
      const name = raw.trim().split(/\s+as\s+/)[0]
      if (name && !(name in lucide)) missing.push(`${f}: ${name}`)
    }
  }
}
console.log(missing.length ? missing.join('\n') : 'all icons ok')
