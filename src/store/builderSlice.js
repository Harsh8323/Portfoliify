import { createSlice } from '@reduxjs/toolkit'
import { hydrate } from './resumeSlice.js'

const initialState = {
  templateId: 'aurora',
  accents: {},
  device: 'desktop',
  exportCount: 0,
}

const builderSlice = createSlice({
  name: 'builder',
  initialState,
  reducers: {
    setTemplate(state, { payload }) {
      state.templateId = payload
    },
    setAccent(state, { payload }) {
      state.accents[payload.templateId] = payload.color
    },
    resetAccent(state, { payload }) {
      delete state.accents[payload]
    },
    setDevice(state, { payload }) {
      state.device = payload
    },
    markExported(state) {
      state.exportCount += 1
    },
    resetBuilder() {
      return initialState
    },
  },
  extraReducers: (builder) => {
    builder.addCase(hydrate, (state, { payload }) => (payload?.builder ? { ...initialState, ...payload.builder } : state))
  },
})

export const { setTemplate, setAccent, resetAccent, setDevice, markExported, resetBuilder } = builderSlice.actions
export default builderSlice.reducer
