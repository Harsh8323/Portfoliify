import pkg from '../../package.json'
import { getTemplate } from '../templates/registry.js'
import { initials } from '../templates/shared.jsx'

const sources = import.meta.glob('../templates/**/*.jsx', { query: '?raw', import: 'default', eager: true })

const source = (path) => {
  const code = sources[`../templates/${path}`]
  if (!code) throw new Error(`Missing template source: ${path}`)
  return code
}

const version = (name) => pkg.dependencies[name] || pkg.devDependencies[name]

export function slugify(text) {
  return (
    (text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'my'
  )
}

const escapeHtml = (s = '') => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

/** Replaces random ids with readable, stable ones and moves the avatar to a file. */
function cleanData(data, avatarPath) {
  const out = JSON.parse(JSON.stringify(data))
  for (const key of ['links', 'experience', 'education', 'projects', 'skills', 'certifications']) {
    out[key] = (out[key] || []).map((item, i) => ({ ...item, id: `${key}-${i + 1}` }))
  }
  out.experience.forEach((e) => (e.bullets = e.bullets.map((b) => b.trim()).filter(Boolean)))
  out.basics.avatar = avatarPath || ''
  return out
}

function dataUrlParts(dataUrl) {
  const m = /^data:(image\/[a-z+]+);base64,(.+)$/i.exec(dataUrl || '')
  if (!m) return null
  const ext = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[m[1]] || 'jpg'
  return { ext, base64: m[2] }
}

function favicon(name, accent) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${accent}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="600" fill="#fff">${escapeHtml(initials(name))}</text></svg>\n`
}

export function buildProjectFiles({ data, templateId, accent }) {
  const template = getTemplate(templateId)
  const slug = `${slugify(data.basics.name)}-portfolio`
  const avatar = dataUrlParts(data.basics.avatar)
  const avatarPath = avatar ? `/avatar.${avatar.ext}` : /^https?:/.test(data.basics.avatar) ? data.basics.avatar : ''
  const clean = cleanData(data, avatarPath)
  const title = [clean.basics.name || 'Portfolio', clean.basics.headline].filter(Boolean).join(' · ')
  const description = (clean.basics.summary || `${clean.basics.name}'s portfolio`).slice(0, 160)

  const files = {}

  files['package.json'] = `${JSON.stringify(
    {
      name: slug,
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
      dependencies: {
        'lucide-react': version('lucide-react'),
        motion: version('motion'),
        react: version('react'),
        'react-dom': version('react-dom'),
      },
      devDependencies: {
        '@tailwindcss/vite': version('@tailwindcss/vite'),
        '@vitejs/plugin-react': version('@vitejs/plugin-react'),
        tailwindcss: version('tailwindcss'),
        vite: version('vite'),
      },
    },
    null,
    2,
  )}\n`

  files['vite.config.js'] = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
`

  files['index.html'] = `<!doctype html>
<html lang="en" style="background:${template.background}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta name="theme-color" content="${template.background}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?${template.fonts}&display=swap" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`

  files['public/favicon.svg'] = favicon(clean.basics.name, accent)

  files['src/main.jsx'] = `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
`

  files['src/App.jsx'] = `import Portfolio from './templates/${template.id}/index.jsx'
import data, { theme } from './data.js'

export default function App() {
  return <Portfolio data={data} theme={theme} />
}
`

  files['src/index.css'] = `@import "tailwindcss";

html {
  scroll-behavior: smooth;
  background: ${template.background};
  color-scheme: ${template.dark ? 'dark' : 'light'};
}
`

  files['src/data.js'] = `// Your portfolio content. Edit anything here and the site updates instantly while \`npm run dev\` is running.

export const theme = ${JSON.stringify({ accent }, null, 2)}

const data = ${JSON.stringify(clean, null, 2)}

export default data
`

  files['src/templates/shared.jsx'] = source('shared.jsx')
  files[`src/templates/${template.id}/index.jsx`] = source(`${template.id}/index.jsx`)

  files['.gitignore'] = `node_modules
dist
*.local
.DS_Store
`

  files['README.md'] = `# ${clean.basics.name || 'My'} · Portfolio

A personal portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Motion** and **Lucide** icons.
Template: **${template.name}** (${template.tagline.toLowerCase()}).

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

\`\`\`bash
npm install
npm run dev
\`\`\`

Then open http://localhost:5173.

## Edit your content

Everything lives in [\`src/data.js\`](src/data.js): your details, experience, projects, skills and the accent color.
Save the file and the page reloads with your changes.

To change your photo, replace the file in \`public/\` and update \`basics.avatar\` in \`src/data.js\`.

## Project structure

\`\`\`
├── index.html              # Page title, meta tags and fonts
├── public/                 # Static files (favicon, photo)
└── src/
    ├── App.jsx             # Renders the template with your data
    ├── data.js             # your content lives here
    ├── index.css           # Tailwind CSS entry
    └── templates/
        ├── shared.jsx      # Small helpers and icons
        └── ${template.id}/index.jsx  # The ${template.name} template
\`\`\`

## Deploy

Build a static site with:

\`\`\`bash
npm run build
\`\`\`

The output is in \`dist/\`. Some easy, free options:

- **Vercel**: push this folder to GitHub, then import it at https://vercel.com/new. The defaults work.
- **Netlify**: drag and drop the \`dist\` folder onto https://app.netlify.com/drop.
- **Cloudflare Pages**: connect your repo, set the build command to \`npm run build\` and the output directory to \`dist\`.
- **GitHub Pages**: set \`base: '/<repo-name>/'\` in \`vite.config.js\`, build, and publish \`dist\`.

---

Generated with Portfoliify.
`

  const binary = {}
  if (avatar) binary[`public${avatarPath}`] = avatar.base64

  return { slug, files, binary, template }
}

export async function buildPortfolioZip(options) {
  const { slug, files, binary } = buildProjectFiles(options)
  const { default: JSZip } = await import('jszip')
  const zip = new JSZip()
  const root = zip.folder(slug)
  for (const [path, content] of Object.entries(files)) root.file(path, content)
  for (const [path, base64] of Object.entries(binary)) root.file(path, base64, { base64: true })
  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } })
  return { blob, fileName: `${slug}.zip`, slug, paths: [...Object.keys(files), ...Object.keys(binary)].sort() }
}

export function saveBlob(blob, fileName) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
