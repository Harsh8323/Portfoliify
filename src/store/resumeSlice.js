import { createAction, createSlice } from '@reduxjs/toolkit'
import { cleanStrings, emptyResume, factories, normalizeResume } from '../lib/schema.js'

export const hydrate = createAction('app/hydrate')

const emptyMeta = () => ({ source: null, fileName: '', rawText: '', sections: [], pages: 0, importedAt: null })

const initialState = { data: emptyResume(), meta: emptyMeta() }

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    loadResume(state, { payload }) {
      state.data = normalizeResume(payload.data)
      state.meta = {
        ...emptyMeta(),
        source: payload.source || 'pdf',
        fileName: payload.fileName || '',
        rawText: payload.rawText || '',
        sections: payload.sections || [],
        pages: payload.pages || 0,
        importedAt: Date.now(),
      }
    },
    updateBasics(state, { payload }) {
      Object.assign(state.data.basics, cleanStrings(payload))
    },
    addItem: {
      reducer(state, { payload }) {
        const { section, item, index } = payload
        const list = state.data[section]
        if (typeof index === 'number') list.splice(index, 0, item)
        else list.push(item)
      },
      prepare(section, values = {}, index) {
        return { payload: { section, item: factories[section](cleanStrings(values)), index } }
      },
    },
    updateItem(state, { payload }) {
      const { section, id, patch } = payload
      const item = state.data[section].find((i) => i.id === id)
      if (item) Object.assign(item, cleanStrings(patch))
    },
    removeItem(state, { payload }) {
      const { section, id } = payload
      state.data[section] = state.data[section].filter((i) => i.id !== id)
    },
    moveItem(state, { payload }) {
      const { section, id, direction } = payload
      const list = state.data[section]
      const from = list.findIndex((i) => i.id === id)
      const to = from + direction
      if (from < 0 || to < 0 || to >= list.length) return
      const [item] = list.splice(from, 1)
      list.splice(to, 0, item)
    },
    resetResume() {
      return { data: emptyResume(), meta: emptyMeta() }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(hydrate, (state, { payload }) => {
      if (!payload?.resume) return state
      return { data: normalizeResume(payload.resume.data), meta: { ...emptyMeta(), ...payload.resume.meta } }
    })
  },
})

export const { loadResume, updateBasics, addItem, updateItem, removeItem, moveItem, resetResume } = resumeSlice.actions
export default resumeSlice.reducer
