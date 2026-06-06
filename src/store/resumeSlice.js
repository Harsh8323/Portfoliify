import { createSlice } from '@reduxjs/toolkit';

const getInitialResumeState = () => ({
  personalInfo: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
});

const loadInitialState = () => {
  try {
    const serializedState = localStorage.getItem('portfoliify_resume_data');
    if (serializedState) {
      return JSON.parse(serializedState);
    }
  } catch (err) {
    console.error("Could not load state from localStorage", err);
  }
  return getInitialResumeState();
};

const resumeSlice = createSlice({
  name: 'resume',
  initialState: loadInitialState(),
  reducers: {
    setResumeData: (state, action) => {
      console.log("[1. Reducer] setResumeData payload.projects:", action.payload.projects?.length, JSON.stringify(action.payload.projects));
      console.log("[1. Reducer] state (before) projects:", state.projects?.length);
      const result = { ...state, ...action.payload };
      console.log("[1. Reducer] state (after) projects:", result.projects?.length);
      return result;
    },
    updatePersonalInfo: (state, action) => {
      state.personalInfo = { ...state.personalInfo, ...action.payload };
    },
    // Experience Reducers
    addExperience: (state) => {
      state.experience.push({
        id: crypto.randomUUID(),
        company: 'New Company',
        position: 'Software Engineer',
        startDate: '',
        endDate: '',
        description: ['Job responsibility / accomplishment'],
        current: false,
      });
    },
    updateExperience: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.experience.findIndex(item => item.id === id);
      if (index !== -1) {
        state.experience[index] = { ...state.experience[index], ...updates };
      }
    },
    deleteExperience: (state, action) => {
      state.experience = state.experience.filter(item => item.id !== action.payload);
    },
    // Education Reducers
    addEducation: (state) => {
      state.education.push({
        id: crypto.randomUUID(),
        institution: 'University Name',
        degree: 'Bachelor of Science',
        field: 'Computer Science',
        startDate: '',
        endDate: '',
        gpa: '',
      });
    },
    updateEducation: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.education.findIndex(item => item.id === id);
      if (index !== -1) {
        state.education[index] = { ...state.education[index], ...updates };
      }
    },
    deleteEducation: (state, action) => {
      state.education = state.education.filter(item => item.id !== action.payload);
    },
    // Skills Reducers
    setSkills: (state, action) => {
      state.skills = action.payload;
    },
    addSkillCategory: (state, action) => {
      state.skills.push({
        category: action.payload || 'New Category',
        items: [],
      });
    },
    updateSkillCategory: (state, action) => {
      const { index, category } = action.payload;
      if (state.skills[index]) {
        state.skills[index].category = category;
      }
    },
    addSkillItem: (state, action) => {
      const { categoryIndex, item } = action.payload;
      if (state.skills[categoryIndex] && !state.skills[categoryIndex].items.includes(item)) {
        state.skills[categoryIndex].items.push(item);
      }
    },
    removeSkillItem: (state, action) => {
      const { categoryIndex, item } = action.payload;
      if (state.skills[categoryIndex]) {
        state.skills[categoryIndex].items = state.skills[categoryIndex].items.filter(i => i !== item);
      }
    },
    deleteSkillCategory: (state, action) => {
      state.skills.splice(action.payload, 1);
    },
    // Projects Reducers
    addProject: (state) => {
      state.projects.push({
        id: crypto.randomUUID(),
        name: 'Project Name',
        description: 'Describe the goal, challenges and results of this project.',
        technologies: ['React', 'Tailwind CSS'],
        link: '',
      });
    },
    updateProject: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.projects.findIndex(item => item.id === id);
      if (index !== -1) {
        state.projects[index] = { ...state.projects[index], ...updates };
      }
    },
    deleteProject: (state, action) => {
      state.projects = state.projects.filter(item => item.id !== action.payload);
    },
    // Certifications Reducers
    addCertification: (state) => {
      state.certifications.push({
        id: crypto.randomUUID(),
        name: 'Certification Name',
        issuer: 'Issuing Organization',
        date: '',
      });
    },
    updateCertification: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.certifications.findIndex(item => item.id === id);
      if (index !== -1) {
        state.certifications[index] = { ...state.certifications[index], ...updates };
      }
    },
    deleteCertification: (state, action) => {
      state.certifications = state.certifications.filter(item => item.id !== action.payload);
    },
    // Reset Reducer
    resetResumeData: () => {
      return getInitialResumeState();
    },
  },
});

export const {
  setResumeData,
  updatePersonalInfo,
  addExperience,
  updateExperience,
  deleteExperience,
  addEducation,
  updateEducation,
  deleteEducation,
  setSkills,
  addSkillCategory,
  updateSkillCategory,
  addSkillItem,
  removeSkillItem,
  deleteSkillCategory,
  addProject,
  updateProject,
  deleteProject,
  addCertification,
  updateCertification,
  deleteCertification,
  resetResumeData,
} = resumeSlice.actions;

export default resumeSlice.reducer;
