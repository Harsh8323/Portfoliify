import Editorial from './editorial/index.jsx'
import Aurora from './aurora/index.jsx'
import Bento from './bento/index.jsx'
import Compass from './compass/index.jsx'

export const templates = [
  {
    id: 'aurora',
    name: 'Aurora',
    tagline: 'Dark, oversized type, work first',
    description: 'A dark page with an oversized name under a soft accent glow, a row of key figures, large project rows and a typeset toolkit.',
    Component: Aurora,
    defaultAccent: '#5fc9a0',
    accents: ['#5fc9a0', '#7cc4e8', '#a3d977', '#f2c46d', '#f08a6c', '#e889b5', '#e8e4da', '#9d8cf0'],
    background: '#0e0f12',
    dark: true,
    fonts: 'family=Inter:wght@300..800&family=Space+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..600',
    tags: ['Dark', 'Timeline'],
  },
  {
    id: 'editorial',
    name: 'Editorial',
    tagline: 'Magazine layout, serif on paper',
    description: 'A magazine-style page on warm paper with a masthead, a contents list, a drop-cap introduction, columned experience and a featured project.',
    Component: Editorial,
    defaultAccent: '#c2410c',
    accents: ['#c2410c', '#b91c1c', '#be185d', '#7c3aed', '#1d4ed8', '#0f766e', '#15803d', '#1c1917'],
    background: '#f4f0e8',
    dark: false,
    fonts: 'family=Inter:wght@300..800&family=Instrument+Serif:ital@0;1',
    tags: ['Light', 'Serif'],
  },
  {
    id: 'bento',
    name: 'Bento',
    tagline: 'Playful, card grid',
    description: 'A grid of rounded cards for intro, contact, links, experience and skills, followed by large numbered project cards.',
    Component: Bento,
    defaultAccent: '#f0603c',
    accents: ['#f0603c', '#f59e0b', '#16a34a', '#0ea5e9', '#2563eb', '#db2777', '#7c3aed', '#18181b'],
    background: '#f3f3ef',
    dark: false,
    fonts: 'family=DM+Sans:opsz,wght@9..40,400..700&family=Bricolage+Grotesque:opsz,wght@12..96,400..800',
    tags: ['Light', 'Cards'],
  },
  {
    id: 'compass',
    name: 'Compass',
    tagline: 'Split layout, sticky navigation',
    description: 'Your name, a numbered section index and your contact details stay fixed on the left while a timeline, project cards and skills scroll on the right.',
    Component: Compass,
    defaultAccent: '#e0b062',
    accents: ['#e0b062', '#7fb8d8', '#6fcf9f', '#f08c5a', '#e8e4da', '#5ec8c2', '#e58a9a', '#a99bf0'],
    background: '#0b1120',
    dark: true,
    fonts: 'family=Inter:wght@300..800&family=JetBrains+Mono:wght@400..600',
    tags: ['Dark', 'Sidebar'],
  },
]

export const getTemplate = (id) => templates.find((t) => t.id === id) || templates[0]

export const accentFor = (templateId, accents = {}) => accents[templateId] || getTemplate(templateId).defaultAccent
