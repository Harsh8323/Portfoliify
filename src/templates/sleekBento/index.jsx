import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
];

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  Grid, Mail, Phone, MapPin, ExternalLink, Github, 
  Linkedin, Globe, Menu, X, ArrowUpRight, Check, Sparkles
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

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

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#18181B] font-sans antialiased p-4 md:p-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        
        {/* Header Grid Cell */}
        <header className="bg-white rounded-2xl border border-zinc-200/80 p-5 flex items-center justify-between shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
          <a href="#hero" className="text-base font-bold tracking-tight text-zinc-900 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-zinc-950 flex items-center justify-center text-[8px] text-white">●</span>
            <span>{personalInfo.name || 'Portfolio'}</span>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-zinc-500">
            <a href="#about" className="hover:text-zinc-950 transition-colors">About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-zinc-950 transition-colors">Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-zinc-950 transition-colors">Experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-zinc-950 transition-colors">Projects</a>}
            <a href="#contact" className="text-zinc-950 font-bold hover:opacity-85 border-b-2 border-zinc-950 pb-0.5 transition-opacity">Contact</a>
          </nav>

          {/* Mobile menu trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1 text-zinc-950 focus:outline-none cursor-pointer">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Mobile Nav Overlay */}
        {mobileMenuOpen && (
          <div className="bg-white rounded-2xl border border-zinc-200/85 p-6 flex flex-col gap-4 shadow-lg md:hidden">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold hover:text-zinc-500">About</a>
            {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold hover:text-zinc-500">Skills</a>}
            {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold hover:text-zinc-500">Experience</a>}
            {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-sm font-semibold hover:text-zinc-500">Projects</a>}
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-zinc-950 border-b border-zinc-250 pb-1 w-max">Contact</a>
          </div>
        )}

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Cell 1: Hero Block (Span 2 Cols) */}
          <section id="about" className="md:col-span-2 bg-white rounded-3xl border border-zinc-200/80 p-8 md:p-10 flex flex-col justify-center items-start gap-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 text-xs font-semibold text-zinc-650">
              <Sparkles size={12} className="text-zinc-950" />
              <span>Minimalist Bento Grid</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-zinc-900 font-display">
              Creative developer focused on <span className="underline decoration-zinc-300 decoration-3">visual perfection</span>.
            </h1>

            <p className="text-zinc-500 text-base md:text-lg leading-relaxed font-light">
              {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
            </p>
          </section>

          {/* Cell 2: Quick Info / Contact Card */}
          <section className="bg-white rounded-3xl border border-zinc-200/80 p-8 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Profile Card</span>
              <h2 className="text-2xl font-extrabold text-zinc-900 mt-4">{personalInfo.name}</h2>
              <p className="text-zinc-500 text-sm mt-1">{personalInfo.title}</p>
              
              <div className="mt-6 flex flex-col gap-3 text-sm text-zinc-500 font-light">
                <span className="flex items-center gap-2">
                  <MapPin size={14} className="text-zinc-400" />
                  {personalInfo.location}
                </span>
                {personalInfo.email && (
                  <span className="flex items-center gap-2 truncate">
                    <Mail size={14} className="text-zinc-400" />
                    <a href={\`mailto:\${personalInfo.email}\`} className="hover:underline">{personalInfo.email}</a>
                  </span>
                )}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center gap-4 text-zinc-400">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">
                  <Github size={20} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">
                  <Linkedin size={20} />
                </a>
              )}
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">
                  <Globe size={20} />
                </a>
              )}
            </div>
          </section>

          {/* Cell 3: Capabilities (Span 1 or 2 as needed, let's keep clean grid) */}
          {skills.length > 0 && (
            <section id="skills" className="md:col-span-1 bg-white rounded-3xl border border-zinc-200/80 p-8 flex flex-col gap-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Capabilities</span>
              
              <div className="flex flex-col gap-6">
                {skills.slice(0, 3).map((cat, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">{cat.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((skill, sIdx) => (
                        <span key={sIdx} className="text-xs text-zinc-650 bg-zinc-100 hover:bg-zinc-200/80 px-2.5 py-1 rounded-lg transition-colors">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cell 4: Experience (Span 2 Cols) */}
          {experience.length > 0 && (
            <section id="experience" className="md:col-span-2 bg-white rounded-3xl border border-zinc-200/80 p-8 md:p-10 flex flex-col gap-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Experience Timeline</span>
              
              <div className="flex flex-col gap-8 mt-2">
                {experience.map((job, idx) => (
                  <div key={job.id || idx} className="grid sm:grid-cols-12 gap-4 border-l border-zinc-100 pl-4 relative">
                    <span className="absolute -left-[4.5px] top-[7px] w-2 h-2 rounded-full bg-zinc-950" />
                    
                    <div className="sm:col-span-4 text-xs font-semibold text-zinc-400 font-mono mt-0.5">
                      {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                    </div>
                    <div className="sm:col-span-8 flex flex-col gap-2">
                      <div>
                        <h4 className="text-base font-extrabold text-zinc-900">{job.position}</h4>
                        <p className="text-xs font-bold text-zinc-500">{job.company}</p>
                      </div>
                      <ul className="list-disc pl-4 text-xs text-zinc-500 font-light flex flex-col gap-1 leading-relaxed">
                        {job.description.slice(0, 3).map((desc, dIdx) => (
                          <li key={dIdx}>{desc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cell 5: Education & Certs */}
          <section id="education" className="bg-white rounded-3xl border border-zinc-200/80 p-8 flex flex-col gap-6 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Education & Credentials</span>
            
            <div className="flex flex-col gap-6">
              {education.map((edu, idx) => (
                <div key={edu.id || idx} className="flex flex-col gap-1.5 border-b border-zinc-100 pb-4 last:border-b-0 last:pb-0">
                  <span className="text-[10px] font-mono text-zinc-400">{edu.startDate} — {edu.endDate}</span>
                  <h4 className="text-sm font-extrabold text-zinc-900">{edu.degree}</h4>
                  <p className="text-xs text-zinc-500 font-light">{edu.institution}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cell 6: Projects Showcase (Span 3 Cols) */}
          {projects.length > 0 && (
            <section id="projects" className="md:col-span-3 bg-white rounded-3xl border border-zinc-200/80 p-8 md:p-10 flex flex-col gap-8 shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Selected Creations</span>
              
              <div className="grid md:grid-cols-3 gap-6">
                {projects.map((proj, idx) => (
                  <div key={proj.id || idx} className="border border-zinc-150 rounded-2xl p-5 bg-zinc-50/50 hover:bg-zinc-50 flex flex-col justify-between gap-6 transition-all duration-200 group">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="w-2 h-2 rounded-full bg-zinc-350" />
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-900 transition-colors">
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                      <h4 className="text-base font-extrabold text-zinc-900 group-hover:text-zinc-650 transition-colors">{proj.name}</h4>
                      <p className="text-zinc-500 text-xs mt-2 font-light leading-relaxed">{proj.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.slice(0, 3).map((tech, tIdx) => (
                        <span key={tIdx} className="text-[9px] uppercase font-bold text-zinc-450 tracking-wider">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cell 7: Contact Section (Span 3 Cols) */}
          <section id="contact" className="md:col-span-3 bg-zinc-900 text-white rounded-3xl border border-zinc-950 p-8 md:p-10 flex flex-col gap-8 shadow-xl">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Reach Out</span>
                <h3 className="text-2xl font-extrabold text-white mt-4">Let's build together</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed mt-2">
                  Drop a message below and I will respond to your socket as soon as possible.
                </p>
              </div>

              <div className="md:col-span-2">
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 text-xs">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                      className="bg-zinc-800 border border-zinc-700/50 rounded-xl px-4 py-3 text-white placeholder-zinc-500 outline-none focus:border-white transition-colors" 
                      placeholder="Name"
                    />
                    <input 
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                      className="bg-zinc-800 border border-zinc-700/50 rounded-xl px-4 py-3 text-white placeholder-zinc-500 outline-none focus:border-white transition-colors" 
                      placeholder="Email"
                    />
                  </div>
                  <textarea 
                    rows="3"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    required
                    className="bg-zinc-800 border border-zinc-700/50 rounded-xl px-4 py-3 text-white placeholder-zinc-500 outline-none focus:border-white transition-colors resize-none" 
                    placeholder="Your Message..."
                  ></textarea>
                  
                  <button 
                    type="submit" 
                    disabled={formSubmitted}
                    className="self-start bg-white text-zinc-950 font-bold px-6 py-3 rounded-xl hover:bg-zinc-100 transition-colors flex items-center gap-2 cursor-pointer text-xs uppercase tracking-wider"
                  >
                    {formSubmitted ? (
                      <>
                        <Check size={14} />
                        Dispatched
                      </>
                    ) : (
                      <>
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>

        </div>

        {/* Footer Grid Cell */}
        <footer className="bg-white rounded-2xl border border-zinc-200/80 p-5 text-center text-[10px] text-zinc-400 uppercase tracking-widest font-mono shadow-[0_1px_3px_rgba(0,0,0,0.01),0_8px_16px_-4px_rgba(0,0,0,0.02)]">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </footer>

      </div>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #F4F4F5;
  }
}

.font-display {
  font-family: 'Plus Jakarta Sans', sans-serif;
}

body {
  font-family: 'Inter', sans-serif;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-bento'),
    'vite.config.js': getViteConfig(),
    'index.html': getIndexHtml(personalInfo.name || 'Your Name', FONTS),
    'src/main.jsx': getMainJsx(),
    'src/index.css': indexCss,
    'src/App.jsx': appJsx,
  };
};

export const LivePreview = ({ data, device = 'desktop' }) => {
  const { personalInfo, experience, education, skills, projects, certifications } = data;
  const [formState, setFormState] = React.useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isMobile = device === 'mobile' || device === 'tablet';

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

  return (
    <div className="w-full min-h-screen bg-[#F4F4F5] text-[#18181B] font-sans antialiased overflow-y-auto px-4 py-8 relative">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        
        {/* Header Mockup */}
        <div className="bg-white rounded-xl border border-zinc-200/80 p-4 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.01)] relative z-50">
          <div className="text-sm font-bold tracking-tight text-zinc-900 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-zinc-950 block" />
            <span>{personalInfo.name || 'Portfolio'}</span>
          </div>
          {/* Desktop Nav */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-[10px] font-bold text-zinc-500 uppercase tracking-wider`}>
            <a href="#about" className="hover:text-zinc-900 cursor-pointer">About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-zinc-900 cursor-pointer">Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-zinc-900 cursor-pointer">Experience</a>}
          </div>
          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`${isMobile ? 'block' : 'hidden'} text-[10px] font-bold uppercase tracking-wider text-zinc-950 cursor-pointer`}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobile && mobileMenuOpen && (
          <div className="bg-white rounded-xl border border-zinc-200/85 p-5 flex flex-col gap-3 shadow-md md:hidden font-sans text-xs">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-zinc-500">About</a>
            {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-zinc-500">Skills</a>}
            {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-zinc-500">Experience</a>}
          </div>
        )}

        {/* Bento Grid */}
        <div className="flex flex-col gap-6">
          
          {/* Hero tile */}
          <section id="about" className="bg-white rounded-2xl border border-zinc-200/80 p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-zinc-150 text-[9px] font-bold text-zinc-650 w-max">
              <span>● Bento Minimal</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-900">
              Creative developer focused on <span className="underline decoration-zinc-200 decoration-2">visual perfection</span>.
            </h1>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed font-light">
              {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
            </p>
          </section>

          {/* Contact tile */}
          <section className="bg-white rounded-2xl border border-zinc-200/80 p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
            <div>
              <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-400">Details</span>
              <h2 className="text-lg font-extrabold text-zinc-900 mt-1">{personalInfo.name}</h2>
              <p className="text-zinc-400 text-xs font-mono">{personalInfo.title}</p>
              <p className="text-zinc-500 text-xs mt-2">{personalInfo.location}</p>
            </div>
          </section>

          {/* Skills tile */}
          {skills.length > 0 && (
            <section id="skills" className="bg-white rounded-2xl border border-zinc-200/80 p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
              <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-400">Capabilities</span>
              <div className="flex flex-col gap-4">
                {skills.slice(0, 2).map((cat, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <h4 className="text-[10px] font-bold uppercase text-zinc-900">{cat.category}</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[10px] text-zinc-650 bg-[#F4F4F5] px-2 py-0.5 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Experience tile */}
          {experience.length > 0 && (
            <section id="experience" className="bg-white rounded-2xl border border-zinc-200/80 p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
              <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-400">Timeline</span>
              <div className="flex flex-col gap-4">
                {experience.slice(0, 2).map((job, idx) => (
                  <div key={job.id || idx} className="border-l-2 border-zinc-100 pl-3">
                    <span className="text-[9px] font-mono text-zinc-400">{job.startDate} — {job.endDate || 'Present'}</span>
                    <h4 className="font-extrabold text-zinc-900 text-xs mt-0.5">{job.position}</h4>
                    <p className="text-[10px] text-zinc-500">{job.company}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects tile */}
          {projects.length > 0 && (
            <section id="projects" className="bg-white rounded-2xl border border-zinc-200/80 p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
              <span className="text-[9px] uppercase font-bold tracking-widest text-zinc-400">Creations</span>
              <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
                {projects.slice(0, 4).map((proj, idx) => (
                  <div key={proj.id || idx} className="border border-zinc-150 rounded-xl p-4 bg-zinc-50/50 flex flex-col justify-between">
                    <div>
                      <h4 className="font-extrabold text-zinc-900 text-xs mb-1">{proj.name}</h4>
                      <p className="text-zinc-500 text-[10px] leading-relaxed mb-3">{proj.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {proj.technologies.slice(0, 2).map((tech, tIdx) => (
                        <span key={tIdx} className="text-[8px] font-bold uppercase text-zinc-400 tracking-wider">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

      </div>
    </div>
  );
};
