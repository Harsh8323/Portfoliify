import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
];

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  ArrowRight, Mail, Phone, MapPin, ExternalLink, Github, 
  Linkedin, Globe, Menu, X, ArrowUpRight, Check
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
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1C1E] font-sans antialiased">
      {/* Top Banner Accent */}
      <div className="h-1.5 bg-[#8C7A5F]" />

      {/* Header */}
      <header className="border-b border-[#E6E2DA] sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <a href="#hero" className="text-xl md:text-2xl font-serif tracking-tight text-[#1C1C1E] font-semibold">
            {personalInfo.name || 'Editorial Portfolio'}
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase text-[#6C6A64]">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-black transition-colors">Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-black transition-colors">Experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-black transition-colors">Projects</a>}
            {education.length > 0 && <a href="#education" className="hover:text-black transition-colors">Education</a>}
            <a href="#contact" className="hover:text-black transition-colors text-black font-semibold border-b border-[#8C7A5F] pb-0.5">Contact</a>
          </nav>

          {/* Mobile menu trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1 text-[#1C1C1E] focus:outline-none cursor-pointer">
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF9F6] flex flex-col items-center justify-center gap-8 md:hidden">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif hover:text-[#8C7A5F] transition-colors">About</a>
          {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif hover:text-[#8C7A5F] transition-colors">Skills</a>}
          {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif hover:text-[#8C7A5F] transition-colors">Experience</a>}
          {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif hover:text-[#8C7A5F] transition-colors">Projects</a>}
          {education.length > 0 && <a href="#education" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif hover:text-[#8C7A5F] transition-colors">Education</a>}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-serif text-[#8C7A5F] border-b border-[#8C7A5F] pb-1">Contact</a>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-6 py-12 md:py-24 flex flex-col gap-24 md:gap-36">
        {/* Hero Section */}
        <section id="hero" className="flex flex-col justify-center items-start gap-8 min-h-[50vh] border-b border-[#E6E2DA] pb-16">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#8C7A5F]">
            <span>Vol. {new Date().getFullYear()}</span>
            <span className="w-6 h-px bg-[#8C7A5F]" />
            <span>Editorial Selection</span>
          </div>
          
          <h1 className="text-4xl md:text-8xl font-serif tracking-tight leading-[1.05] text-[#1C1C1E]">
            Striving for <span className="font-normal italic text-[#8C7A5F]">simplicity</span>,<br />
            designed with <span className="font-normal italic">intent</span>.
          </h1>

          <div className="grid md:grid-cols-3 gap-6 w-full pt-4">
            <div className="md:col-span-2 text-[#6C6A64] text-lg md:text-xl font-light leading-relaxed">
              {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
            </div>
            <div className="md:col-span-1 flex flex-col justify-end items-start md:items-end gap-2">
              <span className="text-[11px] font-semibold tracking-widest text-[#8C7A5F] uppercase">Role / Specialization</span>
              <span className="text-base text-right font-serif italic text-black">{personalInfo.title || 'Creative Developer'}</span>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="grid md:grid-cols-12 gap-8 items-start scroll-mt-28">
          <div className="md:col-span-4 border-l-2 border-[#8C7A5F] pl-6 py-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C7A5F]">Biography</h2>
            <p className="mt-3 text-2xl font-serif text-[#1C1C1E]">{personalInfo.name}</p>
            <p className="text-[#6C6A64] text-sm font-light mt-1">{personalInfo.location}</p>
            
            <div className="mt-6 flex items-center gap-4 text-[#6C6A64]">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  <Github size={18} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  <Linkedin size={18} />
                </a>
              )}
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  <Globe size={18} />
                </a>
              )}
            </div>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6 text-[#6C6A64] font-light leading-relaxed text-lg pt-2 md:pl-8">
            <p>{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills Section */}
        {skills.length > 0 && (
          <section id="skills" className="scroll-mt-28 border-t border-[#E6E2DA] pt-16 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C7A5F]">Selected Capabilities</h2>
              <span className="text-[11px] font-mono text-[#6C6A64] italic">Areas of Expertise</span>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              {skills.map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-5 border-t border-[#E6E2DA] pt-6">
                  <h3 className="text-sm font-serif italic text-black font-semibold">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-x-8 gap-y-3">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-[#6C6A64] font-light text-base hover:text-black border-b border-[#FAF9F6] hover:border-[#8C7A5F] pb-0.5 transition-all duration-200">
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
          <section id="projects" className="scroll-mt-28 border-t border-[#E6E2DA] pt-16 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C7A5F]">Featured Projects</h2>
              <span className="text-[11px] font-mono text-[#6C6A64] italic">Selected Works</span>
            </div>
            
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="flex flex-col justify-between border-t border-[#E6E2DA] pt-6 group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-[#8C7A5F]">{String(idx + 1).padStart(2, '0')}</span>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[#6C6A64] hover:text-black transition-colors">
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                    <h3 className="text-2xl font-serif text-[#1C1C1E] mb-3 group-hover:text-[#8C7A5F] transition-colors">{proj.name}</h3>
                    <p className="text-[#6C6A64] text-sm font-light mb-6 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] font-mono tracking-wider text-[#8C7A5F] bg-[#8C7A5F]/5 border border-[#8C7A5F]/20 px-2 py-0.5 rounded">
                        {tech}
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
          <section id="experience" className="scroll-mt-28 border-t border-[#E6E2DA] pt-16 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C7A5F]">Professional Engagements</h2>
              <span className="text-[11px] font-mono text-[#6C6A64] italic">Timeline</span>
            </div>

            <div className="flex flex-col">
              {experience.map((job, idx) => (
                <div key={job.id || idx} className="grid md:grid-cols-12 gap-6 md:gap-12 border-t border-[#E6E2DA] py-8 first:border-t-0">
                  <div className="md:col-span-3">
                    <span className="text-xs uppercase tracking-widest text-[#8C7A5F] font-semibold font-mono">
                      {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                    </span>
                  </div>
                  <div className="md:col-span-9 flex flex-col gap-3">
                    <div>
                      <h3 className="text-xl font-serif text-black">{job.position}</h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8C7A5F] mt-1">{job.company}</p>
                    </div>
                    <ul className="flex flex-col gap-2 text-[#6C6A64] text-sm font-light list-disc pl-4 leading-relaxed">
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
        <div className="grid md:grid-cols-2 gap-16 border-t border-[#E6E2DA] pt-16">
          {education.length > 0 && (
            <section id="education" className="scroll-mt-28 flex flex-col gap-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C7A5F]">Education</h2>
              <div className="flex flex-col gap-8">
                {education.map((edu, idx) => (
                  <div key={edu.id || idx} className="flex flex-col gap-2 border-l-2 border-[#E6E2DA] pl-4">
                    <span className="text-xs font-mono text-[#6C6A64]">{edu.startDate} — {edu.endDate}</span>
                    <h3 className="text-lg font-serif text-black">{edu.degree} in {edu.field}</h3>
                    <p className="text-sm font-light text-[#6C6A64]">{edu.institution}</p>
                    {edu.gpa && <p className="text-xs text-[#8C7A5F] font-semibold mt-1">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section id="certifications" className="scroll-mt-28 flex flex-col gap-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C7A5F]">Credentials</h2>
              <div className="flex flex-col gap-6">
                {certifications.map((cert, idx) => (
                  <div key={cert.id || idx} className="border-b border-[#E6E2DA] pb-4 flex flex-col gap-1">
                    <h3 className="font-serif text-black font-semibold">{cert.name}</h3>
                    <div className="flex justify-between items-center text-xs font-light text-[#6C6A64]">
                      <span>{cert.issuer}</span>
                      {cert.date && <span>{cert.date}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-28 border-t-2 border-black pt-16 flex flex-col gap-10">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-1">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C7A5F] mb-4">Correspondence</h2>
              <p className="text-[#6C6A64] font-light text-sm leading-relaxed">
                If you wish to discuss projects, ideas, or opportunities, please reach out.
              </p>
              
              <div className="mt-6 flex flex-col gap-2 text-xs font-semibold uppercase tracking-wider text-black">
                {personalInfo.email && <a href={\`mailto:\${personalInfo.email}\`} className="hover:text-[#8C7A5F] transition-colors">{personalInfo.email}</a>}
                {personalInfo.phone && <span className="text-[#6C6A64]">{personalInfo.phone}</span>}
              </div>
            </div>
            
            <div className="md:col-span-2">
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <input 
                      type="text" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                      className="w-full bg-transparent border-b border-[#E6E2DA] focus:border-black outline-none py-3 text-sm font-light transition-colors" 
                      placeholder="NAME *"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                      className="w-full bg-transparent border-b border-[#E6E2DA] focus:border-black outline-none py-3 text-sm font-light transition-colors" 
                      placeholder="EMAIL *"
                    />
                  </div>
                </div>
                <div>
                  <textarea 
                    rows="3"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    required
                    className="w-full bg-transparent border-b border-[#E6E2DA] focus:border-black outline-none py-3 text-sm font-light transition-colors resize-none" 
                    placeholder="MESSAGE *"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={formSubmitted}
                  className="self-start uppercase tracking-[0.2em] font-semibold text-xs border border-black bg-black text-[#FAF9F6] px-8 py-3 hover:bg-transparent hover:text-black transition-all flex items-center gap-2 cursor-pointer"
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
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E6E2DA] py-12 text-center text-[10px] text-[#6C6A64] uppercase tracking-widest font-mono">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. Set in Playfair & Inter.</p>
      </footer>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #FAF9F6;
  }
}

.font-serif {
  font-family: 'Playfair Display', Georgia, serif;
}

body {
  font-family: 'Inter', sans-serif;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-editorial'),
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
    <div className="w-full min-h-screen bg-[#FAF9F6] text-[#1C1C1E] font-sans antialiased overflow-y-auto px-4 py-8 md:p-12 relative">
      <div className="max-w-3xl mx-auto flex flex-col gap-16">
        
        {/* Header Mockup */}
        <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-6 relative z-50">
          <div className="text-base font-serif font-semibold tracking-tight">
            {personalInfo.name || 'Editorial Portfolio'}
          </div>
          {/* Desktop Nav */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-[10px] font-semibold tracking-wider uppercase text-[#6C6A64]`}>
            <a href="#about" className="hover:text-black cursor-pointer">About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-black cursor-pointer">Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-black cursor-pointer">Experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-black cursor-pointer">Projects</a>}
          </div>
          {/* Mobile Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`${isMobile ? 'block' : 'hidden'} text-[10px] uppercase font-semibold tracking-wider cursor-pointer`}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobile && mobileMenuOpen && (
          <div className="absolute inset-x-0 top-20 bg-[#FAF9F6] border-b border-[#E6E2DA] shadow-lg flex flex-col gap-4 p-6 z-40">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#8C7A5F]">About</a>
            {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#8C7A5F]">Skills</a>}
            {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#8C7A5F]">Experience</a>}
            {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#8C7A5F]">Projects</a>}
          </div>
        )}

        {/* Hero */}
        <section id="about" className="flex flex-col items-start gap-4 py-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C7A5F] font-semibold">Editorial Edition</span>
          <h1 className="text-3xl md:text-5xl font-serif tracking-tight leading-tight">
            Striving for <span className="font-normal italic text-[#8C7A5F]">simplicity</span>,<br />
            designed with <span className="font-normal italic">intent</span>.
          </h1>
          <p className="text-[#6C6A64] text-sm md:text-base font-light leading-relaxed max-w-xl">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>
        </section>

        {/* Bio grid */}
        <section className={`grid gap-8 border-t border-[#E6E2DA] pt-12 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
          <div className="col-span-1 border-l-2 border-[#8C7A5F] pl-4">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C7A5F]">
              Biography
            </h2>
            <p className="mt-2 text-sm font-semibold">{personalInfo.name}</p>
            <p className="text-xs text-[#6C6A64] font-light mt-0.5">{personalInfo.location}</p>
          </div>
          <div className={`${isMobile ? 'col-span-1' : 'col-span-2'} text-sm text-[#6C6A64] font-light leading-relaxed`}>
            <p>{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section id="skills" className="border-t border-[#E6E2DA] pt-12 flex flex-col gap-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C7A5F]">
              Capabilities
            </h2>
            <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {skills.map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-2 border-t border-[#E6E2DA] pt-4">
                  <h3 className="text-xs font-serif italic text-black font-semibold">{cat.category}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-xs text-[#6C6A64] font-light hover:text-black">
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
          <section id="experience" className="border-t border-[#E6E2DA] pt-12 flex flex-col gap-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C7A5F]">
              Engagements
            </h2>
            <div className="flex flex-col">
              {experience.map((job, idx) => (
                <div key={job.id || idx} className={`grid gap-4 border-t border-[#E6E2DA] py-6 first:border-t-0 first:pt-0 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  <span className="text-xs uppercase tracking-widest text-[#8C7A5F] font-mono">
                    {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                  </span>
                  <div className={`${isMobile ? 'col-span-1' : 'col-span-2'} flex flex-col gap-2`}>
                    <div>
                      <h4 className="font-serif font-semibold text-black text-sm">{job.position}</h4>
                      <p className="text-[10px] uppercase tracking-wider text-[#8C7A5F] font-bold mt-0.5">{job.company}</p>
                    </div>
                    <ul className="list-disc pl-4 text-xs text-[#6C6A64] font-light flex flex-col gap-1 leading-relaxed">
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
          <section id="projects" className="border-t border-[#E6E2DA] pt-12 flex flex-col gap-6">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8C7A5F]">
              Selected Works
            </h2>
            <div className={`grid gap-8 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="border-t border-[#E6E2DA] pt-4 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-mono font-bold text-[#8C7A5F]">{String(idx + 1).padStart(2, '0')}</span>
                    <h4 className="font-serif text-black text-sm font-semibold mb-2 mt-1">{proj.name}</h4>
                    <p className="text-xs text-[#6C6A64] mb-4 font-light leading-relaxed">{proj.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[9px] font-mono text-[#8C7A5F]">
                        #{tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="border-t border-[#E6E2DA] pt-8 text-center text-[9px] text-[#6C6A64] uppercase tracking-widest font-mono">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Editorial Edition.</p>
        </div>

      </div>
    </div>
  );
};
