import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
];

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  Layers, Mail, Phone, MapPin, ExternalLink, Github, 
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
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased relative overflow-hidden pb-16">
      
      {/* Dynamic Glow Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-violet-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-pink-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] left-[30%] w-[45vw] h-[45vw] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-4 z-50 px-4 max-w-5xl mx-auto">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          <a href="#hero" className="flex items-center gap-2.5 font-bold tracking-tight text-white">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-violet-500 to-pink-500 flex items-center justify-center shadow-md">
              <Layers size={14} className="text-white" />
            </div>
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">{personalInfo.name || 'Portfolio'}</span>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-white transition-colors">Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-white transition-colors">Experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-white transition-colors">Projects</a>}
            <a href="#contact" className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-white font-semibold hover:bg-white hover:text-slate-950 transition-all shadow-md">Contact</a>
          </nav>

          {/* Mobile menu trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1.5 rounded-xl bg-white/5 border border-white/10 text-white cursor-pointer">
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/90 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold hover:text-pink-400 transition-colors">About</a>
          {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold hover:text-pink-400 transition-colors">Skills</a>}
          {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold hover:text-pink-400 transition-colors">Experience</a>}
          {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold hover:text-pink-400 transition-colors">Projects</a>}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold bg-gradient-to-r from-violet-500 to-pink-500 text-white px-6 py-2.5 rounded-xl shadow-lg">Contact</a>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 mt-8 flex flex-col gap-8">
        
        {/* Hero Section */}
        <section id="hero" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-pink-400 w-max shadow-inner">
            <Sparkles size={12} />
            <span>Glassmorphic Experience</span>
          </div>
          
          <h1 className="text-3xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
            Designing futuristic products & <br className="hidden md:inline" />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">interactive interfaces</span>.
          </h1>

          <p className="text-slate-400 text-base md:text-lg leading-relaxed font-light max-w-3xl">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#projects" className="bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold rounded-xl px-5 py-3 hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-violet-500/20">
              Explore Creations
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Quick Profile Panel */}
          <section className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between gap-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">system.status</span>
              <h2 className="text-2xl font-extrabold text-white mt-4">{personalInfo.name}</h2>
              <p className="text-slate-400 text-sm mt-1">{personalInfo.title}</p>
              
              <div className="mt-8 flex flex-col gap-4 text-sm text-slate-400 font-light">
                <span className="flex items-center gap-3">
                  <MapPin size={14} className="text-violet-400" />
                  {personalInfo.location}
                </span>
                {personalInfo.email && (
                  <span className="flex items-center gap-3 truncate">
                    <Mail size={14} className="text-violet-400" />
                    <a href={\`mailto:\${personalInfo.email}\`} className="hover:text-white transition-colors">{personalInfo.email}</a>
                  </span>
                )}
                {personalInfo.phone && (
                  <span className="flex items-center gap-3">
                    <Phone size={14} className="text-violet-400" />
                    {personalInfo.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center gap-4 text-slate-400">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:text-white transition-all">
                  <Github size={18} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:text-white transition-all">
                  <Linkedin size={18} />
                </a>
              )}
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 hover:text-white transition-all">
                  <Globe size={18} />
                </a>
              )}
            </div>
          </section>

          {/* Capabilities Panel */}
          {skills.length > 0 && (
            <section id="skills" className="md:col-span-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">skills.directory</span>
              
              <div className="grid sm:grid-cols-2 gap-6 mt-2">
                {skills.map((cat, idx) => (
                  <div key={idx} className="flex flex-col gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 shadow-inner">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/10 pb-2">{cat.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((skill, sIdx) => (
                        <span key={sIdx} className="text-xs text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1 rounded-xl transition-all">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Timeline Experience */}
          {experience.length > 0 && (
            <section id="experience" className="md:col-span-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col gap-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">experience.history</span>
              
              <div className="flex flex-col gap-8">
                {experience.map((job, idx) => (
                  <div key={job.id || idx} className="grid sm:grid-cols-12 gap-4 border-l border-white/10 pl-6 relative">
                    <span className="absolute -left-[5px] top-[7px] w-2.5 h-2.5 rounded-full bg-pink-500 shadow-[0_0_8px_#ec4899]" />
                    
                    <div className="sm:col-span-3 text-xs font-semibold text-slate-400 font-mono mt-0.5">
                      {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                    </div>
                    <div className="sm:col-span-9 flex flex-col gap-2">
                      <div>
                        <h4 className="text-lg font-bold text-white">{job.position}</h4>
                        <p className="text-xs font-semibold text-pink-400">{job.company}</p>
                      </div>
                      <ul className="list-disc pl-4 text-xs text-slate-400 flex flex-col gap-1.5 leading-relaxed font-light">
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

          {/* Projects showcase */}
          {projects.length > 0 && (
            <section id="projects" className="md:col-span-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col gap-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">projects.log</span>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((proj, idx) => (
                  <div key={proj.id || idx} className="border border-white/10 rounded-2xl p-6 bg-white/5 hover:bg-white/10 flex flex-col justify-between gap-6 transition-all duration-300 shadow-md group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                        {proj.link && (
                          <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-white group-hover:text-pink-400 transition-colors">{proj.name}</h4>
                      <p className="text-slate-400 text-xs mt-2 font-light leading-relaxed">{proj.description}</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-1.5 relative z-10">
                      {proj.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="text-[9px] font-semibold text-violet-300 tracking-wider uppercase">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education & Certs */}
          {education.length > 0 && (
            <section id="education" className="md:col-span-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">education.log</span>
              
              <div className="flex flex-col gap-6">
                {education.map((edu, idx) => (
                  <div key={edu.id || idx} className="flex flex-col gap-1.5 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                    <span className="text-[10px] font-mono text-slate-450">{edu.startDate} — {edu.endDate}</span>
                    <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                    <p className="text-xs text-slate-400 font-light">{edu.institution}</p>
                    {edu.gpa && <p className="text-[10px] font-semibold text-pink-400 font-mono mt-1">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications (Col span 1) */}
          {certifications.length > 0 && (
            <section id="certifications" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col gap-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
              <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">credentials.log</span>
              
              <div className="flex flex-col gap-4">
                {certifications.map((cert, idx) => (
                  <div key={cert.id || idx} className="border-b border-white/10 pb-3 flex justify-between items-start last:border-b-0 last:pb-0">
                    <div>
                      <h4 className="text-xs font-bold text-white">{cert.name}</h4>
                      <p className="text-[10px] text-slate-400 font-light mt-0.5">{cert.issuer}</p>
                    </div>
                    {cert.date && <span className="font-mono text-[9px] text-slate-400">{cert.date}</span>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Contact Section */}
          <section id="contact" className="md:col-span-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col gap-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono">socket.establish</span>
                <h3 className="text-2xl font-extrabold text-white mt-4">Establish socket</h3>
                <p className="text-slate-400 text-xs font-light leading-relaxed mt-2">
                  Send your dynamic payload through the frosted matrix. I will establish direct contact.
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
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-pink-500 transition-colors" 
                      placeholder="Name"
                    />
                    <input 
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-pink-500 transition-colors" 
                      placeholder="Email"
                    />
                  </div>
                  <textarea 
                    rows="3"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    required
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-pink-500 transition-colors resize-none" 
                    placeholder="Your Message..."
                  ></textarea>
                  
                  <button 
                    type="submit" 
                    disabled={formSubmitted}
                    className="self-start bg-gradient-to-r from-violet-500 to-pink-500 text-white font-bold px-6 py-3 rounded-xl hover:opacity-95 transition-opacity flex items-center gap-2 cursor-pointer text-xs uppercase tracking-wider shadow-lg shadow-violet-500/20"
                  >
                    {formSubmitted ? (
                      <>
                        <Check size={14} />
                        Dispatched
                      </>
                    ) : (
                      <>
                        Transmit Payload
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 mt-8">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 text-center text-[10px] text-slate-400 uppercase tracking-widest font-mono shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Frosted Matrix Version.</p>
        </div>
      </footer>

    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #020617;
  }
}

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-glassmorphism'),
    'vite.config.js': getViteConfig(),
    'index.html': getIndexHtml(personalInfo.name || 'Your Name', FONTS),
    'src/main.jsx': getMainJsx(),
    'src/index.css': indexCss,
    'src/App.jsx': appJsx,
  };
};

export const LivePreview = ({ data, device = 'desktop' }) => {
  const { personalInfo, experience, skills, projects } = data;
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isMobile = device === 'mobile' || device === 'tablet';

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-y-auto px-4 py-8 relative">
      
      {/* Glow Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[80vw] h-[80vw] rounded-full bg-pink-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-2xl mx-auto flex flex-col gap-6 relative z-10">
        
        {/* Header Mockup */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between shadow-lg relative z-50">
          <div className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
            <span className="w-2 h-2 rounded bg-gradient-to-tr from-violet-500 to-pink-500 block" />
            <span>{personalInfo.name || 'Portfolio'}</span>
          </div>
          {/* Desktop Nav */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider`}>
            <span className="hover:text-white cursor-pointer">About</span>
            {skills.length > 0 && <span className="hover:text-white cursor-pointer">Skills</span>}
            {experience.length > 0 && <span className="hover:text-white cursor-pointer">Experience</span>}
          </div>
          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`${isMobile ? 'block' : 'hidden'} text-[10px] font-bold uppercase tracking-wider text-white cursor-pointer`}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobile && mobileMenuOpen && (
          <div className="backdrop-blur-2xl bg-slate-950/80 rounded-xl border border-white/10 p-5 flex flex-col gap-3 shadow-md md:hidden font-sans text-xs">
            <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-slate-400 cursor-pointer">About</span>
            {skills.length > 0 && <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-slate-400 cursor-pointer">Skills</span>}
            {experience.length > 0 && <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-slate-400 cursor-pointer">Experience</span>}
          </div>
        )}

        {/* Hero */}
        <section id="about" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-bold text-pink-400 w-max">
            <span>● Glassmorphic Vibe</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
            Designing futuristic products & <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">interactive interfaces</span>.
          </h1>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-light">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>
        </section>

        {/* Info panel */}
        <section className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
          <div>
            <span className="text-[9px] uppercase font-bold tracking-widest text-violet-400">system.status</span>
            <h2 className="text-lg font-extrabold text-white mt-1">{personalInfo.name}</h2>
            <p className="text-slate-400 text-xs font-mono">{personalInfo.title}</p>
            <p className="text-slate-500 text-xs mt-2">{personalInfo.location}</p>
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section id="skills" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
            <span className="text-[9px] uppercase font-bold tracking-widest text-violet-400">skills.directory</span>
            <div className="flex flex-col gap-4">
              {skills.slice(0, 2).map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <h4 className="text-[10px] font-bold uppercase text-white">{cat.category}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-[10px] text-slate-350 bg-white/5 border border-white/10 px-2 py-0.5 rounded-lg">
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
          <section id="experience" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
            <span className="text-[9px] uppercase font-bold tracking-widest text-violet-400">experience.timeline</span>
            <div className="flex flex-col gap-4">
              {experience.slice(0, 2).map((job, idx) => (
                <div key={job.id || idx} className="border-l border-white/10 pl-3">
                  <span className="text-[9px] font-mono text-slate-400">{job.startDate} — {job.endDate || 'Present'}</span>
                  <h4 className="font-extrabold text-white text-xs mt-0.5">{job.position}</h4>
                  <p className="text-[10px] text-pink-400 font-semibold">{job.company}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section id="projects" className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
            <span className="text-[9px] uppercase font-bold tracking-widest text-violet-400">projects.log</span>
            <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {projects.slice(0, 4).map((proj, idx) => (
                <div key={proj.id || idx} className="border border-white/15 rounded-xl p-4 bg-white/5 flex flex-col justify-between">
                  <div>
                    <h4 className="font-extrabold text-white text-xs mb-1">{proj.name}</h4>
                    <p className="text-slate-400 text-[10px] leading-relaxed mb-3">{proj.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {proj.technologies.slice(0, 2).map((tech, tIdx) => (
                      <span key={tIdx} className="text-[8px] font-bold uppercase text-violet-300 tracking-wider">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-4 text-center text-[9px] text-slate-400 uppercase tracking-widest font-mono">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};
