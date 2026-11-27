const PUA = /[\uE000-\uF8FF\uFFFD]/g

function cleanText(s) {
  return s
    .replace(PUA, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/[\u200b-\u200d\ufeff]/g, '')
    .replace(/ﬁ/g, 'fi')
    .replace(/ﬂ/g, 'fl')
    .replace(/ﬀ/g, 'ff')
}

function fontInfo(page, fontName, styles) {
  let name = ''
  try {
    if (page.commonObjs.has(fontName)) {
      const font = page.commonObjs.get(fontName)
      name = font?.name || font?.loadedName || ''
      if (font?.bold || font?.black) name += '-Bold'
    }
  } catch {
    /* font not resolved yet; fall back to style family */
  }
  const family = styles?.[fontName]?.fontFamily || ''
  const full = `${name} ${family}`
  return { name: full, bold: /bold|black|heavy|semibold|demi|extrabold/i.test(full) }
}

/**
 * Reads a PDF and returns visual lines with geometry and font hints.
 * `pdfjs` is injected so the same code runs in the browser and in Node.
 */
export async function extractLines(pdfjs, data) {
  const doc = await pdfjs.getDocument({ data, isEvalSupported: false, useSystemFonts: true, fontExtraProperties: true }).promise
  const lines = []
  const links = []

  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p)
    try {
      // Resolves font objects so bold weights can be detected from font names.
      await page.getOperatorList()
    } catch {
      /* ignore */
    }
    const content = await page.getTextContent()
    const annots = await page.getAnnotations().catch(() => [])
    const pageLinks = annots
      .filter((a) => a.subtype === 'Link' && (a.url || a.unsafeUrl))
      .map((a) => ({ url: a.url || a.unsafeUrl, rect: a.rect }))
    pageLinks.forEach((l) => links.push(l.url))

    const items = []
    for (const it of content.items) {
      if (typeof it.str !== 'string') continue
      const str = cleanText(it.str)
      if (!str.trim()) continue
      const [a, b, , d, x, y] = it.transform
      const size = Math.abs(d) || Math.hypot(a, b) || it.height || 10
      const font = fontInfo(page, it.fontName, content.styles)
      items.push({ str, x, y, w: it.width, size, bold: font.bold })
    }

    items.sort((m, n) => n.y - m.y || m.x - n.x)
    const groups = []
    for (const it of items) {
      const g = groups.find((gr) => Math.abs(gr.y - it.y) <= Math.max(2, Math.min(gr.size, it.size) * 0.45))
      if (g) {
        g.items.push(it)
        g.size = Math.max(g.size, it.size)
      } else {
        groups.push({ y: it.y, size: it.size, items: [it] })
      }
    }
    groups.sort((m, n) => n.y - m.y)

    for (const g of groups) {
      g.items.sort((m, n) => m.x - n.x)
      let text = ''
      let prevEnd = null
      let boldChars = 0
      let totalChars = 0
      const sizes = {}
      for (const it of g.items) {
        if (prevEnd !== null) {
          const gap = it.x - prevEnd
          if (gap > it.size * 2.2) text += '\t'
          else if (gap > it.size * 0.18 && !text.endsWith(' ') && !it.str.startsWith(' ')) text += ' '
        }
        text += it.str
        prevEnd = it.x + it.w
        const len = it.str.trim().length
        totalChars += len
        if (it.bold) boldChars += len
        const key = Math.round(it.size * 2) / 2
        sizes[key] = (sizes[key] || 0) + len
      }
      text = text.replace(/[ ]{2,}/g, ' ').replace(/ *\t */g, '\t').trim()
      if (!text) continue
      const size = Number(Object.entries(sizes).sort((m, n) => n[1] - m[1])[0][0])
      const x = g.items[0].x
      const lineLinks = pageLinks
        .filter((l) => {
          const [x1, y1, x2, y2] = l.rect
          const top = Math.max(y1, y2)
          const bottom = Math.min(y1, y2)
          return g.y + size * 0.5 >= bottom && g.y <= top + 1 && x2 >= x - 2
        })
        .map((l) => l.url)
      lines.push({ text, x, y: g.y, size, bold: totalChars > 0 && boldChars / totalChars > 0.6, page: p, links: lineLinks })
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const prev = lines[i - 1]
    const cur = lines[i]
    cur.gap = prev && prev.page === cur.page ? (prev.y - cur.y) / Math.max(cur.size, 1) : 2
  }

  const text = lines.map((l) => l.text.replace(/\t/g, '   ')).join('\n')
  return { lines, links: [...new Set(links)], text, pages: doc.numPages }
}
