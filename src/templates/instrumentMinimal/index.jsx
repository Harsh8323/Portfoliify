import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital,wght@0,400;1,400&family=Instrument+Sans:wght@400;500;700&display=swap"
];

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  Mail, Github, Linkedin, Twitter, ArrowLeft, ArrowRight, 
  ExternalLink, ChevronDown, Award, Sparkles, Sun, Moon,
  Globe, FileText
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [openExpIdx, setOpenExpIdx] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const personalInfo = ${JSON.stringify(personalInfo, null, 2)};
  const experience = ${JSON.stringify(experience, null, 2)};
  const education = ${JSON.stringify(education, null, 2)};
  const skills = ${JSON.stringify(skills, null, 2)};
  const projects = ${JSON.stringify(projects, null, 2)};
  const certifications = ${JSON.stringify(certifications, null, 2)};

  const activeProjects = showAllProjects ? projects : projects.slice(0, 2);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="relative min-h-screen bg-white dark:bg-[#0c0c0d] text-neutral-900 dark:text-neutral-50 font-sans transition-colors duration-300">
        
        {/* Repeating pattern margins */}
        <div className="relative max-w-4xl mx-auto w-full border-x border-neutral-200/50 dark:border-neutral-900/60 px-8 sm:px-10 md:px-14 pb-20">
          
          {/* Left pattern bar */}
          <div
            className="absolute left-0 top-0 bottom-0 w-6 border-r border-neutral-200/50 dark:border-neutral-900/60
              bg-[repeating-linear-gradient(315deg,rgba(0,0,0,0.07)_0,rgba(0,0,0,0.07)_1px,transparent_0,transparent_50%)]
              dark:bg-[repeating-linear-gradient(315deg,rgba(255,255,255,0.07)_0,rgba(255,255,255,0.07)_1px,transparent_0,transparent_50%)]
              bg-[size:10px_10px] pointer-events-none"
          />

          {/* Right pattern bar */}
          <div
            className="absolute right-0 top-0 bottom-0 w-6 border-l border-neutral-200/50 dark:border-neutral-900/60
              bg-[repeating-linear-gradient(315deg,rgba(0,0,0,0.07)_0,rgba(0,0,0,0.07)_1px,transparent_0,transparent_50%)]
              dark:bg-[repeating-linear-gradient(315deg,rgba(255,255,255,0.07)_0,rgba(255,255,255,0.07)_1px,transparent_0,transparent_50%)]
              bg-[size:10px_10px] pointer-events-none"
          />

          {/* Floating pill navigation */}
          <nav className="sticky top-6 z-50 flex max-w-xl mx-auto items-center justify-between px-4 py-2.5 rounded-full bg-neutral-50/80 dark:bg-neutral-950/70 border border-neutral-200/50 dark:border-neutral-900/60 backdrop-blur-lg shadow-sm mb-16">
            <span className="font-serif font-bold text-sm tracking-wide text-neutral-900 dark:text-neutral-50 pl-2">
              {personalInfo.name ? personalInfo.name.charAt(0) : 'P'}
            </span>
            <div className="flex items-center gap-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
              <a href="#about" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">About</a>
              {experience.length > 0 && <a href="#experience" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">Experience</a>}
              {projects.length > 0 && <a href="#projects" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">Projects</a>}
              <a href="#contact" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">Contact</a>
              
              <div className="h-4 w-px bg-neutral-200 dark:bg-neutral-800" />
              
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
                title="Toggle Theme"
              >
                {darkMode ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
          </nav>

          {/* Header section (Avatar, Name, Tagline) */}
          <div id="about" className="flex w-full items-start justify-between gap-4 mt-8 pt-10">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              
              {/* Avatar container */}
              <div className="relative p-[4px] rounded-[18px] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm shrink-0">
                <div className="relative overflow-hidden rounded-[14px] w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-900 flex items-center justify-center font-serif text-3xl font-bold text-neutral-700 dark:text-neutral-200">
                  {personalInfo.name ? personalInfo.name.split(' ').map(n => n.charAt(0)).join('') : 'P'}
                </div>
              </div>

              {/* Name & Tagline */}
              <div className="flex flex-col justify-start pt-1">
                <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight">
                  {personalInfo.name || 'Your Name'}
                </h1>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 font-sans mt-0.5">
                  {personalInfo.title || 'Developer'}
                </p>
                {personalInfo.email && (
                  <a
                    href={\`mailto:\${personalInfo.email}\`}
                    className="inline-flex items-center gap-1.5 mt-3.5 bg-neutral-900 dark:bg-neutral-900/40 hover:bg-neutral-800 dark:hover:bg-neutral-800 text-neutral-50 dark:text-neutral-200 font-medium px-3 py-1.5 rounded-lg text-xs border border-neutral-200 dark:border-neutral-800 transition-colors shadow-sm cursor-pointer w-fit"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send an email</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Dashed Separator */}
          <div className="w-full border-t border-dashed border-neutral-300 dark:border-neutral-800 my-8" />

          {/* Intro text */}
          <div className="text-neutral-700 dark:text-neutral-300 font-sans text-sm sm:text-[15px] leading-relaxed max-w-2xl">
            <p>
              {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications. Focused on writing clean, elegant code and delivering beautiful user interfaces.'}
            </p>
          </div>

          {/* Experience Accordion Section */}
          {experience.length > 0 && (
            <div id="experience" className="mt-16">
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-2" />
              <div className="py-2">
                <h2 className="text-2xl font-bold font-serif tracking-tight text-neutral-900 dark:text-neutral-50">
                  <span className="relative pb-1">Experience</span>
                </h2>
              </div>
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-4" />

              <div className="flex flex-col gap-1">
                {experience.map((job, idx) => {
                  const isOpen = openExpIdx === idx;
                  return (
                    <div key={job.id || idx} className="relative py-1">
                      <div 
                        onClick={() => setOpenExpIdx(isOpen ? null : idx)}
                        className="flex items-center gap-4 py-4 cursor-pointer group hover:bg-neutral-50/50 dark:hover:bg-neutral-950/20 px-2 rounded-lg transition-colors"
                      >
                        {/* Company Logo initials */}
                        <div className="w-12 h-12 rounded-lg border border-neutral-200/80 dark:border-neutral-800 p-[2px] bg-neutral-50 dark:bg-neutral-900 shrink-0">
                          <div className="w-full h-full rounded-md border border-neutral-200/60 dark:border-neutral-700/70 flex items-center justify-center font-bold text-sm text-neutral-600 dark:text-neutral-400">
                            {job.company ? job.company.charAt(0) : 'C'}
                          </div>
                        </div>
                        
                        {/* Summary Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-base text-neutral-900 dark:text-neutral-50 truncate">
                              {job.position}
                            </span>
                            <span className="text-xs text-neutral-400 dark:text-neutral-500">
                              @ {job.company}
                            </span>
                          </div>
                        </div>

                        {/* Dates & Location */}
                        <div className="text-right min-w-[120px]">
                          <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-50">
                            {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                          </div>
                          <div className="text-xs text-neutral-400 dark:text-neutral-500">
                            {job.location || 'Remote'}
                          </div>
                        </div>

                        {/* Dropdown Chevron */}
                        <ChevronDown 
                          size={16} 
                          className={\`text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-50 transition-transform duration-300 \${
                            isOpen ? 'rotate-180 text-neutral-900 dark:text-neutral-50' : ''
                          }\`} 
                        />
                      </div>

                      {/* Content Accordion */}
                      <div className={\`grid transition-all duration-300 ease-in-out \${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }\`} style={{ display: 'grid' }}>
                        <div className="overflow-hidden">
                          <div className="pb-4 pt-2 pl-16 pr-8 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-2">
                            <ul className="list-disc list-inside space-y-1.5 font-sans">
                              {job.description.map((bullet, bIdx) => (
                                <li key={bIdx} className="marker:text-neutral-400 dark:marker:text-neutral-600">
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {idx !== experience.length - 1 && (
                        <div className="w-full h-px border-b border-dashed border-neutral-200 dark:border-neutral-900/60 mt-1" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Projects grid */}
          {projects.length > 0 && (
            <div id="projects" className="mt-16">
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-2" />
              <div className="py-2">
                <h2 className="text-2xl font-bold font-serif tracking-tight text-neutral-900 dark:text-neutral-50">
                  <span className="relative pb-1">Projects</span>
                </h2>
              </div>
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-4" />

              <p className="text-xs text-neutral-500 dark:text-neutral-400 px-3 py-1.5 bg-neutral-100 dark:bg-neutral-900 border border-dashed border-neutral-200 dark:border-neutral-800 rounded inline-block font-sans mb-8">
                I love building cool, user-friendly projects that look great and work even better.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeProjects.map((project, idx) => (
                  <div 
                    key={project.id || idx}
                    className="group relative rounded-xl border border-neutral-200 dark:border-neutral-800 p-3 bg-white dark:bg-[#121213] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 hover:shadow-lg flex flex-col h-full"
                  >
                    {/* Visual mockup container */}
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="block rounded-[10px] border border-neutral-200 dark:border-neutral-800/80 p-[4px] bg-neutral-50 dark:bg-neutral-950/40 overflow-hidden cursor-pointer group/image">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[7px] border border-neutral-200/60 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 flex items-center justify-center p-3">
                          
                          {/* Simulated Browser window wrapper */}
                          <div className="w-[85%] h-[80%] bg-white dark:bg-[#0c0c0d] border border-neutral-200 dark:border-neutral-800/60 rounded-md shadow-md p-1.5 flex flex-col justify-between group-hover:-translate-y-2.5 transition-all duration-300">
                            {/* Browser headers */}
                            <div className="flex gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                            
                            {/* Inner center text */}
                            <div className="flex-1 flex flex-col items-center justify-center text-center">
                              <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-600 font-mono tracking-wider uppercase">
                                {project.name}
                              </span>
                            </div>
                          </div>

                          {/* View Project text overlay */}
                          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 pointer-events-none">
                            View Project
                          </span>
                        </div>
                      </a>
                    ) : (
                      <div className="rounded-[10px] border border-neutral-200 dark:border-neutral-800/80 p-[4px] bg-neutral-50 dark:bg-neutral-950/40 overflow-hidden">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[7px] border border-neutral-200/60 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 flex items-center justify-center p-3">
                          
                          {/* Simulated Browser window wrapper */}
                          <div className="w-[85%] h-[80%] bg-white dark:bg-[#0c0c0d] border border-neutral-200 dark:border-neutral-800/60 rounded-md shadow-md p-1.5 flex flex-col justify-between group-hover:-translate-y-2.5 transition-all duration-300">
                            {/* Browser headers */}
                            <div className="flex gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1.5 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                            
                            {/* Inner center text */}
                            <div className="flex-1 flex flex-col items-center justify-center text-center">
                              <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-600 font-mono tracking-wider uppercase">
                                {project.name}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex flex-col gap-2 p-2 flex-1 justify-between mt-3">
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-bold font-serif tracking-wide text-neutral-900 dark:text-neutral-50 truncate">
                            {project.name}
                          </h3>
                          <div className="flex items-center gap-2 text-neutral-400 dark:text-neutral-500">
                            {project.link && (
                              <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
                                <Globe size={14} />
                              </a>
                            )}
                            <Github size={14} className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors" />
                          </div>
                        </div>

                        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans mt-1.5 line-clamp-2">
                          {project.description}
                        </p>
                      </div>

                      {/* Tech stack */}
                      <div className="flex items-center justify-between gap-3 pt-3 border-t border-neutral-100 dark:border-neutral-900 mt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 3).map((t, ti) => (
                            <span key={ti} className="text-[9px] font-mono bg-neutral-100 dark:bg-neutral-900 px-1.5 py-0.5 rounded text-neutral-600 dark:text-neutral-400 font-bold uppercase">
                              {t}
                            </span>
                          ))}
                        </div>

                        {/* Status dot */}
                        <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950 px-2 py-0.5 text-[9px] font-medium text-neutral-500 dark:text-neutral-400 font-sans">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 animate-ping opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          </span>
                          <span>Active</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {projects.length > 2 && (
                <div className="flex justify-center mt-8">
                  <button 
                    onClick={() => setShowAllProjects(!showAllProjects)}
                    className="px-5 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800/80 shadow-sm transition-colors cursor-pointer"
                  >
                    {showAllProjects ? 'Show less' : 'View all projects'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Skills block */}
          {skills.length > 0 && (
            <div id="skills" className="mt-16">
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-2" />
              <div className="py-2">
                <h2 className="text-2xl font-bold font-serif tracking-tight text-neutral-900 dark:text-neutral-50">
                  <span className="relative pb-1">Skills</span>
                </h2>
              </div>
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-4" />

              <p className="text-xs text-neutral-500 dark:text-neutral-400 px-3 py-1.5 bg-neutral-100 dark:bg-neutral-900 border border-dashed border-neutral-200 dark:border-neutral-800 rounded inline-block font-sans mb-6">
                I enjoy working with these technologies to build beautiful, responsive web applications.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {skills.reduce((acc, cat) => acc.concat(cat.items), []).map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-default text-xs font-medium text-neutral-700 dark:text-neutral-200"
                  >
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Get in touch */}
          <div id="contact" className="mt-16 relative z-10">
            <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-2" />
            <div className="py-2">
              <h2 className="text-2xl font-bold font-serif tracking-tight text-neutral-900 dark:text-neutral-50">
                <span className="relative pb-1">Get in touch</span>
              </h2>
            </div>
            <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-4" />

            <div className="flex flex-col items-start gap-5">
              <p className="text-xs text-neutral-500 dark:text-neutral-400 px-3 py-1.5 bg-neutral-100 dark:bg-neutral-900 border border-dashed border-neutral-200 dark:border-neutral-800 rounded inline-block font-sans mb-4">
                Hi there — I'm currently open to meaningful work and collaborations.
              </p>

              <div className="w-full max-w-lg flex flex-wrap gap-3">
                {personalInfo.email && (
                  <a
                    href={\`mailto:\${personalInfo.email}\`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800/80 shadow-sm transition-colors cursor-pointer"
                  >
                    <Mail size={14} />
                    <span>Send an email</span>
                  </a>
                )}
                {personalInfo.github && (
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800/80 shadow-sm transition-colors cursor-pointer"
                  >
                    <Github size={14} />
                    <span>GitHub Profile</span>
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800/80 shadow-sm transition-colors cursor-pointer"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>

            {/* Decorative Grid Pattern */}
            <div
              className="absolute -bottom-10 -right-8 w-60 h-28 -z-10 pointer-events-none opacity-40"
              style={{
                maskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)'
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:16px_16px] bg-right-bottom shadow-[inset_10px_10px_20px_rgba(255,255,255,0.8)] dark:shadow-[inset_10px_10px_20px_rgba(10,10,10,0.8)]"></div>
            </div>
          </div>

          {/* Separator */}
          <div className="w-full border-t border-neutral-200 dark:border-neutral-900 my-10" />

          {/* Quote Section */}
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center max-w-lg mx-auto relative z-10 select-none">
            <span className="text-neutral-300 dark:text-neutral-800 text-5xl font-serif leading-none h-4">“</span>
            <p className="text-base md:text-lg font-semibold italic text-neutral-700 dark:text-neutral-300 mt-3 leading-relaxed font-sans max-w-md">
              "It's not about motivation. Motivation is crap. It's about discipline."
            </p>
            
            <div className="flex items-center justify-center gap-3 mt-4 w-full max-w-[200px]">
              <div className="h-[1px] flex-1 bg-neutral-200 dark:bg-neutral-800" />
              <span className="text-[9px] uppercase tracking-widest text-neutral-450 dark:text-neutral-500 font-bold whitespace-nowrap">
                David Goggins
              </span>
              <div className="h-[1px] flex-1 bg-neutral-200 dark:bg-neutral-800" />
            </div>
          </div>

          {/* Footer */}
          <footer className="w-full border-t border-neutral-200 dark:border-neutral-900 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-neutral-500 dark:text-neutral-400 text-xs font-medium">
              © {new Date().getFullYear()} {personalInfo.name || 'Developer'}. All rights reserved.
            </p>
            
            <div className="flex items-center gap-4 text-neutral-400 dark:text-neutral-500">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors">
                  <Github size={15} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors">
                  <Linkedin size={15} />
                </a>
              )}
              {personalInfo.twitter && (
                <a href={personalInfo.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors">
                  <Twitter size={15} />
                </a>
              )}
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@layer base {
  body {
    background-color: var(--background);
    color: var(--color-primary);
  }
}

body {
  font-family: 'Instrument Sans', sans-serif;
}

:root {
  --background: #ffffff;
  --color-primary: #171717;
  --color-secondary: #525252;
  --border-color: #e5e5e5;
  --pattern-fg: #d1d5db;
  --font-serif: 'Instrument Serif', serif;
  --font-sans: 'Instrument Sans', sans-serif;
}

.dark {
  --background: #0c0c0d;
  --color-primary: #f5f5f5;
  --color-secondary: #a3a3a3;
  --border-color: #262626;
  --pattern-fg: #404040;
}

/* Custom selection color */
::selection {
  background: #c7c6c6;
  color: #000;
}

.font-serif {
  font-family: var(--font-serif), serif;
}

.font-sans {
  font-family: var(--font-sans), sans-serif;
}

/* Minimal SVG Underline Animation */
.link--elara {
  position: relative;
  overflow: hidden;
}

.link--elara::before {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: bottom right;
  transition: transform 0.3s ease-out;
}

.link--elara:hover::before {
  transform: scaleX(1);
  transform-origin: bottom left;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-instrument'),
    'vite.config.js': getViteConfig(),
    'index.html': getIndexHtml(personalInfo.name || 'Your Name', FONTS),
    'src/main.jsx': getMainJsx(),
    'src/index.css': indexCss,
    'src/App.jsx': appJsx,
  };
};

export const LivePreview = ({ data }) => {
  const { personalInfo, experience, skills, projects } = data;
  const [darkMode, setDarkMode] = React.useState(true);
  const [openExpIdx, setOpenExpIdx] = React.useState(null);
  const [showAllProjects, setShowAllProjects] = React.useState(false);

  const activeProjects = showAllProjects ? projects : projects.slice(0, 2);

  return (
    <div className={darkMode ? 'dark text-[#f5f5f5] bg-[#0c0c0d] min-h-screen transition-colors duration-300' : 'text-neutral-900 bg-white min-h-screen transition-colors duration-300'}>
      <div className="relative w-full h-full font-sans overflow-y-auto px-4 py-8">
        
        {/* Repeating pattern margins */}
        <div className="relative max-w-2xl mx-auto w-full border-x border-neutral-200/50 dark:border-neutral-900/60 px-6 sm:px-10 pb-16">
          
          {/* Left pattern bar */}
          <div
            className="absolute left-0 top-0 bottom-0 w-4 border-r border-neutral-200/50 dark:border-neutral-900/60
              bg-[repeating-linear-gradient(315deg,rgba(0,0,0,0.07)_0,rgba(0,0,0,0.07)_1px,transparent_0,transparent_50%)]
              dark:bg-[repeating-linear-gradient(315deg,rgba(255,255,255,0.07)_0,rgba(255,255,255,0.07)_1px,transparent_0,transparent_50%)]
              bg-[size:8px_8px] pointer-events-none"
          />

          {/* Right pattern bar */}
          <div
            className="absolute right-0 top-0 bottom-0 w-4 border-l border-neutral-200/50 dark:border-neutral-900/60
              bg-[repeating-linear-gradient(315deg,rgba(0,0,0,0.07)_0,rgba(0,0,0,0.07)_1px,transparent_0,transparent_50%)]
              dark:bg-[repeating-linear-gradient(315deg,rgba(255,255,255,0.07)_0,rgba(255,255,255,0.07)_1px,transparent_0,transparent_50%)]
              bg-[size:8px_8px] pointer-events-none"
          />

          {/* Mini navigation block */}
          <div className="flex items-center justify-between py-3 mb-10 border-b border-neutral-200/30 dark:border-neutral-900/40">
            <span className="font-serif font-bold text-sm tracking-wide">
              {personalInfo.name ? personalInfo.name.charAt(0) : 'P'}
            </span>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-900 text-neutral-700 dark:text-neutral-300 transition-colors cursor-pointer"
                title="Toggle Theme"
              >
                {darkMode ? <Sun size={13} className="text-amber-400" /> : <Moon size={13} />}
              </button>
            </div>
          </div>

          {/* Header section (Avatar, Name, Tagline) */}
          <div className="flex w-full items-start justify-between gap-4 mt-6">
            <div className="flex flex-row items-center gap-4">
              {/* Avatar container */}
              <div className="relative p-[3px] rounded-[14px] bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800 shadow-sm shrink-0">
                <div className="relative overflow-hidden rounded-[11px] w-[64px] h-[64px] bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-850 dark:to-neutral-950 flex items-center justify-center font-serif text-xl font-bold text-neutral-700 dark:text-neutral-200">
                  {personalInfo.name ? personalInfo.name.split(' ').map(n => n.charAt(0)).join('') : 'P'}
                </div>
              </div>

              {/* Name & Tagline */}
              <div className="flex flex-col justify-start">
                <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight leading-tight">
                  {personalInfo.name || 'Your Name'}
                </h1>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-sans mt-0.5">
                  {personalInfo.title || 'Developer'}
                </p>
              </div>
            </div>
          </div>

          {/* Dashed Separator */}
          <div className="w-full border-t border-dashed border-neutral-300 dark:border-neutral-800 my-6" />

          {/* Intro text */}
          <div className="text-neutral-700 dark:text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
            <p>
              {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications. Focused on writing clean, elegant code and delivering beautiful user interfaces.'}
            </p>
          </div>

          {/* Experience Accordion Section */}
          {experience && experience.length > 0 && (
            <div className="mt-12">
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-1.5" />
              <div className="py-1">
                <h2 className="text-lg font-bold font-serif tracking-tight">Experience</h2>
              </div>
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-3" />

              <div className="flex flex-col gap-0.5">
                {experience.map((job, idx) => {
                  const isOpen = openExpIdx === idx;
                  return (
                    <div key={job.id || idx} className="relative py-0.5">
                      <div 
                        onClick={() => setOpenExpIdx(isOpen ? null : idx)}
                        className="flex items-center gap-3 py-3 cursor-pointer group hover:bg-neutral-50/50 dark:hover:bg-neutral-950/20 px-1.5 rounded-lg transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg border border-neutral-200/80 dark:border-neutral-800 p-[2px] bg-neutral-50 dark:bg-neutral-900 shrink-0 flex items-center justify-center font-bold text-xs text-neutral-500">
                          {job.company ? job.company.charAt(0) : 'C'}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
                            <span className="font-semibold text-sm truncate">
                              {job.position}
                            </span>
                            <span className="text-[10px] text-neutral-450 dark:text-neutral-500 font-semibold sm:text-right">
                              {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                            </span>
                          </div>
                          <div className="text-[11px] text-neutral-400 mt-0.5">
                            {job.company} · {job.location || 'Remote'}
                          </div>
                        </div>

                        <ChevronDown 
                          size={14} 
                          className={`text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-50 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-neutral-900 dark:text-neutral-50' : ''
                          }`} 
                        />
                      </div>

                      {/* Content Accordion */}
                      {isOpen && (
                        <div className="pb-3 pt-1 pl-14 pr-4 text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                          <ul className="list-disc list-inside space-y-1 font-sans">
                            {job.description.map((bullet, bIdx) => (
                              <li key={bIdx} className="marker:text-neutral-400 dark:marker:text-neutral-600">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {idx !== experience.length - 1 && (
                        <div className="w-full h-px border-b border-dashed border-neutral-200 dark:border-neutral-900/60 mt-0.5" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Projects grid */}
          {projects && projects.length > 0 && (
            <div className="mt-12">
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-1.5" />
              <div className="py-1">
                <h2 className="text-lg font-bold font-serif tracking-tight">Projects</h2>
              </div>
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-3" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeProjects.map((project, idx) => (
                  <div 
                    key={project.id || idx}
                    className="group relative rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-white dark:bg-[#121213] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 flex flex-col h-full"
                  >
                    {/* Visual mockup */}
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="block rounded-lg border border-neutral-200 dark:border-neutral-800/80 p-[3px] bg-neutral-50 dark:bg-neutral-950/40 overflow-hidden cursor-pointer group/image">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[5px] border border-neutral-200/60 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 flex items-center justify-center p-2">
                          <div className="w-[85%] h-[80%] bg-white dark:bg-[#0c0c0d] border border-neutral-200 dark:border-neutral-800/60 rounded shadow p-1 flex flex-col justify-between group-hover:-translate-y-1.5 transition-all duration-300">
                            <div className="flex gap-0.5">
                              <span className="w-1 h-1 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1 h-1 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1 h-1 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                            <div className="flex-1 flex items-center justify-center text-center">
                              <span className="text-[8px] font-bold text-neutral-400 dark:text-neutral-600 font-mono tracking-wide uppercase truncate max-w-full">
                                {project.name}
                              </span>
                            </div>
                          </div>
                          
                          {/* View Project overlay */}
                          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 pointer-events-none">
                            View Project
                          </span>
                        </div>
                      </a>
                    ) : (
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800/80 p-[3px] bg-neutral-50 dark:bg-neutral-950/40 overflow-hidden">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[5px] border border-neutral-200/60 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 flex items-center justify-center p-2">
                          <div className="w-[85%] h-[80%] bg-white dark:bg-[#0c0c0d] border border-neutral-200 dark:border-neutral-800/60 rounded shadow p-1 flex flex-col justify-between group-hover:-translate-y-1.5 transition-all duration-300">
                            <div className="flex gap-0.5">
                              <span className="w-1 h-1 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1 h-1 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                              <span className="w-1 h-1 rounded-full bg-neutral-200 dark:bg-neutral-800" />
                            </div>
                            <div className="flex-1 flex items-center justify-center text-center">
                              <span className="text-[8px] font-bold text-neutral-400 dark:text-neutral-600 font-mono tracking-wide uppercase truncate max-w-full">
                                {project.name}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex flex-col gap-1.5 p-1 flex-1 justify-between mt-2.5">
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold font-serif text-neutral-900 dark:text-neutral-50 truncate">
                            {project.name}
                          </h3>
                        </div>
                        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-normal font-sans line-clamp-2 mt-1">
                          {project.description}
                        </p>
                      </div>

                      {/* Tech badges */}
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-900 mt-2.5">
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.slice(0, 2).map((t, ti) => (
                            <span key={ti} className="text-[8px] font-mono bg-neutral-100 dark:bg-neutral-900 px-1 py-0.5 rounded text-neutral-500 dark:text-neutral-400 font-bold uppercase">
                              {t}
                            </span>
                          ))}
                        </div>
                        
                        <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950 px-1.5 py-0.5 text-[8px] text-neutral-500 dark:text-neutral-400 font-sans">
                          <span className="w-1 h-1 rounded-full bg-emerald-500" />
                          <span>Active</span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {projects.length > 2 && (
                <div className="flex justify-center mt-6">
                  <button 
                    onClick={() => setShowAllProjects(!showAllProjects)}
                    className="px-4 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-[11px] font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800/80 shadow-sm transition-colors cursor-pointer"
                  >
                    {showAllProjects ? 'Show less' : 'View all projects'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Skills block */}
          {skills && skills.length > 0 && (
            <div className="mt-12">
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-1.5" />
              <div className="py-1">
                <h2 className="text-lg font-bold font-serif tracking-tight">Skills</h2>
              </div>
              <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-3" />

              <div className="flex flex-wrap gap-2">
                {skills.reduce((acc, cat) => acc.concat(cat.items), []).map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center px-2.5 py-1 rounded-md bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-700 dark:text-neutral-200 font-medium"
                  >
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Get in touch */}
          <div className="mt-12 relative z-10">
            <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-1.5" />
            <div className="py-1">
              <h2 className="text-lg font-bold font-serif tracking-tight">Get in touch</h2>
            </div>
            <div className="w-full border-t border-neutral-200 dark:border-neutral-900 mb-3" />

            <div className="flex flex-wrap gap-2">
              {personalInfo.email && (
                <a
                  href={'mailto:' + personalInfo.email}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800/80 shadow-sm transition-colors cursor-pointer"
                >
                  <Mail size={12} />
                  <span>Email</span>
                </a>
              )}
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800/80 shadow-sm transition-colors cursor-pointer"
                >
                  <Github size={12} />
                  <span>GitHub</span>
                </a>
              )}
            </div>

            {/* Decorative Grid Pattern */}
            <div
              className="absolute -bottom-8 -right-4 w-40 h-20 -z-10 pointer-events-none opacity-30"
              style={{
                maskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(circle at bottom right, black, transparent 70%)'
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:12px_12px] bg-right-bottom"></div>
            </div>
          </div>

          {/* Footer */}
          <footer className="w-full border-t border-neutral-200 dark:border-neutral-900 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8E8EA0]">
            <p>
              © {new Date().getFullYear()} {personalInfo.name || 'Developer'}. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors">
                  <Github size={13} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors">
                  <Linkedin size={13} />
                </a>
              )}
              {personalInfo.twitter && (
                <a href={personalInfo.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors">
                  <Twitter size={13} />
                </a>
              )}
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
};

const Mail = ({ size = 16, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
const Github = ({ size = 16, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);
const Linkedin = ({ size = 16, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
const Twitter = ({ size = 16, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const ChevronDown = ({ size = 16, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m6 9 6 6 6-6"/></svg>
);
const Sun = ({ size = 16, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
);
const Moon = ({ size = 16, className = '' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
);
