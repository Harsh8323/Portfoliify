import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800&family=Geist+Mono:wght@300;400;500;600;700&display=swap"
];

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  Terminal, Mail, Phone, MapPin, ExternalLink, Github, 
  Linkedin, Globe, Menu, X, ArrowUpRight, Check, Command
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
    <div className="min-h-screen bg-[#FCFCFC] text-[#09090B] font-sans antialiased selection:bg-[#E4E4E7]">
      {/* Top technical border */}
      <div className="h-1 bg-zinc-900" />

      {/* Header */}
      <header className="border-b border-zinc-200 sticky top-0 z-50 bg-[#FCFCFC]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-950">
            <Command size={14} />
            <span>{personalInfo.name ? personalInfo.name.toLowerCase().replace(/\\s+/g, '-') : 'developer'}.sh</span>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] text-zinc-500">
            <a href="#about" className="hover:text-zinc-950 transition-colors">01. about</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-zinc-950 transition-colors">02. skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-zinc-950 transition-colors">03. experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-zinc-950 transition-colors">04. projects</a>}
            {education.length > 0 && <a href="#education" className="hover:text-zinc-950 transition-colors">05. education</a>}
            <a href="#contact" className="hover:text-zinc-950 text-zinc-950 font-medium border border-zinc-900 rounded px-2.5 py-0.5 bg-zinc-900 text-white hover:bg-transparent hover:text-zinc-900 transition-all">06. contact</a>
          </nav>

          {/* Mobile menu trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1 text-zinc-950 focus:outline-none cursor-pointer">
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FCFCFC] flex flex-col items-center justify-center gap-8 md:hidden font-mono text-sm">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-500 transition-colors">01. about</a>
          {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-500 transition-colors">02. skills</a>}
          {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-500 transition-colors">03. experience</a>}
          {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-500 transition-colors">04. projects</a>}
          {education.length > 0 && <a href="#education" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-500 transition-colors">05. education</a>}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-500 transition-colors border border-zinc-900 rounded px-4 py-1.5">06. contact</a>
        </div>
      )}

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-24 flex flex-col gap-20 md:gap-32">
        {/* Hero Section */}
        <section id="hero" className="flex flex-col justify-center items-start gap-6 min-h-[55vh] border-b border-zinc-200 pb-12 md:pb-16">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded border border-zinc-200 bg-zinc-50 font-mono text-[10px] font-medium text-zinc-650">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for new projects</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-zinc-950 font-sans">
            Building software systems.<br />
            Focusing on clean engineering.
          </h1>

          <p className="text-zinc-500 text-base md:text-lg max-w-2xl leading-relaxed font-light">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#projects" className="font-mono text-xs border border-zinc-900 bg-zinc-900 text-white rounded px-4 py-2 hover:bg-transparent hover:text-zinc-900 transition-all flex items-center gap-2">
              inspect_projects()
              <ArrowRight size={14} />
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="grid md:grid-cols-12 gap-8 items-start scroll-mt-24">
          <div className="md:col-span-4 border border-zinc-200 rounded-lg p-5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <span className="font-mono text-[10px] text-zinc-400">system_config.json</span>
            <p className="mt-4 text-base font-semibold text-zinc-900">{personalInfo.name}</p>
            <p className="text-zinc-500 text-xs font-mono mt-1">{personalInfo.title}</p>
            <p className="text-zinc-400 text-xs mt-2 flex items-center gap-1.5 font-light">
              <MapPin size={12} />
              {personalInfo.location}
            </p>
            
            <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center gap-4 text-zinc-400">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">
                  <Github size={16} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">
                  <Linkedin size={16} />
                </a>
              )}
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">
                  <Globe size={16} />
                </a>
              )}
            </div>
          </div>
          <div className="md:col-span-8 flex flex-col gap-5 text-zinc-500 font-light leading-relaxed text-base pt-1 md:pl-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-950 font-semibold">sys.stdout</h3>
            <p className="border-l border-zinc-200 pl-4 italic text-zinc-650">{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills Section */}
        {skills.length > 0 && (
          <section id="skills" className="scroll-mt-24 border-t border-zinc-200 pt-12 flex flex-col gap-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-950 font-semibold">02. capabilities</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((cat, idx) => (
                <div key={idx} className="border border-zinc-200 rounded-lg p-5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col gap-4">
                  <h3 className="font-mono text-xs font-semibold text-zinc-900 border-b border-zinc-100 pb-2">
                    {cat.category.toLowerCase()}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="font-mono text-[10px] text-zinc-600 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {projects.length > 0 && (
          <section id="projects" className="scroll-mt-24 border-t border-zinc-200 pt-12 flex flex-col gap-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-950 font-semibold">04. works</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="border border-zinc-200 rounded-lg p-5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-zinc-350 transition-all flex flex-col justify-between group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-zinc-50 border-b border-l border-zinc-150 rotate-45 translate-x-10 -translate-y-10 group-hover:bg-zinc-100 transition-colors" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] text-zinc-400">repo_0{idx + 1}</span>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-950 transition-colors">
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-zinc-950 mb-2">{proj.name}</h3>
                    <p className="text-zinc-500 text-xs leading-relaxed mb-6 font-light">
                      {proj.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 relative z-10">
                    {proj.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="font-mono text-[9px] text-zinc-500 bg-zinc-50 border border-zinc-200 px-1.5 py-0.5 rounded">
                        {tech.toLowerCase()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience Section */}
        {experience.length > 0 && (
          <section id="experience" className="scroll-mt-24 border-t border-zinc-200 pt-12 flex flex-col gap-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-950 font-semibold">03. execution_log</h2>
            
            <div className="flex flex-col border border-zinc-200 rounded-lg bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              {experience.map((job, idx) => (
                <div key={job.id || idx} className="grid md:grid-cols-12 gap-4 p-5 md:p-6 border-t border-zinc-200 first:border-t-0">
                  <div className="md:col-span-3">
                    <span className="font-mono text-[10px] text-zinc-400 block md:mt-1">
                      [{job.startDate} {'->'} {job.endDate || (job.current ? 'PRESENT' : '')}]
                    </span>
                  </div>
                  <div className="md:col-span-9 flex flex-col gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-950">{job.position}</h4>
                      <p className="font-mono text-[10px] text-zinc-400 mt-0.5">{job.company}</p>
                    </div>
                    <ul className="list-disc pl-4 text-xs text-zinc-500 font-light flex flex-col gap-1 leading-relaxed">
                      {job.description.map((desc, dIdx) => (
                        <li key={dIdx}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Certs */}
        <div className="grid md:grid-cols-2 gap-8 border-t border-zinc-200 pt-12">
          {education.length > 0 && (
            <section id="education" className="scroll-mt-24 flex flex-col gap-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-950 font-semibold">05. education</h2>
              <div className="flex flex-col gap-4">
                {education.map((edu, idx) => (
                  <div key={edu.id || idx} className="border border-zinc-200 rounded-lg p-5 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col gap-1.5">
                    <span className="font-mono text-[9px] text-zinc-400">edu_0{idx} // {edu.startDate} — {edu.endDate}</span>
                    <h3 className="text-sm font-semibold text-zinc-950">{edu.degree} in {edu.field}</h3>
                    <p className="text-xs font-light text-zinc-500">{edu.institution}</p>
                    {edu.gpa && <p className="font-mono text-[9px] text-zinc-450 mt-1">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section id="certifications" className="scroll-mt-24 flex flex-col gap-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-950 font-semibold">05. credentials</h2>
              <div className="flex flex-col gap-3">
                {certifications.map((cert, idx) => (
                  <div key={cert.id || idx} className="border-b border-zinc-200 pb-3 flex justify-between items-start">
                    <div>
                      <h3 className="text-xs font-semibold text-zinc-950">{cert.name}</h3>
                      <p className="text-[10px] text-zinc-400 font-light mt-0.5">{cert.issuer}</p>
                    </div>
                    {cert.date && <span className="font-mono text-[9px] text-zinc-400">{cert.date}</span>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-24 border-t border-zinc-900 pt-12 flex flex-col gap-8">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-950 font-semibold mb-4">06. contact</h2>
              <p className="text-zinc-500 text-xs font-light leading-relaxed mb-4">
                Open socket to transmit message. Provide valid details below:
              </p>
              
              <div className="flex flex-col gap-2 font-mono text-[10px] text-zinc-650">
                {personalInfo.email && <a href={\`mailto:\${personalInfo.email}\`} className="hover:text-zinc-950 transition-colors">{personalInfo.email}</a>}
                {personalInfo.phone && <span>{personalInfo.phone}</span>}
              </div>
            </div>
            
            <div className="md:col-span-8">
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 font-mono text-[10px]">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-400 block mb-1">client.name</label>
                    <input 
                      type="text" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                      className="w-full bg-white border border-zinc-200 focus:border-zinc-900 outline-none rounded p-2 text-xs font-sans font-light transition-colors" 
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-400 block mb-1">client.email</label>
                    <input 
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                      className="w-full bg-white border border-zinc-200 focus:border-zinc-900 outline-none rounded p-2 text-xs font-sans font-light transition-colors" 
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-zinc-400 block mb-1">client.message</label>
                  <textarea 
                    rows="3"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    required
                    className="w-full bg-white border border-zinc-200 focus:border-zinc-900 outline-none rounded p-2 text-xs font-sans font-light transition-colors resize-none" 
                    placeholder="Enter payload message..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={formSubmitted}
                  className="self-start border border-zinc-950 bg-zinc-950 text-white rounded px-5 py-2.5 hover:bg-transparent hover:text-zinc-950 transition-all flex items-center gap-2 cursor-pointer text-xs"
                >
                  {formSubmitted ? (
                    <>
                      <Check size={12} />
                      transmission_complete
                    </>
                  ) : (
                    <>
                      transmit_payload()
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-12 text-center text-[9px] text-zinc-400 uppercase tracking-widest font-mono">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. stdout = exit_code_0</p>
      </footer>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #FCFCFC;
  }
}

body {
  font-family: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.font-mono {
  font-family: 'Geist Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-developer'),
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
    <div className="w-full min-h-screen bg-[#FCFCFC] text-[#09090B] font-sans antialiased overflow-y-auto px-4 py-8 md:p-12 relative">
      <div className="max-w-3xl mx-auto flex flex-col gap-16">
        
        {/* Header Mockup */}
        <div className="flex items-center justify-between border-b border-zinc-200 pb-5 relative z-50">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-950">
            <span className="w-2.5 h-2.5 rounded bg-zinc-900 flex items-center justify-center text-[7px] text-white">~</span>
            <span>{personalInfo.name ? personalInfo.name.toLowerCase().replace(/\s+/g, '-') : 'dev'}.sh</span>
          </div>
          {/* Desktop Nav */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 font-mono text-[9px] text-zinc-500`}>
            <span className="hover:text-zinc-950 cursor-pointer">01. about</span>
            {skills.length > 0 && <span className="hover:text-zinc-950 cursor-pointer">02. skills</span>}
            {experience.length > 0 && <span className="hover:text-zinc-950 cursor-pointer">03. experience</span>}
            {projects.length > 0 && <span className="hover:text-zinc-950 cursor-pointer">04. projects</span>}
          </div>
          {/* Mobile Nav Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`${isMobile ? 'block' : 'hidden'} font-mono text-[9px] text-zinc-950 cursor-pointer`}
          >
            {mobileMenuOpen ? 'close_menu()' : 'open_menu()'}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobile && mobileMenuOpen && (
          <div className="absolute inset-x-0 top-20 bg-[#FCFCFC] border-b border-zinc-200 shadow-md flex flex-col gap-3 p-6 z-40 font-mono text-[10px]">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-550">01. about</a>
            {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-550">02. skills</a>}
            {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-550">03. experience</a>}
            {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-zinc-550">04. projects</a>}
          </div>
        )}

        {/* Hero */}
        <section id="about" className="flex flex-col items-start gap-4 py-4">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-zinc-200 bg-zinc-50 font-mono text-[9px] font-medium text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Ready for dispatch</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-950">
            Building software systems.<br />
            Focusing on clean engineering.
          </h1>
          <p className="text-zinc-500 text-sm md:text-base font-light leading-relaxed max-w-xl">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>
        </section>

        {/* Config card */}
        <section className={`grid gap-8 border-t border-zinc-200 pt-12 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
          <div className="col-span-1 border border-zinc-200 rounded-lg p-4 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
            <span className="font-mono text-[9px] text-zinc-400">system_config.json</span>
            <p className="mt-2 text-sm font-semibold text-zinc-900">{personalInfo.name}</p>
            <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{personalInfo.title}</p>
            <p className="text-[10px] text-zinc-500 font-mono mt-2">{personalInfo.location}</p>
          </div>
          <div className={`${isMobile ? 'col-span-1' : 'col-span-2'} text-sm text-zinc-500 leading-relaxed font-light`}>
            <span className="font-mono text-[10px] uppercase text-zinc-950 font-semibold block mb-2">sys.stdout</span>
            <p className="border-l-2 border-zinc-200 pl-3 italic">{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section id="skills" className="border-t border-zinc-200 pt-12 flex flex-col gap-6">
            <h2 className="font-mono text-[10px] uppercase tracking-wider text-zinc-950 font-semibold">02. capabilities</h2>
            <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {skills.map((cat, idx) => (
                <div key={idx} className="border border-zinc-200 rounded-lg p-4 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.01)] flex flex-col gap-3">
                  <h3 className="font-mono text-[10px] font-semibold text-zinc-900 border-b border-zinc-150 pb-1">{cat.category.toLowerCase()}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="font-mono text-[9px] text-zinc-650 bg-zinc-55 border border-zinc-150 px-1.5 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section id="experience" className="border-t border-zinc-200 pt-12 flex flex-col gap-6">
            <h2 className="font-mono text-[10px] uppercase tracking-wider text-zinc-950 font-semibold">03. execution_log</h2>
            <div className="flex flex-col border border-zinc-200 rounded-lg bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
              {experience.map((job, idx) => (
                <div key={job.id || idx} className={`grid gap-4 p-4 border-t border-zinc-200 first:border-t-0 ${isMobile ? 'grid-cols-1' : 'grid-cols-12'}`}>
                  <span className={`font-mono text-[9px] text-zinc-400 block ${isMobile ? 'col-span-1' : 'col-span-3 sm:mt-0.5'}`}>
                    [{job.startDate} {'->'} {job.endDate || (job.current ? 'PRESENT' : '')}]
                  </span>
                  <div className={`${isMobile ? 'col-span-1' : 'col-span-9'} flex flex-col gap-1`}>
                    <h4 className="font-semibold text-zinc-950 text-xs">{job.position}</h4>
                    <p className="font-mono text-[9px] text-zinc-400 mt-0.5">{job.company}</p>
                    <ul className="list-disc pl-4 text-xs text-zinc-500 font-light flex flex-col gap-1 leading-relaxed mt-2">
                      {job.description.map((desc, dIdx) => (
                        <li key={dIdx}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section id="projects" className="border-t border-zinc-200 pt-12 flex flex-col gap-6">
            <h2 className="font-mono text-[10px] uppercase tracking-wider text-zinc-950 font-semibold">04. works</h2>
            <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="border border-zinc-200 rounded-lg p-4 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.01)] flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-[9px] font-mono text-zinc-400 mb-2">
                      <span>repo_0{idx + 1}</span>
                    </div>
                    <h4 className="font-semibold text-zinc-950 text-xs mb-1.5">{proj.name}</h4>
                    <p className="text-[11px] text-zinc-500 mb-4 font-light leading-relaxed">{proj.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="font-mono text-[8px] text-zinc-500 bg-zinc-50 border border-zinc-200 px-1 py-0.5 rounded">
                        {tech.toLowerCase()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="border-t border-zinc-200 pt-8 text-center text-[9px] text-zinc-400 uppercase tracking-widest font-mono">
          <p>© {new Date().getFullYear()} {personalInfo.name}. stdout = exit_code_0</p>
        </div>

      </div>
    </div>
  );
};
