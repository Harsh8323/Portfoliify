import React from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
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
    <div className="min-h-screen bg-[#FAF9F5] text-[#121212] font-sans antialiased selection:bg-[#EAE8E0] selection:text-black">
      
      {/* Header */}
      <header className="border-b border-[#E3DFD5] bg-[#FAF9F5] sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
          <a href="#hero" className="text-sm font-semibold uppercase tracking-[0.25em] font-serif text-black">
            {personalInfo.name ? personalInfo.name.split(' ')[0] : 'PORTFOLIO'}
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-[#605F5A]">
            <a href="#about" className="hover:text-black transition-colors">01 / About</a>
            {skills.length > 0 && <a href="#skills" className="hover:text-black transition-colors">02 / Skills</a>}
            {experience.length > 0 && <a href="#experience" className="hover:text-black transition-colors">03 / Experience</a>}
            {projects.length > 0 && <a href="#projects" className="hover:text-black transition-colors">04 / Projects</a>}
            <a href="#contact" className="hover:text-black transition-colors border-b-2 border-black pb-0.5">05 / Contact</a>
          </nav>

          {/* Mobile menu trigger */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-1 text-[#121212] focus:outline-none cursor-pointer">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF9F5] flex flex-col items-center justify-center gap-8 md:hidden">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-widest font-semibold font-serif">01 / About</a>
          {skills.length > 0 && <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-widest font-semibold font-serif">02 / Skills</a>}
          {experience.length > 0 && <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-widest font-semibold font-serif">03 / Experience</a>}
          {projects.length > 0 && <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-widest font-semibold font-serif">04 / Projects</a>}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-widest font-semibold font-serif border-b border-black pb-1">05 / Contact</a>
        </div>
      )}

      <main className="max-w-4xl mx-auto px-6 py-16 md:py-32 flex flex-col gap-24 md:gap-44">
        
        {/* Hero Section */}
        <section id="hero" className="flex flex-col justify-center items-start gap-8 min-h-[55vh]">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#A69B85] font-extrabold font-mono">01. prologue</span>
          
          <h1 className="text-4xl md:text-7xl font-extralight tracking-tight leading-[1.08] font-serif text-[#121212]">
            Crafting elegant digital <br />
            solutions with a focus on <br />
            <span className="italic font-normal text-[#8A795D]">{personalInfo.title || 'Creative Developer'}</span>
          </h1>

          <p className="text-[#605F5A] text-lg md:text-xl max-w-2xl leading-relaxed font-light">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>

          <div className="flex items-center gap-8 pt-4">
            <a href="#projects" className="group flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-black hover:opacity-70 transition-opacity">
              View selected works
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </section>

        {/* About/Details Section */}
        <section id="about" className="grid md:grid-cols-12 gap-12 items-start scroll-mt-24 border-t border-[#E3DFD5] pt-16">
          <div className="md:col-span-4 flex flex-col gap-4">
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A69B85] font-mono">
              02. profile
            </h2>
            <p className="text-xl font-bold font-serif text-[#121212]">
              {personalInfo.name}
            </p>
            <p className="text-[#605F5A] text-sm font-light">
              {personalInfo.location}
            </p>
            
            <div className="mt-4 flex items-center gap-4 text-[#8C8A82]">
              {personalInfo.github && (
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  <Github size={16} />
                </a>
              )}
              {personalInfo.linkedin && (
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  <Linkedin size={16} />
                </a>
              )}
              {personalInfo.website && (
                <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  <Globe size={16} />
                </a>
              )}
            </div>
          </div>
          
          <div className="md:col-span-8 flex flex-col gap-6 text-[#605F5A] font-light leading-relaxed text-base md:pl-8 border-l border-[#FAF9F5] md:border-[#E3DFD5]">
            <p>{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills Section */}
        {skills.length > 0 && (
          <section id="skills" className="scroll-mt-24 border-t border-[#E3DFD5] pt-16 flex flex-col gap-12">
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A69B85] font-mono">
              03. skillset
            </h2>
            
            <div className="grid md:grid-cols-2 gap-10">
              {skills.map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black font-serif">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-x-8 gap-y-3">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-[#605F5A] font-light text-base border-b border-[#E3DFD5] pb-1 hover:text-black hover:border-black transition-colors">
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
          <section id="experience" className="scroll-mt-24 border-t border-[#E3DFD5] pt-16 flex flex-col gap-12">
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A69B85] font-mono">
              04. timeline
            </h2>
            
            <div className="flex flex-col gap-16">
              {experience.map((job, idx) => (
                <div key={job.id || idx} className="grid md:grid-cols-12 gap-6 border-l border-[#E3DFD5] pl-6 relative">
                  <span className="absolute -left-[4.5px] top-[7px] w-2 h-2 rounded-full bg-black" />
                  
                  <div className="md:col-span-4 text-xs font-semibold text-[#8C8A82] font-mono mt-0.5">
                    {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                  </div>
                  <div className="md:col-span-8 flex flex-col gap-3">
                    <div>
                      <h3 className="text-xl font-bold font-serif text-black">{job.position}</h3>
                      <p className="text-xs uppercase tracking-wider text-[#A69B85] font-bold mt-1">{job.company}</p>
                    </div>
                    <ul className="flex flex-col gap-2 text-[#605F5A] text-sm font-light list-disc pl-4 leading-relaxed">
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
          <section id="projects" className="scroll-mt-24 border-t border-[#E3DFD5] pt-16 flex flex-col gap-12">
            <h2 className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A69B85] font-mono">
              05. creations
            </h2>
            
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
              {projects.map((proj, idx) => (
                <div key={proj.id || idx} className="flex flex-col justify-between border-t border-[#E3DFD5] pt-6 group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold font-serif text-black group-hover:text-[#8A795D] transition-colors">{proj.name}</h3>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-[#8C8A82] hover:text-black transition-colors">
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                    <p className="text-[#605F5A] text-sm font-light mb-6 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {proj.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="text-[10px] uppercase tracking-wider text-[#A69B85] font-bold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Credentials */}
        <div className="grid md:grid-cols-2 gap-16 border-t border-[#E3DFD5] pt-16">
          {education.length > 0 && (
            <section id="education" className="flex flex-col gap-8">
              <h2 className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A69B85] font-mono">
                06. education
              </h2>
              <div className="flex flex-col gap-8">
                {education.map((edu, idx) => (
                  <div key={edu.id || idx} className="flex flex-col gap-1.5">
                    <span className="text-xs font-mono text-[#8C8A82]">{edu.startDate} — {edu.endDate}</span>
                    <h3 className="text-base font-bold font-serif text-black">{edu.degree} in {edu.field}</h3>
                    <p className="text-xs font-light text-[#605F5A]">{edu.institution}</p>
                    {edu.gpa && <p className="text-[10px] text-[#A69B85] font-bold font-mono mt-1">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section id="certifications" className="flex flex-col gap-8">
              <h2 className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A69B85] font-mono">
                07. credentials
              </h2>
              <div className="flex flex-col gap-6">
                {certifications.map((cert, idx) => (
                  <div key={cert.id || idx} className="border-b border-[#E3DFD5] pb-4 flex flex-col gap-1">
                    <h3 className="font-bold text-sm text-black font-serif">{cert.name}</h3>
                    <div className="flex justify-between items-center text-xs font-light text-[#605F5A]">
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
        <section id="contact" className="scroll-mt-24 border-t border-black pt-16 flex flex-col gap-12">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-1 flex flex-col gap-4">
              <h2 className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A69B85] font-mono">
                08. dialogue
              </h2>
              <p className="text-[#605F5A] font-light text-sm leading-relaxed">
                Connect via email or submit the secure form to initiate collaboration.
              </p>
              
              <div className="mt-4 flex flex-col gap-2 text-xs font-bold uppercase tracking-wider text-black">
                {personalInfo.email && <a href={\`mailto:\${personalInfo.email}\`} className="hover:underline">{personalInfo.email}</a>}
                {personalInfo.phone && <span className="text-[#605F5A]">{personalInfo.phone}</span>}
              </div>
            </div>
            
            <div className="md:col-span-2">
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-8">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <input 
                      type="text" 
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                      className="w-full bg-transparent border-b border-[#E3DFD5] focus:border-black outline-none py-2 text-xs uppercase tracking-wider transition-colors placeholder:text-stone-400 font-mono" 
                      placeholder="NAME *"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                      className="w-full bg-transparent border-b border-[#E3DFD5] focus:border-black outline-none py-2 text-xs uppercase tracking-wider transition-colors placeholder:text-stone-400 font-mono" 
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
                    className="w-full bg-transparent border-b border-[#E3DFD5] focus:border-black outline-none py-2 text-xs uppercase tracking-wider transition-colors resize-none placeholder:text-stone-400 font-mono" 
                    placeholder="MESSAGE Payload *"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={formSubmitted}
                  className="self-start uppercase tracking-[0.2em] font-bold text-[10px] border border-black px-6 py-3.5 hover:bg-black hover:text-white transition-all flex items-center gap-2 cursor-pointer bg-transparent"
                >
                  {formSubmitted ? (
                    <>
                      <Check size={12} />
                      TRANSMITTED
                    </>
                  ) : (
                    <>
                      SUBMIT Payload
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E3DFD5] py-16 text-center text-[9px] text-[#8C8A82] uppercase tracking-[0.25em] font-mono">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved.</p>
      </footer>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #FAF9F5;
  }
}

.font-serif {
  font-family: 'Playfair Display', Georgia, serif;
}

body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-minimal-onepage'),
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
    <div className="w-full min-h-screen bg-[#FAF9F5] text-[#121212] font-sans antialiased overflow-y-auto px-4 py-8 relative">
      <div className="max-w-2xl mx-auto flex flex-col gap-12">
        
        {/* Header Mockup */}
        <div className="flex items-center justify-between border-b border-[#E3DFD5] pb-5 relative z-50">
          <div className="text-xs font-bold uppercase tracking-[0.2em] font-serif">
            {personalInfo.name ? personalInfo.name.split(' ')[0] : 'PORTFOLIO'}
          </div>
          {/* Desktop Nav */}
          <div className={`${isMobile ? 'hidden' : 'flex'} items-center gap-6 text-[9px] font-bold text-[#605F5A] uppercase tracking-wider`}>
            <span className="hover:text-black cursor-pointer">About</span>
            {skills.length > 0 && <span className="hover:text-black cursor-pointer">Skills</span>}
            {experience.length > 0 && <span className="hover:text-black cursor-pointer">Experience</span>}
          </div>
          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className={`${isMobile ? 'block' : 'hidden'} text-[9px] font-bold uppercase tracking-wider text-black cursor-pointer`}
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobile && mobileMenuOpen && (
          <div className="bg-[#FAF9F5] border-b border-[#E3DFD5] shadow-md flex flex-col gap-3 p-6 z-40 font-sans text-xs">
            <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-[#8A795D] cursor-pointer">About</span>
            {skills.length > 0 && <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-[#8A795D] cursor-pointer">Skills</span>}
            {experience.length > 0 && <span onClick={() => setMobileMenuOpen(false)} className="font-semibold hover:text-[#8A795D] cursor-pointer">Experience</span>}
          </div>
        )}

        {/* Hero */}
        <section id="about" className="flex flex-col items-start gap-4">
          <span className="text-[9px] uppercase tracking-[0.25em] text-[#A69B85] font-bold font-mono">01. prologue</span>
          <h1 className="text-3xl md:text-5xl font-extralight tracking-tight leading-tight text-[#121212] font-serif">
            Crafting elegant digital <br />
            solutions with a focus on <br />
            <span className="italic font-normal text-[#8A795D]">{personalInfo.title || 'Creative Developer'}</span>
          </h1>
          <p className="text-[#605F5A] text-xs md:text-sm leading-relaxed font-light">
            {personalInfo.summary || 'A passionate software developer creating premium, high-performance web applications.'}
          </p>
        </section>

        {/* Profile Card */}
        <section className="grid gap-6 border-t border-[#E3DFD5] pt-8 grid-cols-1 md:grid-cols-3">
          <div className="col-span-1">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#A69B85] font-mono">
              02. profile
            </h2>
            <p className="mt-2 text-sm font-semibold font-serif">{personalInfo.name}</p>
            <p className="text-xs text-[#605F5A] font-light mt-0.5">{personalInfo.location}</p>
          </div>
          <div className="md:col-span-2 text-xs text-[#605F5A] font-light leading-relaxed">
            <p>{personalInfo.summary}</p>
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section id="skills" className="border-t border-[#E3DFD5] pt-8 flex flex-col gap-6">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#A69B85] font-mono">
              03. skillset
            </h2>
            <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {skills.map((cat, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold uppercase text-black font-serif">{cat.category}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {cat.items.map((skill, sIdx) => (
                      <span key={sIdx} className="text-xs text-[#605F5A] font-light border-b border-[#E3DFD5] pb-0.5">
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
          <section id="experience" className="border-t border-[#E3DFD5] pt-8 flex flex-col gap-6">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#A69B85] font-mono">
              04. timeline
            </h2>
            <div className="flex flex-col gap-6">
              {experience.slice(0, 2).map((job, idx) => (
                <div key={job.id || idx} className="border-l border-[#E3DFD5] pl-4 relative">
                  <span className="absolute -left-[4.5px] top-[7px] w-2 h-2 rounded-full bg-black" />
                  <span className="text-[9px] font-mono text-[#8C8A82]">{job.startDate} — {job.endDate || 'Present'}</span>
                  <h4 className="font-bold text-black font-serif text-sm mt-0.5">{job.position}</h4>
                  <p className="text-[10px] text-[#A69B85] font-bold uppercase tracking-wider">{job.company}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section id="projects" className="border-t border-[#E3DFD5] pt-8 flex flex-col gap-6">
            <h2 className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#A69B85] font-mono">
              05. creations
            </h2>
            <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {projects.slice(0, 4).map((proj, idx) => {
                const CardContent = (
                  <>
                    <div>
                      <h4 className="font-bold text-black font-serif text-xs mb-1.5 group-hover:text-[#8A795D] transition-colors">{proj.name}</h4>
                      <p className="text-[#605F5A] text-[10px] leading-relaxed mb-3 font-light">{proj.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-x-2.5 gap-y-1">
                      {proj.technologies.slice(0, 2).map((tech, tIdx) => (
                        <span key={tIdx} className="text-[9px] uppercase tracking-wider text-[#A69B85] font-bold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </>
                );

                const cardClass = "block border-t border-[#E3DFD5] pt-3 flex flex-col justify-between group cursor-pointer";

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
        <div className="border-t border-[#E3DFD5] pt-6 text-center text-[9px] text-[#8C8A82] uppercase tracking-[0.2em] font-mono">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </div>

      </div>
    </div>
  );
};
