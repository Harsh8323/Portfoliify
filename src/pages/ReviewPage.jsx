import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  updatePersonalInfo,
  addExperience, updateExperience, deleteExperience,
  addEducation, updateEducation, deleteEducation,
  addSkillCategory, updateSkillCategory, deleteSkillCategory, addSkillItem, removeSkillItem,
  addProject, updateProject, deleteProject,
  addCertification, updateCertification, deleteCertification
} from '../store/resumeSlice';
import { nextStep, prevStep } from '../store/uiSlice';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/UI/GlassCard';
import Button from '../components/UI/Button';
import {
  User, Briefcase, FolderGit2, Code, GraduationCap,
  Trash2, Plus, X, ArrowLeft, ArrowRight, Award
} from 'lucide-react';

const TABS = [
  { id: 'personal', label: 'Profile', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'education', label: 'Education', icon: GraduationCap },
];

const inputClass = "w-full px-3 py-2 rounded-lg bg-white border border-[#BFB2A5] focus:border-[#322C26] outline-none text-[#292620] text-[13px] transition-colors placeholder:text-[#685F55]";
const labelClass = "block text-[12px] font-medium text-[#524A42] mb-1.5";

/**
 * Review page — tabbed form for editing parsed resume data.
 */
const ReviewPage = () => {
  const dispatch = useDispatch();
  const resume = useSelector((state) => state.resume);
  console.log("[5. ReviewPage] UI Received Props (resume state projects):", resume.projects);
  const [activeTab, setActiveTab] = useState('personal');
  const [newSkillText, setNewSkillText] = useState({});

  const handlePersonalChange = (field, val) => {
    dispatch(updatePersonalInfo({ [field]: val }));
  };

  const renderPersonal = () => (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="md:col-span-2">
        <label className={labelClass}>Full name</label>
        <input
          type="text"
          value={resume.personalInfo.name}
          onChange={(e) => handlePersonalChange('name', e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Job title</label>
        <input
          type="text"
          value={resume.personalInfo.title}
          onChange={(e) => handlePersonalChange('title', e.target.value)}
          className={inputClass}
          placeholder="e.g. Senior Software Engineer"
        />
      </div>
      <div>
        <label className={labelClass}>Location</label>
        <input
          type="text"
          value={resume.personalInfo.location}
          onChange={(e) => handlePersonalChange('location', e.target.value)}
          className={inputClass}
          placeholder="e.g. San Francisco, CA"
        />
      </div>
      <div>
        <label className={labelClass}>Email</label>
        <input
          type="email"
          value={resume.personalInfo.email}
          onChange={(e) => handlePersonalChange('email', e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Phone</label>
        <input
          type="text"
          value={resume.personalInfo.phone}
          onChange={(e) => handlePersonalChange('phone', e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>LinkedIn</label>
        <input
          type="text"
          value={resume.personalInfo.linkedin}
          onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
          className={inputClass}
          placeholder="linkedin.com/in/username"
        />
      </div>
      <div>
        <label className={labelClass}>GitHub</label>
        <input
          type="text"
          value={resume.personalInfo.github}
          onChange={(e) => handlePersonalChange('github', e.target.value)}
          className={inputClass}
          placeholder="github.com/username"
        />
      </div>
      <div className="md:col-span-2">
        <label className={labelClass}>Website</label>
        <input
          type="text"
          value={resume.personalInfo.website}
          onChange={(e) => handlePersonalChange('website', e.target.value)}
          className={inputClass}
          placeholder="https://mysite.com"
        />
      </div>
      <div className="md:col-span-2">
        <label className={labelClass}>Summary</label>
        <textarea
          rows="4"
          value={resume.personalInfo.summary}
          onChange={(e) => handlePersonalChange('summary', e.target.value)}
          className={`${inputClass} resize-none leading-relaxed`}
        />
      </div>
    </div>
  );

  const renderExperience = () => (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#524A42]">{resume.experience.length} entries</span>
        <Button variant="secondary" onClick={() => dispatch(addExperience())} icon={<Plus size={16} />} iconPosition="left" className="text-[12px] px-3 py-1.5">
          Add
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {resume.experience.map((job, idx) => (
          <div key={job.id} className="border border-[#D9D1C7] bg-[#F2EEE7] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#D9D1C7]">
              <span className="text-[13px] font-medium text-[#292620]">Position {idx + 1}</span>
              <button
                onClick={() => dispatch(deleteExperience(job.id))}
                className="p-1.5 rounded-md hover:bg-[#FEF2F2] text-[#685F55] hover:text-[#B33137] transition-colors cursor-pointer"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Company</label>
                <input type="text" value={job.company}
                  onChange={(e) => dispatch(updateExperience({ id: job.id, updates: { company: e.target.value } }))}
                  className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Role</label>
                <input type="text" value={job.position}
                  onChange={(e) => dispatch(updateExperience({ id: job.id, updates: { position: e.target.value } }))}
                  className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Start date</label>
                <input type="text" value={job.startDate} placeholder="e.g. June 2021"
                  onChange={(e) => dispatch(updateExperience({ id: job.id, updates: { startDate: e.target.value } }))}
                  className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>End date</label>
                <div className="flex items-center gap-3">
                  <input type="text" value={job.endDate} disabled={job.current}
                    placeholder={job.current ? 'Present' : 'e.g. Jan 2023'}
                    onChange={(e) => dispatch(updateExperience({ id: job.id, updates: { endDate: e.target.value } }))}
                    className={`flex-1 ${inputClass} disabled:opacity-50`} />
                  <label className="flex items-center gap-1.5 text-[12px] text-[#524A42] cursor-pointer select-none whitespace-nowrap">
                    <input type="checkbox" checked={job.current}
                      onChange={(e) => dispatch(updateExperience({ id: job.id, updates: { current: e.target.checked, endDate: e.target.checked ? 'Present' : '' } }))}
                      className="accent-[#322C26] rounded" />
                    Current
                  </label>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Responsibilities (one per line)</label>
                <textarea rows="3" value={job.description.join('\n')}
                  onChange={(e) => dispatch(updateExperience({ id: job.id, updates: { description: e.target.value.split('\n') } }))}
                  className={`${inputClass} resize-none leading-relaxed`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#524A42]">{resume.projects.length} projects</span>
        <Button variant="secondary" onClick={() => dispatch(addProject())} icon={<Plus size={16} />} iconPosition="left" className="text-[12px] px-3 py-1.5">
          Add
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {resume.projects.map((proj, idx) => (
          <div key={proj.id} className="border border-[#D9D1C7] bg-[#F2EEE7] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#D9D1C7]">
              <span className="text-[13px] font-medium text-[#292620]">Project {idx + 1}</span>
              <button
                onClick={() => dispatch(deleteProject(proj.id))}
                className="p-1.5 rounded-md hover:bg-[#FEF2F2] text-[#685F55] hover:text-[#B33137] transition-colors cursor-pointer"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Name</label>
                <input type="text" value={proj.name}
                  onChange={(e) => dispatch(updateProject({ id: proj.id, updates: { name: e.target.value } }))}
                  className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>URL</label>
                <input type="text" value={proj.link} placeholder="https://..."
                  onChange={(e) => dispatch(updateProject({ id: proj.id, updates: { link: e.target.value } }))}
                  className={inputClass} />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Description</label>
                <textarea rows="3" value={proj.description}
                  onChange={(e) => dispatch(updateProject({ id: proj.id, updates: { description: e.target.value } }))}
                  className={`${inputClass} resize-none leading-relaxed`} />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Technologies (comma separated)</label>
                <input type="text" value={proj.technologies.join(', ')}
                  onChange={(e) => dispatch(updateProject({ id: proj.id, updates: { technologies: e.target.value.split(',').map(s => s.trim()).filter(Boolean) } }))}
                  className={inputClass} placeholder="React, Node.js, PostgreSQL" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const handleAddSkillItem = (catIndex) => {
    const item = newSkillText[catIndex];
    if (item?.trim()) {
      dispatch(addSkillItem({ categoryIndex: catIndex, item: item.trim() }));
      setNewSkillText({ ...newSkillText, [catIndex]: '' });
    }
  };

  const handleAddCategory = () => {
    const cat = window.prompt('Category name (e.g. Infrastructure):');
    if (cat?.trim()) {
      dispatch(addSkillCategory(cat.trim()));
    }
  };

  const renderSkills = () => (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-[#524A42]">{resume.skills.length} categories</span>
        <Button variant="secondary" onClick={handleAddCategory} icon={<Plus size={16} />} iconPosition="left" className="text-[12px] px-3 py-1.5">
          Add category
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {resume.skills.map((cat, idx) => (
          <div key={idx} className="border border-[#D9D1C7] bg-[#F2EEE7] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#D9D1C7]">
              <input
                type="text"
                value={cat.category}
                onChange={(e) => dispatch(updateSkillCategory({ index: idx, category: e.target.value }))}
                className="bg-transparent font-semibold text-[#292620] text-[14px] border-b border-transparent focus:border-[#322C26] outline-none"
              />
              <button
                onClick={() => dispatch(deleteSkillCategory(idx))}
                className="p-1 rounded-md hover:bg-[#FEF2F2] text-[#685F55] hover:text-[#B33137] cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Skill pills */}
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#D9D1C7] text-[#292620] text-[12px] font-medium cursor-pointer hover:border-[#B33137] hover:bg-[#FEF2F2] hover:text-[#B33137] transition-colors shadow-[var(--shadow-xs)]"
                  onClick={() => dispatch(removeSkillItem({ categoryIndex: idx, item: skill }))}
                >
                  {skill}
                  <X size={10} className="text-[#685F55]" />
                </span>
              ))}
            </div>

            {/* Add skill input */}
            <div className="flex gap-2 pt-2 border-t border-[#D9D1C7]">
              <input
                type="text"
                placeholder="Add skill..."
                value={newSkillText[idx] || ''}
                onChange={(e) => setNewSkillText({ ...newSkillText, [idx]: e.target.value })}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkillItem(idx)}
                className={`flex-1 text-[12px] ${inputClass}`}
              />
              <button
                onClick={() => handleAddSkillItem(idx)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-[#D9D1C7] text-[#524A42] hover:text-[#292620] hover:bg-[#F2EEE7] cursor-pointer transition-colors shadow-[var(--shadow-xs)]"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEducation = () => (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Education */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-medium text-[#524A42] flex items-center gap-1.5">
            <GraduationCap size={16} className="text-[#322C26]" />
            Education
          </h3>
          <button
            onClick={() => dispatch(addEducation())}
            className="text-[12px] font-medium text-[#322C26] hover:text-[#453B32] flex items-center gap-1 cursor-pointer"
          >
            <Plus size={16} /> Add
          </button>
        </div>

        {resume.education.map((edu, idx) => (
          <div key={edu.id} className="border border-[#D9D1C7] bg-[#F2EEE7] rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#D9D1C7]">
              <span className="text-[12px] text-[#685F55]">Entry {idx + 1}</span>
              <button onClick={() => dispatch(deleteEducation(edu.id))}
                className="p-1 rounded hover:bg-[#FEF2F2] text-[#685F55] hover:text-[#B33137] cursor-pointer">
                <Trash2 size={16} />
              </button>
            </div>
            <input type="text" value={edu.institution} placeholder="University"
              onChange={(e) => dispatch(updateEducation({ id: edu.id, updates: { institution: e.target.value } }))}
              className={inputClass} />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" value={edu.degree} placeholder="Degree"
                onChange={(e) => dispatch(updateEducation({ id: edu.id, updates: { degree: e.target.value } }))}
                className={inputClass} />
              <input type="text" value={edu.field} placeholder="Field"
                onChange={(e) => dispatch(updateEducation({ id: edu.id, updates: { field: e.target.value } }))}
                className={inputClass} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input type="text" value={edu.startDate} placeholder="Start"
                onChange={(e) => dispatch(updateEducation({ id: edu.id, updates: { startDate: e.target.value } }))}
                className={inputClass} />
              <input type="text" value={edu.endDate} placeholder="End"
                onChange={(e) => dispatch(updateEducation({ id: edu.id, updates: { endDate: e.target.value } }))}
                className={inputClass} />
              <input type="text" value={edu.gpa} placeholder="GPA"
                onChange={(e) => dispatch(updateEducation({ id: edu.id, updates: { gpa: e.target.value } }))}
                className={inputClass} />
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[13px] font-medium text-[#524A42] flex items-center gap-1.5">
            <Award size={16} className="text-[#322C26]" />
            Certifications
          </h3>
          <button
            onClick={() => dispatch(addCertification())}
            className="text-[12px] font-medium text-[#322C26] hover:text-[#453B32] flex items-center gap-1 cursor-pointer"
          >
            <Plus size={16} /> Add
          </button>
        </div>

        {resume.certifications.map((cert, idx) => (
          <div key={cert.id} className="border border-[#D9D1C7] bg-[#F2EEE7] rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#D9D1C7]">
              <span className="text-[12px] text-[#685F55]">Entry {idx + 1}</span>
              <button onClick={() => dispatch(deleteCertification(cert.id))}
                className="p-1 rounded hover:bg-[#FEF2F2] text-[#685F55] hover:text-[#B33137] cursor-pointer">
                <Trash2 size={16} />
              </button>
            </div>
            <input type="text" value={cert.name} placeholder="Certification name"
              onChange={(e) => dispatch(updateCertification({ id: cert.id, updates: { name: e.target.value } }))}
              className={inputClass} />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" value={cert.issuer} placeholder="Issuer"
                onChange={(e) => dispatch(updateCertification({ id: cert.id, updates: { issuer: e.target.value } }))}
                className={inputClass} />
              <input type="text" value={cert.date} placeholder="Year"
                onChange={(e) => dispatch(updateCertification({ id: cert.id, updates: { date: e.target.value } }))}
                className={inputClass} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const getActiveContent = () => {
    switch (activeTab) {
      case 'personal': return renderPersonal();
      case 'experience': return renderExperience();
      case 'projects': return renderProjects();
      case 'skills': return renderSkills();
      case 'education': return renderEducation();
      default: return null;
    }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-6 flex flex-col gap-5 relative z-10 select-none">

      {/* Header */}
      <div className="pb-4 border-b border-[#D9D1C7]">
        <h2 className="page-title">Review your resume</h2>
        <p className="text-[13px] text-[#524A42] mt-1">Verify and edit the information extracted from your resume.</p>
      </div>

      {/* Tab bar */}
      <div className="flex overflow-x-auto gap-1 pb-1 scrollbar-none border-b border-[#D9D1C7]">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer border-none outline-none ${
                isActive
                  ? 'bg-[#F6E3D6] text-[#322C26]'
                  : 'bg-transparent text-[#685F55] hover:text-[#292620] hover:bg-[#F2EEE7]'
              }`}
            >
              <Icon size={16} className={isActive ? 'text-[#322C26]' : 'text-[#685F55]'} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-grow min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            <GlassCard hoverEffect={false} className="p-6 md:p-8">
              {getActiveContent()}
            </GlassCard>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-[#D9D1C7] pt-5">
        <Button variant="secondary" onClick={() => dispatch(prevStep())} icon={<ArrowLeft size={16} />} iconPosition="left">
          Back
        </Button>
        <Button variant="primary" onClick={() => dispatch(nextStep())} icon={<ArrowRight size={16} />} iconPosition="right">
          Choose template
        </Button>
      </div>
    </div>
  );
};

export default ReviewPage;
