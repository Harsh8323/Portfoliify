import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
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
    <div className="min-h-screen bg-[#FDFDFB] text-[#1E1E1E] font-sans antialiased relative">
      {/* Header */}
      <header className="border-b border-[#E8E8E3] bg-[#FDFDFB] sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="#hero" className="text-lg font-bold uppercase tracking-[0.2em] font-display">
            {personalInfo.name ? personalInfo.name.split(' ')[0] : 'PORTFOLIO'}
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10 text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E6A]">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-black transition-colors">Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-black transition-colors">Experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-black transition-colors">Projects</a>}
            {education.length > 0 && <a href="#education" className="hover:text-black transition-colors">Education</a>}
            <a href="#contact" className="hover:text-black transition-colors border-b border-black pb-0.5">Contact</a>
          </nav>

          {/* Mobile menu trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1 text-[#1E1E1E] focus:outline-none cursor-pointer">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FDFDFB] flex flex-col items-center justify-center gap-8 md:hidden">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-xl uppercase tracking-widest font-semibold hover:text-[#C5A880]">About</a>
          {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-xl uppercase tracking-widest font-semibold hover:text-[#C5A880]">Skills</a>}
          {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-xl uppercase tracking-widest font-semibold hover:text-[#C5A880]">Experience</a>}
          {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-xl uppercase tracking-widest font-semibold hover:text-[#C5A880]">Projects</a>}
          {education.length > 0 && <a href="#education" onClick={() => setMobileMenuOpen(false)} className="text-xl uppercase tracking-widest font-semibold hover:text-[#C5A880]">Education</a>}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-xl uppercase tracking-widest font-semibold border-b border-black pb-1">Contact</a>
        </div>
      )}

      <main className="max-w-4xl mx-auto px-6 py-16 md:py-28 flex flex-col gap-24 md:gap-40">
        {/* Hero Section */}
        <section id="hero" className="flex flex-col justify-center items-start gap-8 min-h-[60vh]">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-bold">Introduction</span>
          
          <h1 className="text-4xl md:text-7xl font-extralight tracking-tight leading-[1.1] font-display text-[#1E1E1E]">
            Designing clean digital <br />
            experiences as a <br />
            <span className="font-normal italic text-[#C5A880]">{personalInfo.title || 'Creative Developer'}</span>
          </h1>

          <p className="text-[#6E6E6A] text-lg md:text-xl max-w-2xl leading-relaxed font-light">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>

          <div className="flex items-center gap-8 pt-4">
            <a href="#projects" className="group flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-semibold text-black hover:opacity-75 transition-opacity">
              View my creations
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="grid md:grid-cols-3 gap-12 items-start scroll-mt-24 border-t border-[#E8E8E3] pt-16">
          <div className="md:col-span-1">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              Who I Am
            </h2>
            <p className="mt-4 text-[#1E1E1E] font-medium text-lg">
              {personalInfo.name}
            </p>
            <p className="text-[#6E6E6A] text-sm font-light mt-1">
              {personalInfo.location}
            </p>
            
            <div className="mt-8 flex items-center gap-4 text-[#6E6E6A]">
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
          <div className="md:col-span-2 flex flex-col gap-6 text-[#6E6E6A] font-light leading-relaxed text-lg">
            <p>{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills Section */}
        {skills.length > 0 && (
          <section id="skills" className="scroll-mt-24 border-t border-[#E8E8E3] pt-16 flex flex-col gap-10">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              Skillset & Capabilities
            </h2>
            <div className="grid md:grid-cols-2 gap-10">
              {skills.map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-[#6E6E6A] font-light text-base border-b border-[#E8E8E3] pb-1 hover:text-black hover:border-black transition-colors">
                        {skill}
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
          <section id="experience" className="scroll-mt-24 border-t border-[#E8E8E3] pt-16 flex flex-col gap-10">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              Professional History
            </h2>
            <div className="flex flex-col gap-12">
              {experience.map((job, idx) => (
                <div key={job.id || idx} className="grid md:grid-cols-3 gap-6 md:gap-12">
                  <div className="md:col-span-1">
                    <span className="text-xs uppercase tracking-widest text-[#6E6E6A] font-medium font-mono">
                      {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                    </span>
                  </div>
                  <div className="md:col-span-2 flex flex-col gap-4">
                    <div>
                      <h3 className="text-xl font-medium text-black">{job.position}</h3>
                      <p className="text-xs uppercase tracking-wider text-[#C5A880] font-bold mt-1">{job.company}</p>
                    </div>
                    <ul className="flex flex-col gap-2 text-[#6E6E6A] text-sm font-light list-disc pl-4 leading-relaxed">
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

        {/* Projects Section */}
        {projects.length > 0 && (
          <section id="projects" className="scroll-mt-24 border-t border-[#E8E8E3] pt-16 flex flex-col gap-10">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              Selected Creations
            </h2>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
              {projects.map((proj, idx) => {
                const CardContent = (
                  <>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-medium text-black group-hover:text-[#C5A880] transition-colors">{proj.name}</h3>
                        {proj.link && (
                          <span className="text-[#6E6E6A] group-hover:text-black transition-colors">
                            <ExternalLink size={16} />
                          </span>
                        )}
                      </div>
                      <p className="text-[#6E6E6A] text-sm font-light mb-6 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      {proj.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="text-xs uppercase tracking-wider text-[#C5A880] font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </>
                );

                const cardClass = "flex flex-col justify-between border-t border-[#E8E8E3] pt-6 group cursor-pointer block";

                return proj.link ? (
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" key={proj.id || idx} className={cardClass}>
                    {CardContent}
                  </a>
                ) : (
                  <div key={proj.id || idx} className="flex flex-col justify-between border-t border-[#E8E8E3] pt-6 group">
                    {CardContent}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Education & Certs */}
        <div className="grid md:grid-cols-2 gap-16 border-t border-[#E8E8E3] pt-16">
          {education.length > 0 && (
            <section id="education" className="scroll-mt-24 flex flex-col gap-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
                Education
              </h2>
              <div className="flex flex-col gap-8">
                {education.map((edu, idx) => (
                  <div key={edu.id || idx} className="flex flex-col gap-1.5">
                    <span className="text-xs font-mono text-[#6E6E6A]">{edu.startDate} — {edu.endDate}</span>
                    <h3 className="text-lg font-medium text-black">{edu.degree} in {edu.field}</h3>
                    <p className="text-sm font-light text-[#6E6E6A]">{edu.institution}</p>
                    {edu.gpa && <p className="text-xs text-[#C5A880] font-semibold font-mono mt-1">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section id="certifications" className="scroll-mt-24 flex flex-col gap-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
                Credentials
              </h2>
              <div className="flex flex-col gap-6">
                {certifications.map((cert, idx) => (
                  <div key={cert.id || idx} className="border-b border-[#E8E8E3] pb-4 flex flex-col gap-1">
                    <h3 className="font-medium text-black">{cert.name}</h3>
                    <div className="flex justify-between items-center text-xs font-light text-[#6E6E6A]">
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
        <section id="contact" className="scroll-mt-24 border-t border-black pt-16 flex flex-col gap-10">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-1">
              <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880] mb-4">
                Get In Touch
              </h2>
              <p className="text-[#6E6E6A] font-light text-sm leading-relaxed">
                Feel free to email me regarding work opportunities, projects or just general chat.
              </p>
              
              <div className="mt-6 flex flex-col gap-2 text-xs font-semibold uppercase tracking-wider text-black">
                {personalInfo.email && <a href={\`mailto:\${personalInfo.email}\`} className="hover:underline">{personalInfo.email}</a>}
                {personalInfo.phone && <span className="text-[#6E6E6A]">{personalInfo.phone}</span>}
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
                      className="w-full bg-transparent border-b border-[#E8E8E3] focus:border-black outline-none py-2 text-sm font-light transition-colors" 
                      placeholder="YOUR NAME *"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                      className="w-full bg-transparent border-b border-[#E8E8E3] focus:border-black outline-none py-2 text-sm font-light transition-colors" 
                      placeholder="YOUR EMAIL *"
                    />
                  </div>
                </div>
                <div>
                  <textarea 
                    rows="3"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    required
                    className="w-full bg-transparent border-b border-[#E8E8E3] focus:border-black outline-none py-2 text-sm font-light transition-colors resize-none" 
                    placeholder="YOUR MESSAGE *"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={formSubmitted}
                  className="self-start uppercase tracking-[0.2em] font-semibold text-xs border border-black px-6 py-3 hover:bg-black hover:text-white transition-all flex items-center gap-2 cursor-pointer"
                >
                  {formSubmitted ? (
                    <>
                      <Check size={14} />
                      Sent
                    </>
                  ) : (
                    <>
                      Submit Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E8E8E3] py-12 text-center text-xs text-[#8E8E8A] uppercase tracking-widest font-mono">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #FDFDFB;
  }
}

.font-display {
  font-family: 'Cinzel', serif;
}

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-minimal'),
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
    <div className="w-full min-h-screen bg-[#FDFDFB] text-[#1E1E1E] font-sans antialiased overflow-y-auto px-4 py-8 md:p-12 relative">
      <div className="max-w-3xl mx-auto flex flex-col gap-16">
        
        {/* Header Mockup */}
        <div className="flex items-center justify-between border-b border-[#E8E8E3] pb-6 relative z-50">
          <div className="text-base font-bold uppercase tracking-[0.2em] font-display">
            {personalInfo.name ? personalInfo.name.split(' ')[0] : 'PORTFOLIO'}
          </div>
          {/* Desktop Nav links */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-xs uppercase tracking-wider text-[#6E6E6A] font-semibold`}>
            <a href="#about" className="hover:text-black cursor-pointer">About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-black cursor-pointer">Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-black cursor-pointer">Experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-black cursor-pointer">Projects</a>}
          </div>
          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`${isMobile ? 'block' : 'hidden'} p-1 text-[#1E1E1E] focus:outline-none cursor-pointer`}
          >
            {mobileMenuOpen ? (
              <span className="text-[11px] font-semibold uppercase tracking-wider">Close</span>
            ) : (
              <span className="text-[11px] font-semibold uppercase tracking-wider">Menu</span>
            )}
          </button>
        </div>

        {/* Mobile menu overlay */}
        {isMobile && mobileMenuOpen && (
          <div className="absolute inset-x-0 top-20 bg-[#FDFDFB] border-b border-[#E8E8E3] shadow-lg flex flex-col gap-4 p-6 z-40">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#C5A880]">About</a>
            {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#C5A880]">Skills</a>}
            {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#C5A880]">Experience</a>}
            {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-xs uppercase tracking-widest font-semibold hover:text-[#C5A880]">Projects</a>}
          </div>
        )}

        {/* Hero */}
        <section id="about" className="flex flex-col items-start gap-4 py-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A880] font-bold">Introduction</span>
          <h1 className="text-3xl md:text-5xl font-extralight tracking-tight leading-tight text-[#1E1E1E] font-display">
            Designing clean digital <br />
            experiences as a <br />
            <span className="font-normal italic text-[#C5A880]">{personalInfo.title || 'Creative Developer'}</span>
          </h1>
          <p className="text-[#6E6E6A] text-sm md:text-base max-w-xl font-light leading-relaxed">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>
        </section>

        {/* Who I Am */}
        <section className={`grid gap-8 border-t border-[#E8E8E3] pt-12 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
          <div className="col-span-1">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              Who I Am
            </h2>
            <p className="mt-3 text-sm font-semibold">{personalInfo.name}</p>
            <p className="text-xs text-[#6E6E6A] font-light mt-0.5">{personalInfo.location}</p>
          </div>
          <div className={`${isMobile ? 'col-span-1' : 'col-span-2'} text-sm text-[#6E6E6A] font-light leading-relaxed`}>
            <p>{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section id="skills" className="border-t border-[#E8E8E3] pt-12 flex flex-col gap-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              Capabilities
            </h2>
            <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {skills.map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">{cat.category}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-xs text-[#6E6E6A] font-light border-b border-[#E8E8E3] pb-0.5">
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
          <section id="experience" className="border-t border-[#E8E8E3] pt-12 flex flex-col gap-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              History
            </h2>
            <div className="flex flex-col gap-8">
              {experience.map((job, idx) => (
                <div key={job.id || idx} className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  <span className="text-xs uppercase tracking-widest text-[#6E6E6A] font-mono">
                    {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                  </span>
                  <div className={`${isMobile ? 'col-span-1' : 'col-span-2'} flex flex-col gap-2`}>
                    <div>
                      <h4 className="font-semibold text-black text-sm">{job.position}</h4>
                      <p className="text-[10px] uppercase tracking-wider text-[#C5A880] font-bold mt-0.5">{job.company}</p>
                    </div>
                    <ul className="list-disc pl-4 text-xs text-[#6E6E6A] font-light flex flex-col gap-1 leading-relaxed">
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
          <section id="projects" className="border-t border-[#E8E8E3] pt-12 flex flex-col gap-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A880]">
              Creations
            </h2>
            <div className={`grid gap-8 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {projects.map((proj, idx) => {
                const CardContent = (
                  <>
                    <div>
                      <h4 className="font-medium text-black text-sm mb-2 group-hover:text-[#C5A880] transition-colors">{proj.name}</h4>
                      <p className="text-xs text-[#6E6E6A] mb-4 font-light leading-relaxed">{proj.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {proj.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="text-[9px] uppercase tracking-wider text-[#C5A880] font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </>
                );

                const cardClass = "flex flex-col justify-between border-t border-[#E8E8E3] pt-4 group cursor-pointer block";

                return proj.link ? (
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" key={proj.id || idx} className={cardClass}>
                    {CardContent}
                  </a>
                ) : (
                  <div key={proj.id || idx} className="flex flex-col justify-between border-t border-[#E8E8E3] pt-4 group">
                    {CardContent}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Footer */}
        <div className="border-t border-[#E8E8E3] pt-8 text-center text-[10px] text-[#8E8E8A] uppercase tracking-widest font-mono">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};
