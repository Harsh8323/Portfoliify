import { configureStore } from '@reduxjs/toolkit'
import resume, { hydrate } from './resumeSlice.js'
import builder from './builderSlice.js'

export const STORAGE_KEY = 'folio:state:v1'

function readSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const store = configureStore({
  reducer: { resume, builder },
})

const saved = readSaved()
if (saved) store.dispatch(hydrate(saved))

/** Saves state to localStorage so progress survives reloads and preview iframes can read it. */
export function startPersistence() {
  let timer = null
  let last = readSaved() ? localStorage.getItem(STORAGE_KEY) : null
  const save = () => {
    const { resume, builder } = store.getState()
    const json = JSON.stringify({ resume, builder })
    if (json === last) return
    last = json
    try {
      localStorage.setItem(STORAGE_KEY, json)
    } catch {
      /* quota exceeded: keep working in memory */
    }
  }
  // Hydrating normalizes what was saved (older copy, stray dashes), so write that back once
  if (last) save()
  return store.subscribe(() => {
    clearTimeout(timer)
    timer = setTimeout(save, 120)
  })
}

/** Used by the preview iframe: re-reads state whenever the editor window saves. */
export function followExternalChanges() {
  const onStorage = (e) => {
    if (e.key !== STORAGE_KEY || !e.newValue) return
    try {
      store.dispatch(hydrate(JSON.parse(e.newValue)))
    } catch {
      /* ignore malformed state */
    }
  }
  window.addEventListener('storage', onStorage)
  return () => window.removeEventListener('storage', onStorage)
}
