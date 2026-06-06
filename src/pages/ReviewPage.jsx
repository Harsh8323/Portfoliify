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

const inputClass = "w-full px-3 py-2 rounded-lg bg-white border border-[#D9D9E0] focus:border-[#6C47FF] focus:shadow-[0_0_0_3px_rgba(108,71,255,0.1)] outline-none text-[#131316] text-[13px] transition-all placeholder:text-[#B5B5BD]";
const labelClass = "block text-[12px] font-medium text-[#5E5F6E] mb-1.5";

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
        <span className="text-[13px] font-medium text-[#5E5F6E]">{resume.experience.length} entries</span>
        <Button variant="secondary" onClick={() => dispatch(addExperience())} icon={<Plus size={13} />} iconPosition="left" className="text-[12px] px-3 py-1.5">
          Add
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {resume.experience.map((job, idx) => (
          <div key={job.id} className="border border-[#E8E8EC] bg-[#F7F7F8] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E8E8EC]">
              <span className="text-[13px] font-medium text-[#131316]">Position {idx + 1}</span>
              <button
                onClick={() => dispatch(deleteExperience(job.id))}
                className="p-1.5 rounded-md hover:bg-[#FEF2F2] text-[#B5B5BD] hover:text-[#EF4444] transition-colors cursor-pointer"
              >
                <Trash2 size={14} />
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
                  <label className="flex items-center gap-1.5 text-[12px] text-[#5E5F6E] cursor-pointer select-none whitespace-nowrap">
                    <input type="checkbox" checked={job.current}
                      onChange={(e) => dispatch(updateExperience({ id: job.id, updates: { current: e.target.checked, endDate: e.target.checked ? 'Present' : '' } }))}
                      className="accent-[#6C47FF] rounded" />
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
        <span className="text-[13px] font-medium text-[#5E5F6E]">{resume.projects.length} projects</span>
        <Button variant="secondary" onClick={() => dispatch(addProject())} icon={<Plus size={13} />} iconPosition="left" className="text-[12px] px-3 py-1.5">
          Add
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {resume.projects.map((proj, idx) => (
          <div key={proj.id} className="border border-[#E8E8EC] bg-[#F7F7F8] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E8E8EC]">
              <span className="text-[13px] font-medium text-[#131316]">Project {idx + 1}</span>
              <button
                onClick={() => dispatch(deleteProject(proj.id))}
                className="p-1.5 rounded-md hover:bg-[#FEF2F2] text-[#B5B5BD] hover:text-[#EF4444] transition-colors cursor-pointer"
              >
                <Trash2 size={14} />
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
        <span className="text-[13px] font-medium text-[#5E5F6E]">{resume.skills.length} categories</span>
        <Button variant="secondary" onClick={handleAddCategory} icon={<Plus size={13} />} iconPosition="left" className="text-[12px] px-3 py-1.5">
          Add category
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {resume.skills.map((cat, idx) => (
          <div key={idx} className="border border-[#E8E8EC] bg-[#F7F7F8] rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E8E8EC]">
              <input
                type="text"
                value={cat.category}
                onChange={(e) => dispatch(updateSkillCategory({ index: idx, category: e.target.value }))}
                className="bg-transparent font-semibold text-[#131316] text-[14px] border-b border-transparent focus:border-[#6C47FF] outline-none"
              />
              <button
                onClick={() => dispatch(deleteSkillCategory(idx))}
                className="p-1 rounded-md hover:bg-[#FEF2F2] text-[#B5B5BD] hover:text-[#EF4444] cursor-pointer transition-colors"
              >
                <X size={12} />
              </button>
            </div>

            {/* Skill pills */}
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E8E8EC] text-[#131316] text-[12px] font-medium cursor-pointer hover:border-[#EF4444] hover:bg-[#FEF2F2] hover:text-[#EF4444] transition-all shadow-[var(--shadow-xs)]"
                  onClick={() => dispatch(removeSkillItem({ categoryIndex: idx, item: skill }))}
                >
                  {skill}
                  <X size={10} className="text-[#B5B5BD]" />
                </span>
              ))}
            </div>

            {/* Add skill input */}
            <div className="flex gap-2 pt-2 border-t border-[#E8E8EC]">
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
                className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E8E8EC] text-[#5E5F6E] hover:text-[#131316] hover:bg-[#F7F7F8] cursor-pointer transition-all shadow-[var(--shadow-xs)]"
              >
                <Plus size={12} />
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
          <h3 className="text-[13px] font-medium text-[#5E5F6E] flex items-center gap-1.5">
            <GraduationCap size={14} className="text-[#6C47FF]" />
            Education
          </h3>
          <button
            onClick={() => dispatch(addEducation())}
            className="text-[12px] font-medium text-[#6C47FF] hover:text-[#5A38DB] flex items-center gap-1 cursor-pointer"
          >
            <Plus size={11} /> Add
          </button>
        </div>

        {resume.education.map((edu, idx) => (
          <div key={edu.id} className="border border-[#E8E8EC] bg-[#F7F7F8] rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#E8E8EC]">
              <span className="text-[12px] text-[#8E8EA0]">Entry {idx + 1}</span>
              <button onClick={() => dispatch(deleteEducation(edu.id))}
                className="p-1 rounded hover:bg-[#FEF2F2] text-[#B5B5BD] hover:text-[#EF4444] cursor-pointer">
                <Trash2 size={12} />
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
          <h3 className="text-[13px] font-medium text-[#5E5F6E] flex items-center gap-1.5">
            <Award size={14} className="text-[#6C47FF]" />
            Certifications
          </h3>
          <button
            onClick={() => dispatch(addCertification())}
            className="text-[12px] font-medium text-[#6C47FF] hover:text-[#5A38DB] flex items-center gap-1 cursor-pointer"
          >
            <Plus size={11} /> Add
          </button>
        </div>

        {resume.certifications.map((cert, idx) => (
          <div key={cert.id} className="border border-[#E8E8EC] bg-[#F7F7F8] rounded-xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#E8E8EC]">
              <span className="text-[12px] text-[#8E8EA0]">Entry {idx + 1}</span>
              <button onClick={() => dispatch(deleteCertification(cert.id))}
                className="p-1 rounded hover:bg-[#FEF2F2] text-[#B5B5BD] hover:text-[#EF4444] cursor-pointer">
                <Trash2 size={12} />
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
      <div className="pb-4 border-b border-[#E8E8EC]">
        <h2 className="text-[20px] font-semibold text-[#131316] tracking-[-0.01em]">Review your data</h2>
        <p className="text-[13px] text-[#5E5F6E] mt-1">Verify and edit the information extracted from your resume.</p>
      </div>

      {/* Tab bar */}
      <div className="flex overflow-x-auto gap-1 pb-1 scrollbar-none border-b border-[#E8E8EC]">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-all whitespace-nowrap cursor-pointer border-none outline-none ${
                isActive
                  ? 'bg-[#F0ECFF] text-[#6C47FF]'
                  : 'bg-transparent text-[#8E8EA0] hover:text-[#131316] hover:bg-[#F7F7F8]'
              }`}
            >
              <Icon size={14} className={isActive ? 'text-[#6C47FF]' : 'text-[#B5B5BD]'} />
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
      <div className="flex items-center justify-between border-t border-[#E8E8EC] pt-5">
        <Button variant="secondary" onClick={() => dispatch(prevStep())} icon={<ArrowLeft size={14} />} iconPosition="left">
          Back
        </Button>
        <Button variant="primary" onClick={() => dispatch(nextStep())} icon={<ArrowRight size={14} />} iconPosition="right">
          Choose template
        </Button>
      </div>
    </div>
  );
};

export default ReviewPage;
