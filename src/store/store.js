import { configureStore } from '@reduxjs/toolkit';
import resumeReducer from './resumeSlice';
import uiReducer from './uiSlice';

// Middleware to sync state changes to localStorage automatically
const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  try {
    const state = store.getState();
    localStorage.setItem('portfoliify_resume_data', JSON.stringify(state.resume));
    localStorage.setItem('portfoliify_ui_data', JSON.stringify(state.ui));
  } catch (err) {
    console.error("Could not save state to localStorage", err);
  }
  return result;
};

export const store = configureStore({
  reducer: {
    resume: resumeReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Let us store simple client-side structured resume objects safely
    }).concat(localStorageMiddleware),
});
