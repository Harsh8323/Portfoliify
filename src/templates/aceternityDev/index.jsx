import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
];

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  Code, Mail, Phone, MapPin, ExternalLink, Github, 
  Linkedin, Globe, Menu, X, ArrowUpRight, Check, Award
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeJobIdx, setActiveJobIdx] = useState(0);

  const personalInfo = ${JSON.stringify(personalInfo, null, 2)};
  const experience = ${JSON.stringify(experience, null, 2)};
  const education = ${JSON.stringify(education, null, 2)};
  const skills = ${JSON.stringify(skills, null, 2)};
  const projects = ${JSON.stringify(projects, null, 2)};
  const certifications = ${JSON.stringify(certifications, null, 2)};

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormState({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  const activeJob = experience[activeJobIdx] || null;

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 font-sans antialiased pb-20 select-none">
      
      {/* Top Banner */}
      <div className="bg-zinc-800 flex py-2.5 border-b border-zinc-700/40">
        <div className="max-w-5xl mx-auto w-full px-8 flex items-center">
          <span className="text-zinc-350 flex flex-row space-x-1.5 items-center text-xs font-semibold">
            <span>Portfoliify Premium Theme</span>
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" className="inline-block h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg">
              <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm154.7 454.5l-246 178c-5.3 3.8-12.7 0-12.7-6.5v-46.9c0-10.2 4.9-19.9 13.2-25.9L566.6 512 421.2 406.8c-8.3-6-13.2-15.6-13.2-25.9V334c0-6.5 7.4-10.3 12.7-6.5l246 178c4.4 3.2 4.4 9.8 0 13z"></path>
            </svg>
          </span>
        </div>
      </div>

      {/* Header / Navbar */}
      <div className="flex flex-row items-center justify-between sm:justify-between py-8 max-w-5xl mx-auto relative z-[100] px-8 ">
        <div className="hidden lg:flex w-full justify-between items-center">
          <div className="flex flex-row space-x-8 items-center antialiased border px-4 py-2 rounded-2xl border-zinc-700/60 bg-zinc-800">
            <a className="font-bold text-sm flex items-center justify-center text-white space-x-2" href="#hero">
              <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-[10px] text-white">
                {personalInfo.name ? personalInfo.name.charAt(0) : 'T'}
              </div>
              <span className="font-inter font-bold">{personalInfo.name || 'Tyler Durden'}</span>
            </a>
            <a className="text-white text-sm relative" href="#hero"><span className="relative z-10 px-2 py-2 inline-block">About</span></a>
            {experience.length > 0 && <a className="text-white text-sm relative" href="#experience"><span className="relative z-10 px-2 py-2 inline-block">Experience</span></a>}
            {projects.length > 0 && <a className="text-white text-sm relative" href="#projects"><span className="relative z-10 px-2 py-2 inline-block">Projects</span></a>}
            <a className="text-white text-sm relative" href="#contact"><span className="relative z-10 px-2 py-2 inline-block">Contact</span></a>
          </div>

          <button 
            onClick={() => window.print()}
            className="font-medium text-white inline-flex items-center justify-center rounded-[10px] bg-gradient-to-b from-[#464d55] to-[#25292e] text-sm px-4 py-2 transition duration-150 shadow-[0_10px_20px_rgba(0,0,0,0.1),0_3px_6px_rgba(0,0,0,0.05)] hover:shadow-[rgba(0,1,0,0.2)_0_2px_8px] active:outline-none hover:opacity-80 cursor-pointer"
          >
            Download CV
          </button>
        </div>

        {/* Mobile Navbar */}
        <div className="flex lg:hidden w-full">
          <div className="flex flex-row justify-between items-center w-full">
            <a className="font-bold text-sm flex items-center justify-center text-white space-x-2 text-zinc-100" href="#hero">
              <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-[10px] text-white">
                {personalInfo.name ? personalInfo.name.charAt(0) : 'T'}
              </div>
              <span className="font-inter font-bold text-zinc-100">{personalInfo.name || 'Tyler Durden'}</span>
            </a>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-zinc-100 cursor-pointer p-1">
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-32 z-50 bg-zinc-900 border-b border-zinc-800 p-6 flex flex-col gap-4 shadow-lg text-sm font-semibold uppercase tracking-wider">
          <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-500 transition-colors">About</a>
          {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-500 transition-colors">Experience</a>}
          {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-500 transition-colors">Projects</a>}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-cyan-500 transition-colors font-bold">Contact</a>
          <button onClick={() => { setMobileMenuOpen(false); window.print(); }} className="mt-2 font-medium text-white inline-flex items-center justify-center rounded-[10px] bg-gradient-to-b from-[#464d55] to-[#25292e] py-2.5">Download CV</button>
        </div>
      )}

      {/* Hero Section */}
      <div id="hero" className="max-w-5xl mx-auto mt-10 md:mt-20 px-8">
        <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
          I'm a software engineer that rarely <span className="text-cyan-500">writes code.</span>
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide font-light">
          {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
        </p>
        <div className="mt-8 text-zinc-400 text-sm md:text-base max-w-2xl leading-loose tracking-wide">
          Building <span className="text-zinc-200 font-bold">clean products</span> and <span className="text-zinc-200 font-bold">functional designs</span>.
        </div>
      </div>

      {/* Work Experience Section */}
      {experience.length > 0 && (
        <div id="experience" className="max-w-5xl mx-auto px-8 scroll-mt-20">
          <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto mt-20 md:mt-40">Work Experience</h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-4 leading-loose tracking-wide font-light">
            I switch a lot of companies. It's mostly about the culture.
          </p>

          <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-2 mt-20 max-w-4xl mx-auto items-start">
            
            {/* Tabs List */}
            <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible w-full md:w-max border-b md:border-b-0 md:border-r border-zinc-800 pb-2 md:pb-0 md:pr-4 gap-2">
              {experience.map((job, idx) => (
                <button
                  key={job.id || idx}
                  onClick={() => setActiveJobIdx(idx)}
                  className={\`px-4 py-2 text-zinc-400 rounded-md flex flex-row space-x-2 items-center min-w-28 text-left transition duration-200 cursor-pointer \${
                    activeJobIdx === idx ? 'bg-zinc-800 text-zinc-100 border border-zinc-700/60' : 'hover:bg-zinc-850 hover:text-zinc-200'
                  }\`}
                >
                  <div className="p-1 h-6 w-6 flex items-center justify-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-800 text-[10px] text-zinc-350 font-bold uppercase">
                    {job.company.charAt(0)}
                  </div>
                  <span className="text-xs font-semibold">{job.company}</span>
                </button>
              ))}
            </div>

            {/* Details Panel */}
            {activeJob && (
              <div className="md:pl-10 flex-1 w-full min-h-[220px]">
                <div className="flex flex-col space-y-4">
                  <div className="flex flex-col space-y-2">
                    <h1 className="text-2xl font-bold text-zinc-100">
                      {activeJob.position} <span className="text-cyan-500">@ {activeJob.company}</span>
                    </h1>
                    <div className="text-zinc-400 text-xs tracking-widest font-mono">
                      {activeJob.startDate} — {activeJob.endDate || (activeJob.current ? 'Present' : '')}
                    </div>
                    <p className="text-zinc-455 text-xs flex items-center gap-1 mt-1 font-light">
                      <MapPin size={12} className="text-zinc-500" />
                      {activeJob.location}
                    </p>

                    <div className="mt-6 flex flex-col gap-2.5">
                      {activeJob.description.map((bullet, idx) => (
                        <div key={idx} className="flex flex-row space-x-2 items-start my-1.5">
                          <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" className="text-cyan-500 mt-[3px] flex-shrink-0" height="1.1em" width="1.1em" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"></path>
                          </svg>
                          <span className="text-zinc-400 text-sm leading-relaxed font-light">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Projects Showcase */}
      {projects.length > 0 && (
        <div id="projects" className="scroll-mt-20">
          <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto px-8 mt-40">
            I've been building a lot of things
          </h1>

          <div className="max-w-5xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">
              {projects.slice(0, 3).map((proj, idx) => (
                <a 
                  key={proj.id || idx}
                  href={proj.link || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="relative group block p-2"
                >
                  <div className="rounded-2xl overflow-hidden bg-zinc-800 border border-transparent group-hover:border-zinc-700 relative z-50 transition-all duration-300 shadow-lg">
                    {/* Visual mockup block */}
                    <div className="h-44 sm:h-60 md:h-44 w-full relative transition duration-500 bg-black/20 flex items-center justify-center">
                      <div className="w-[85%] h-[80%] bg-zinc-950 border border-zinc-850 rounded-lg p-2.5 flex flex-col justify-between shadow-2xl translate-y-3 group-hover:translate-y-1 transition-all duration-300">
                        <div className="flex gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center items-center">
                          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{proj.name}</span>
                        </div>
                      </div>
                    </div>

                    {/* Details block */}
                    <div className="p-5 flex flex-col justify-between min-h-[180px]">
                      <div>
                        <h4 className="text-zinc-100 font-bold tracking-wide">{proj.name}</h4>
                        <p className="mt-4 text-zinc-400 tracking-wide leading-relaxed text-xs font-light">
                          {proj.description}
                        </p>
                      </div>

                      {/* Tech icons & View Source link */}
                      <div className="mt-6 pt-4 border-t border-zinc-700/30">
                        <div className="flex flex-wrap gap-2 text-[9px] uppercase tracking-wider font-bold text-zinc-500">
                          {proj.technologies.slice(0, 3).map((t, ti) => (
                            <span key={ti} className="bg-zinc-900 px-2 py-0.5 rounded text-zinc-450">{t}</span>
                          ))}
                        </div>
                        
                        <div className="flex flex-row space-x-2 mt-4 items-center px-0.5">
                          <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" className="h-3 w-3 stroke-1.5 text-zinc-500 group-hover:text-cyan-500" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 9a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3A.5.5 0 0 1 6 9zM3.854 4.146a.5.5 0 1 0-.708.708L4.793 6.5 3.146 8.146a.5.5 0 1 0 .708.708l2-2a.5.5 0 0 0 0-.708l-2-2z"></path>
                            <path d="M2 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2H2zm12 1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h12z"></path>
                          </svg>
                          <p className="text-zinc-500 group-hover:text-cyan-500 text-xs font-semibold">View Source</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Contributions Section */}
      {projects.length > 3 && (
        <div className="max-w-5xl mx-auto px-8 scroll-mt-20">
          <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto mt-20 md:mt-40">
            Latest contributions to open source
          </h1>
          <div className="max-w-5xl mx-auto px-8 relative mb-20 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-20 mx-auto">
              {projects.slice(3).map((repo, idx) => (
                <a 
                  key={repo.id || idx}
                  href={repo.link || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group relative rounded-2xl border border-zinc-800 shadow-sm p-4 bg-gradient-to-b from-zinc-800 to-zinc-900 flex flex-col justify-between h-full hover:border-zinc-700 transition-all duration-300"
                >
                  <div className="relative z-50 flex flex-col justify-between h-full">
                    <div>
                      <h2 className="text-base text-zinc-100 font-bold">{repo.name}</h2>
                      <p className="text-zinc-400 font-normal text-xs leading-loose mt-4 tracking-wide font-light">
                        {repo.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-row space-x-4 items-center text-zinc-500 group-hover:text-cyan-500">
                      <div className="font-normal text-xs flex flex-row space-x-1 items-center">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" className="h-4 w-4 stroke-1" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path d="M752 100c-61.8 0-112 50.2-112 112 0 47.7 29.9 88.5 72 104.6v27.6L512 601.4 312 344.2v-27.6c42.1-16.1 72-56.9 72-104.6 0-61.8-50.2-112-112-112s-112 50.2-112 112c0 50.6 33.8 93.5 80 107.3v34.4c0 9.7 3.3 19.3 9.3 27L476 672.3v33.6c-44.2 15-76 56.9-76 106.1 0 61.8 50.2 112 112 112s112-50.2 112-112c0-49.2-31.8-91-76-106.1v-33.6l226.7-291.6c6-7.7 9.3-17.3 9.3-27v-34.4c46.2-13.8 80-56.7 80-107.3 0-61.8-50.2-112-112-112zM224 212a48.01 48.01 0 0 1 96 0 48.01 48.01 0 0 1-96 0zm336 600a48.01 48.01 0 0 1-96 0 48.01 48.01 0 0 1 96 0zm192-552a48.01 48.01 0 0 1 0-96 48.01 48.01 0 0 1 0 96z"></path>
                        </svg>
                        <span className="group-hover:text-cyan-500">42</span>
                      </div>
                      <div className="font-normal text-xs flex flex-row space-x-1 items-center">
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" className="h-4 w-4 stroke-1" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                          <path d="M908.1 353.1l-253.9-36.9L540.7 86.1c-3.1-6.3-8.2-11.4-14.5-14.5-15.8-7.8-35-1.3-42.9 14.5L369.8 316.2l-253.9 36.9c-7 1-13.4 4.3-18.3 9.3a32.05 32.05 0 0 0 .6 45.3l183.7 179.1-43.4 252.9a31.95 31.95 0 0 0 46.4 33.7L512 754l227.1 119.4c6.2 3.3 13.4 4.4 20.3 3.2 17.4-3 29.1-19.5 26.1-36.9l-43.4-252.9 183.7-179.1c5-4.9 8.3-11.3 9.3-18.3 2.7-17.5-9.5-33.7-27-36.3zM664.8 561.6l36.1 210.3L512 672.7 323.1 772l36.1-210.3-152.8-149L417.6 382 512 190.7 606.4 382l211.2 30.7-152.8 148.9z"></path>
                        </svg>
                        <span>128</span>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Split Section: Education & Setup */}
      <div id="uses" className="grid md:grid-cols-12 gap-12 max-w-5xl mx-auto px-8 border-t border-zinc-800 pt-16 scroll-mt-20">
        
        {/* Left Column: Education */}
        {education.length > 0 && (
          <div className="md:col-span-6 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-white">Education & Timeline</h2>
            <div className="flex flex-col gap-6">
              {education.map((edu, idx) => (
                <div key={edu.id || idx} className="border-l border-zinc-800 pl-4 relative flex flex-col gap-1">
                  <span className="absolute -left-[3.5px] top-[7px] w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span className="text-[10px] font-mono text-zinc-500">{edu.startDate} — {edu.endDate}</span>
                  <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                  <span className="text-xs text-zinc-400 font-light">{edu.institution}</span>
                  {edu.gpa && <span className="text-[10px] font-bold font-mono text-cyan-500 mt-0.5">GPA: {edu.gpa}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Right Column: Setup / Skills */}
        {skills.length > 0 && (
          <div className="md:col-span-6 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-white">Setup & System Config</h2>
            <div className="flex flex-col gap-5">
              {skills.map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 font-bold">{cat.category}</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-xs text-zinc-350 bg-zinc-800 border border-zinc-700/50 px-3 py-1 rounded-xl">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Certifications Block */}
      {certifications.length > 0 && (
        <section className="max-w-5xl mx-auto px-8 border-t border-zinc-800 pt-16 flex flex-col gap-6">
          <h2 className="text-xl font-bold text-white">Credentials & Accomplishments</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, idx) => (
              <div key={cert.id || idx} className="border border-zinc-800 p-4 rounded-xl flex items-center justify-between bg-zinc-800/20">
                <div className="flex items-center gap-3">
                  <Award size={18} className="text-cyan-500" />
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">{cert.name}</h4>
                    <p className="text-[10px] text-zinc-550 mt-0.5">{cert.issuer}</p>
                  </div>
                </div>
                {cert.date && <span className="font-mono text-[9px] text-zinc-500">{cert.date}</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-20 border-t border-zinc-850 max-w-5xl mx-auto px-8 pt-16 flex flex-col gap-8">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <h2 className="text-xl font-bold tracking-tight text-white">Reach Out</h2>
            <p className="text-zinc-500 text-xs mt-2 leading-relaxed font-light">
              Provide valid contact credentials to establish a direct communication socket.
            </p>
            
            <div className="flex flex-col gap-2.5 font-mono text-[10px] text-zinc-450 mt-6">
              {personalInfo.email && (
                <a href={\`mailto:\${personalInfo.email}\`} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Mail size={12} className="text-zinc-550" />
                  {personalInfo.email}
                </a>
              )}
              {personalInfo.phone && (
                <span className="flex items-center gap-1.5">
                  <Phone size={12} className="text-zinc-550" />
                  {personalInfo.phone}
                </span>
              )}
            </div>
          </div>
          
          <div className="md:col-span-8">
            <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 text-xs font-mono">
              <div className="grid sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  required
                  className="w-full bg-[#121214] border border-zinc-800 focus:border-cyan-500 outline-none rounded-xl p-3 text-white placeholder-zinc-600" 
                  placeholder="client.name"
                />
                <input 
                  type="email" 
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  required
                  className="w-full bg-[#121214] border border-zinc-800 focus:border-cyan-500 outline-none rounded-xl p-3 text-white placeholder-zinc-600" 
                  placeholder="client.email"
                />
              </div>
              <textarea 
                rows="3"
                value={formState.message}
                onChange={(e) => setFormState({...formState, message: e.target.value})}
                required
                className="w-full bg-[#121214] border border-zinc-800 focus:border-cyan-500 outline-none rounded-xl p-3 text-white placeholder-zinc-600 resize-none font-sans" 
                placeholder="Enter contact message payload..."
              ></textarea>
              
              <button 
                type="submit" 
                disabled={formSubmitted}
                className="self-start text-[11px] font-bold uppercase tracking-wider px-5 py-3 rounded-xl bg-gradient-to-b from-[#464d55] to-[#25292e] text-white hover:opacity-90 shadow-md transition-all cursor-pointer"
              >
                {formSubmitted ? (
                  <>
                    <Check size={14} className="inline mr-1" />
                    TRANSMISSION COMPLETE
                  </>
                ) : (
                  <>
                    TRANSMIT PAYLOAD
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 max-w-5xl mx-auto mt-20 pt-10 flex flex-col items-center gap-6 text-[#8E8EA0] text-xs">
        <div className="flex items-center gap-2">
          <div className="w-6.5 h-6.5 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-[10px] text-white">
            {personalInfo.name ? personalInfo.name.charAt(0) : 'T'}
          </div>
          <span className="font-semibold text-white">{personalInfo.name}</span>
        </div>

        <nav className="flex gap-6 uppercase text-[9px] font-bold tracking-wider text-zinc-500">
          <a href="#hero" className="hover:text-white transition-colors">About</a>
          {experience.length > 0 && <a href="#experience" className="hover:text-white transition-colors">Experience</a>}
          {projects.length > 0 && <a href="#projects" className="hover:text-white transition-colors">Projects</a>}
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </nav>

        <p className="text-[10px] text-zinc-650">
          © {new Date().getFullYear()} {personalInfo.name || 'Developer'}. All rights reserved.
        </p>

        {/* Social Link icons */}
        <div className="flex gap-4 mt-2">
          {personalInfo.github && (
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-white transition-colors">
              <Github size={15} />
            </a>
          )}
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-white transition-colors">
              <Linkedin size={15} />
            </a>
          )}
          {personalInfo.website && (
            <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-white transition-colors">
              <Globe size={15} />
            </a>
          )}
        </div>
      </footer>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #18181b;
  }
}

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-aceternity'),
    'vite.config.js': getViteConfig(),
    'index.html': getIndexHtml(personalInfo.name || 'Your Name', FONTS),
    'src/main.jsx': getMainJsx(),
    'src/index.css': indexCss,
    'src/App.jsx': appJsx,
  };
};

export const LivePreview = ({ data, device = 'desktop' }) => {
  const { personalInfo, experience, projects } = data;
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeJobIdx, setActiveJobIdx] = React.useState(0);

  const isMobile = device === 'mobile' || device === 'tablet';
  const activeJob = experience[activeJobIdx] || null;

  return (
    <div className="w-full min-h-screen bg-zinc-900 text-zinc-100 font-sans antialiased overflow-y-auto px-4 py-8 relative">
      <div className="max-w-2xl mx-auto flex flex-col gap-12 relative z-10">
        
        {/* Header Mockup */}
        <div className="backdrop-blur-md bg-zinc-800/80 border border-zinc-700/60 rounded-xl p-4 flex items-center justify-between shadow-lg relative z-50">
          <div className="text-xs font-bold tracking-tight text-white flex items-center gap-1.5">
            <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-[8px] text-white">
              {personalInfo.name ? personalInfo.name.charAt(0) : 'T'}
            </div>
            <span>{personalInfo.name || 'Developer'}</span>
          </div>
          {/* Desktop Nav */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-[9px] font-bold text-zinc-400 uppercase tracking-wider`}>
            <span>About</span>
            {experience.length > 0 && <span>Experience</span>}
            {projects.length > 0 && <span>Projects</span>}
          </div>
          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`${isMobile ? 'block' : 'hidden'} text-[9px] font-bold uppercase tracking-wider text-white cursor-pointer`}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobile && mobileMenuOpen && (
          <div className="bg-zinc-800 border border-zinc-750 rounded-xl p-5 flex flex-col gap-3 shadow-md md:hidden font-sans text-xs">
            <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-cyan-400 cursor-pointer">About</span>
            {experience.length > 0 && <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-cyan-400 cursor-pointer">Experience</span>}
            {projects.length > 0 && <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-cyan-400 cursor-pointer">Projects</span>}
          </div>
        )}

        {/* Hero */}
        <section id="about" className="flex flex-col items-start gap-4">
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
            I'm a software engineer that rarely <span className="text-cyan-500">writes code.</span>
          </h1>
          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>
        </section>

        {/* Work Experience tabs */}
        {experience.length > 0 && (
          <section className="flex flex-col gap-4 border border-zinc-800 rounded-xl p-4 bg-zinc-900/10">
            <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-500">Experience</span>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Tab Selector */}
              <div className="flex md:flex-col gap-1 overflow-x-auto pb-1 md:pb-0 md:border-r border-zinc-800/60 md:pr-2">
                {experience.slice(0, 4).map((job, idx) => (
                  <button
                    key={job.id || idx}
                    onClick={() => setActiveJobIdx(idx)}
                    className={`px-2.5 py-1.5 rounded text-[10px] font-bold text-left cursor-pointer transition-all flex-shrink-0 ${
                      activeJobIdx === idx ? 'bg-zinc-800 text-cyan-400' : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    {job.company}
                  </button>
                ))}
              </div>

              {/* Tab Details */}
              {activeJob && (
                <div className="md:col-span-3 flex flex-col gap-2 min-h-[140px] text-left">
                  <h4 className="text-xs font-bold text-white">{activeJob.position} <span className="text-cyan-400">@ {activeJob.company}</span></h4>
                  <span className="text-[8px] font-mono text-zinc-500">{activeJob.startDate} — {activeJob.endDate || 'Present'}</span>
                  <ul className="flex flex-col gap-1 mt-2 text-[10px] text-zinc-400 leading-relaxed font-light">
                    {activeJob.description.slice(0, 2).map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-cyan-500 font-bold">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </section>
        )}

        {/* Projects Showcase */}
        {projects.length > 0 && (
          <section className="flex flex-col gap-4">
            <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-500 font-mono">projects.showcase</span>
            <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {projects.slice(0, 4).map((proj, idx) => {
                const CardContent = (
                  <>
                    <div className="h-24 bg-black/20 flex items-center justify-center p-2 relative overflow-hidden">
                      <div className="w-[85%] h-[80%] bg-zinc-950 border border-zinc-850 rounded-t-lg shadow-xl translate-y-3 flex flex-col p-1.5 group-hover:-translate-y-0.5 transition-all duration-300">
                        <div className="flex gap-0.5 mb-1">
                          <span className="w-1 h-1 rounded-full bg-zinc-800" />
                          <span className="w-1 h-1 rounded-full bg-zinc-800" />
                          <span className="w-1 h-1 rounded-full bg-zinc-800" />
                        </div>
                        <div className="flex-1 rounded bg-zinc-900/10 border border-zinc-900/30 flex items-center justify-center text-[7px] font-bold text-zinc-500 uppercase">
                          {proj.name}
                        </div>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-left">
                      <div>
                        <h4 className="font-extrabold text-zinc-100 text-xs">{proj.name}</h4>
                        <p className="text-zinc-400 text-[10px] leading-relaxed font-light mt-1">{proj.description}</p>
                      </div>
                      <div className="flex items-center justify-between text-[8px] border-t border-zinc-700/30 pt-1.5 mt-1">
                        <div className="flex gap-1">
                          {proj.technologies.slice(0, 2).map((t, ti) => (
                            <span key={ti} className="text-zinc-500 font-bold uppercase">{t}</span>
                          ))}
                        </div>
                        <span className="text-cyan-400 font-semibold">View Source</span>
                      </div>
                    </div>
                  </>
                );

                const cardClass = "block border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-800 flex flex-col group cursor-pointer";

                return proj.link ? (
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" key={proj.id || idx} className={cardClass}>
                    {CardContent}
                  </a>
                ) : (
                  <div key={proj.id || idx} className={cardClass}>
                    {CardContent}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="border-t border-zinc-800 pt-6 text-center text-[9px] text-zinc-500 uppercase tracking-widest font-mono">
          <p>© {new Date().getFullYear()} {personalInfo.name || 'Developer'}. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};
