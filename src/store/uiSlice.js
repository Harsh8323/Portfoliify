import { createSlice } from '@reduxjs/toolkit';

const STEPS = ['landing', 'upload', 'review', 'template', 'preview', 'export'];

const getInitialUIState = () => ({
  step: 'landing',
  selectedTemplate: 'minimalLuxe',
  previewDevice: 'desktop',
});

const loadInitialState = () => {
  try {
    const serializedState = localStorage.getItem('portfoliify_ui_data');
    if (serializedState) {
      return JSON.parse(serializedState);
    }
  } catch (err) {
    console.error("Could not load UI state from localStorage", err);
  }
  return getInitialUIState();
};

const uiSlice = createSlice({
  name: 'ui',
  initialState: loadInitialState(),
  reducers: {
    setStep: (state, action) => {
      if (STEPS.includes(action.payload)) {
        state.step = action.payload;
      }
    },
    nextStep: (state) => {
      const currentIndex = STEPS.indexOf(state.step);
      if (currentIndex !== -1 && currentIndex < STEPS.length - 1) {
        state.step = STEPS[currentIndex + 1];
      }
    },
    prevStep: (state) => {
      const currentIndex = STEPS.indexOf(state.step);
      if (currentIndex > 0) {
        state.step = STEPS[currentIndex - 1];
      }
    },
    setSelectedTemplate: (state, action) => {
      state.selectedTemplate = action.payload;
    },
    setPreviewDevice: (state, action) => {
      if (['desktop', 'tablet', 'mobile'].includes(action.payload)) {
        state.previewDevice = action.payload;
      }
    },
    resetUI: () => {
      return getInitialUIState();
    },
  },
});

export const {
  setStep,
  nextStep,
  prevStep,
  setSelectedTemplate,
  setPreviewDevice,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
