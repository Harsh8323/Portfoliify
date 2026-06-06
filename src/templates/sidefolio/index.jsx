import React, { useState } from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;550;700;800;900&display=swap"
];

// Helper to determine active section styling
const getActiveLinkClass = (isActive) => {
  return isActive 
    ? 'bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-neutral-800 border border-neutral-200/50' 
    : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/30';
};

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  Sparkles, User, Briefcase, Mail, Github, Linkedin, Twitter, 
  Menu, X, ExternalLink, FileText, CheckCircle2, ChevronRight, Globe
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const personalInfo = ${JSON.stringify(personalInfo, null, 2)};
  const experience = ${JSON.stringify(experience, null, 2)};
  const education = ${JSON.stringify(education, null, 2)};
  const skills = ${JSON.stringify(skills, null, 2)};
  const projects = ${JSON.stringify(projects, null, 2)};
  const certifications = ${JSON.stringify(certifications, null, 2)};

  const getInitials = (nameStr) => {
    if (!nameStr) return 'P';
    const parts = nameStr.trim().split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return nameStr.substring(0, 2).toUpperCase();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  const navLinks = [
    { id: 'home', label: 'Home', icon: Sparkles },
    { id: 'about', label: 'About', icon: User },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  // Helper for tech colors
  const getTechColor = (tech) => {
    const t = tech.toLowerCase();
    if (t.includes('react')) return 'text-cyan-600 bg-cyan-50 border-cyan-150';
    if (t.includes('javascript') || t.includes('js')) return 'text-amber-600 bg-amber-50 border-amber-150';
    if (t.includes('node')) return 'text-green-600 bg-green-50 border-green-150';
    if (t.includes('tailwind')) return 'text-sky-600 bg-sky-50 border-sky-150';
    if (t.includes('python')) return 'text-blue-600 bg-blue-50 border-blue-150';
    if (t.includes('typescript') || t.includes('ts')) return 'text-indigo-600 bg-indigo-50 border-indigo-150';
    return 'text-neutral-600 bg-neutral-50 border-neutral-200';
  };

  const renderHome = () => (
    <div className="animate-fade-in space-y-12">
      <div>
        <span className="text-4xl">👋</span>
        <h1 className="font-display font-bold text-3xl md:text-5xl mt-4 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
          Hello there! I'm {personalInfo.name || 'Your Name'}
        </h1>
        <p className="text-neutral-500 text-base md:text-lg mt-5 leading-relaxed max-w-xl">
          Passionate <span className="bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-850 font-medium">{personalInfo.title || 'Developer'}</span> who loves bringing ideas to life through code. I thrive on building cool, user-friendly projects that look great and work even better.
        </p>
      </div>

      {projects && projects.length > 0 && (
        <div className="space-y-6">
          <h2 className="font-display font-semibold text-lg md:text-xl text-neutral-800 border-b border-neutral-100 pb-2">
            Check out my latest work
          </h2>
          <div className="space-y-4">
            {projects.slice(0, 3).map((project, idx) => (
              <a
                href={project.link || '#'}
                target={project.link ? '_blank' : '_self'}
                rel="noopener noreferrer"
                key={idx}
                className="group flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 hover:bg-neutral-50/70 p-4 -mx-4 rounded-2xl transition duration-200 border border-transparent hover:border-neutral-200/50"
              >
                {/* Visual Thumbnail */}
                <div className="w-full md:w-36 h-24 rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 border border-neutral-200 flex-shrink-0 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="text-2xl font-bold font-display text-neutral-400 select-none uppercase tracking-wide">
                    {project.name ? project.name.substring(0, 2) : 'PR'}
                  </span>
                </div>
                {/* Metadata */}
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-display font-semibold text-base text-neutral-800 group-hover:text-emerald-600 transition-colors flex items-center gap-1.5">
                      <span>{project.name}</span>
                      {project.link && <ExternalLink size={12} className="text-neutral-400 group-hover:text-emerald-500" />}
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {project.technologies.slice(0, 4).map((tech, ti) => (
                        <span key={ti} className="text-[10px] px-2 py-0.5 rounded-full border border-neutral-200/70 font-medium bg-neutral-50 text-neutral-600">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
          {projects.length > 3 && (
            <button 
              onClick={() => setActiveSection('projects')}
              className="text-sm font-semibold text-neutral-700 hover:text-emerald-600 transition flex items-center gap-1 cursor-pointer pt-2"
            >
              <span>View all projects</span>
              <ChevronRight size={14} />
            </button>
          )}
        </div>
      )}

      {skills && skills.length > 0 && (
        <div className="space-y-6">
          <h2 className="font-display font-semibold text-lg md:text-xl text-neutral-800 border-b border-neutral-100 pb-2">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {skills.reduce((acc, cat) => acc.concat(cat.items || []), []).map((skill, sIdx) => (
              <span 
                key={sIdx}
                className={'px-3 py-1.5 rounded-xl border text-xs font-semibold uppercase tracking-wider font-mono ' + getTechColor(skill)}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderAbout = () => {
    const galleryImages = [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80"
    ];

    return (
      <div className="animate-fade-in space-y-12">
        <div>
          <span className="text-4xl">💬</span>
          <h1 className="font-display font-bold text-3xl md:text-5xl mt-4 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
            About Me
          </h1>
        </div>

        {/* Rotated Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              className={'transform transition-all duration-300 hover:rotate-0 hover:scale-105 shadow-md hover:shadow-xl rounded-xl overflow-hidden h-36 sm:h-44 md:h-52 border border-neutral-200/50 ' + (
                idx % 2 === 0 ? 'rotate-3 translate-y-1' : '-rotate-3 -translate-y-1'
              )}
            >
              <img
                src={img}
                alt={'Gallery ' + (idx + 1)}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="prose prose-neutral max-w-none text-neutral-500 text-sm md:text-base leading-relaxed space-y-4">
          <p>
            {personalInfo.summary || 'I am a software engineer focused on building clean, modular frontends and robust, secure backends. I enjoy designing elegant solutions, writing tested and maintainable code, and creating pleasant user experiences.'}
          </p>
          <p>
            With professional skills in HTML, CSS, JavaScript, and React, I turn ideas and designs into pixel-perfect interactive web pages. I regularly hone my problem-solving abilities and remain eager to tackle new technical challenges.
          </p>
        </div>

        {experience && experience.length > 0 && (
          <div className="pt-6">
            <h2 className="font-display font-semibold text-lg md:text-xl text-neutral-800 border-b border-neutral-100 pb-2 mb-8">
              Work History
            </h2>
            <div className="relative border-l border-neutral-200 ml-3 pl-6 space-y-10">
              {experience.map((job, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline dot */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-emerald-500 bg-white group-hover:bg-emerald-500 transition-colors" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-neutral-400">
                    <span className="font-medium text-neutral-450">
                      {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                    </span>
                    {job.location && <span>{job.location}</span>}
                  </div>

                  <h3 className="font-display font-semibold text-base text-emerald-600 mt-1">
                    {job.company}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-700">
                    {job.position}
                  </p>

                  <p className="text-xs md:text-sm text-neutral-500 mt-2 leading-relaxed">
                    {Array.isArray(job.description) ? job.description.join(' ') : job.description}
                  </p>

                  {Array.isArray(job.description) && job.description.length > 1 && (
                    <ul className="mt-3 space-y-2 pl-1">
                      {job.description.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex space-x-2 items-start text-xs text-neutral-500 leading-normal">
                          <CheckCircle2 size={12} className="text-neutral-300 mt-0.5 flex-shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {(education && education.length > 0) && (
          <div className="pt-6">
            <h2 className="font-display font-semibold text-lg md:text-xl text-neutral-800 border-b border-neutral-100 pb-2 mb-6">
              Education
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {education.map((edu, idx) => (
                <div key={idx} className="bg-neutral-50/50 p-5 rounded-2xl border border-neutral-200/50 hover:bg-neutral-50 transition">
                  <span className="text-xs text-neutral-400 font-medium">
                    {edu.startDate} — {edu.endDate || 'Ongoing'}
                  </span>
                  <h3 className="font-display font-semibold text-base text-neutral-850 mt-1.5 leading-snug">
                    {edu.degree || 'Degree'}
                  </h3>
                  <p className="text-sm text-neutral-600">{edu.field || 'Field of Study'}</p>
                  <p className="text-xs text-neutral-400 mt-1">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderProjects = () => (
    <div className="animate-fade-in space-y-12">
      <div>
        <span className="text-4xl">⚡</span>
        <h1 className="font-display font-bold text-3xl md:text-5xl mt-4 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
          What I've been working on
        </h1>
        <p className="text-neutral-500 text-sm md:text-base mt-2">
          A collections of tools, applications, and experiments.
        </p>
      </div>

      <div className="space-y-4">
        {projects && projects.map((project, idx) => (
          <a
            href={project.link || '#'}
            target={project.link ? '_blank' : '_self'}
            rel="noopener noreferrer"
            key={idx}
            className="group flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 hover:bg-neutral-50/70 p-4 -mx-4 rounded-2xl transition duration-200 border border-transparent hover:border-neutral-200/50"
          >
            {/* Visual Thumbnail */}
            <div className="w-full md:w-36 h-24 rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 border border-neutral-200 flex-shrink-0 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-neutral-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="text-2xl font-bold font-display text-neutral-400 select-none uppercase tracking-wide">
                {project.name ? project.name.substring(0, 2) : 'PR'}
              </span>
            </div>
            {/* Metadata */}
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-display font-semibold text-base text-neutral-800 group-hover:text-emerald-600 transition-colors flex items-center gap-1.5">
                  <span>{project.name}</span>
                  {project.link && <ExternalLink size={12} className="text-neutral-400 group-hover:text-emerald-500" />}
                </h3>
                <p className="text-xs md:text-sm text-neutral-500 mt-1 leading-relaxed">
                  {project.description}
                </p>
              </div>
              {project.technologies && project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.technologies.map((tech, ti) => (
                    <span key={ti} className="text-[10px] px-2 py-0.5 rounded-full border border-neutral-200/70 font-medium bg-neutral-50 text-neutral-600">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="animate-fade-in space-y-8">
      <div>
        <span className="text-4xl">✉️</span>
        <h1 className="font-display font-bold text-3xl md:text-5xl mt-4 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
          Contact Me
        </h1>
        <p className="text-neutral-500 text-sm md:text-base mt-2">
          Reach out to me over email or fill up this contact form. I will get back to you ASAP - I promise.
        </p>
      </div>

      <div className="max-w-xl">
        {formSubmitted ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm animate-pulse flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>Thank you! Your mock message has been sent successfully.</span>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={handleFormSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="bg-neutral-100/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-200 px-4 py-2.5 rounded-xl text-sm text-neutral-800 w-full transition border border-transparent focus:border-neutral-200"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="bg-neutral-100/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-200 px-4 py-2.5 rounded-xl text-sm text-neutral-800 w-full transition border border-transparent focus:border-neutral-200"
                />
              </div>
            </div>
            <div>
              <textarea
                name="message"
                required
                rows={6}
                placeholder="Your Message"
                value={formData.message}
                onChange={handleInputChange}
                className="bg-neutral-100/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-200 px-4 py-2.5 rounded-xl text-sm text-neutral-800 w-full transition border border-transparent focus:border-neutral-200"
              />
            </div>
            <button
              type="submit"
              className="w-full px-5 py-2.5 rounded-xl font-bold bg-neutral-900 text-white hover:bg-neutral-800 active:scale-[0.98] transition cursor-pointer text-sm shadow"
            >
              Submit Message
            </button>
          </form>
        )}

        {personalInfo.email && (
          <div className="mt-8 pt-8 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-450">
            <span>Direct contact</span>
            <a 
              href={'mailto:' + personalInfo.email} 
              className="hover:underline font-semibold text-neutral-700 hover:text-emerald-600 transition"
            >
              {personalInfo.email}
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex antialiased min-h-screen overflow-x-hidden bg-neutral-100 text-neutral-700">
      
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <nav className={'fixed lg:sticky top-0 left-0 z-40 w-60 h-screen bg-[#f5f5f5] border-r border-neutral-200/80 px-6 py-10 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 shrink-0 ' + (
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex-1 overflow-y-auto pr-1">
          {/* Header (Avatar & Name) */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 border border-neutral-200/80 flex items-center justify-center font-bold text-neutral-700 font-display select-none">
              {getInitials(personalInfo.name)}
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="font-bold text-[14px] text-neutral-800 truncate" title={personalInfo.name || 'Developer'}>
                {personalInfo.name || 'Your Name'}
              </h2>
              <span className="text-[11px] text-neutral-450 truncate" title={personalInfo.title || 'Engineer'}>
                {personalInfo.title || 'Developer'}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-1 my-10">
            {navLinks.map((link) => {
              const LinkIcon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveSection(link.id);
                    setSidebarOpen(false);
                  }}
                  className={'flex items-center space-x-2 py-2 px-3 rounded-xl text-xs font-semibold transition cursor-pointer text-left ' + (
                    isActive 
                      ? 'bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-neutral-800 border border-neutral-250/20' 
                      : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/30'
                  )}
                >
                  <LinkIcon size={14} className={isActive ? 'text-emerald-500' : 'text-neutral-400'} />
                  <span>{link.label}</span>
                </button>
              );
            })}

            {/* Socials Subheading */}
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest pt-8 pb-2 px-3">
              Socials
            </div>

            {/* Social Links */}
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 py-2 px-3 rounded-xl text-xs font-semibold text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/30 transition"
              >
                <Github size={14} className="text-neutral-400" />
                <span>GitHub</span>
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 py-2 px-3 rounded-xl text-xs font-semibold text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/30 transition"
              >
                <Linkedin size={14} className="text-neutral-400" />
                <span>LinkedIn</span>
              </a>
            )}
            {personalInfo.twitter && (
              <a
                href={personalInfo.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 py-2 px-3 rounded-xl text-xs font-semibold text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/30 transition"
              >
                <Twitter size={14} className="text-neutral-400" />
                <span>Twitter / X</span>
              </a>
            )}
          </div>
        </div>

        {/* Read Resume button */}
        <div className="pt-4 border-t border-neutral-200/80">
          <button
            onClick={() => {
              window.open(personalInfo.resumeUrl || ('mailto:' + personalInfo.email), '_blank');
            }}
            className="w-full bg-neutral-900 text-white py-2.5 px-4 rounded-full text-xs font-bold shadow hover:bg-neutral-800 transition active:scale-[0.98] cursor-pointer flex items-center justify-center space-x-1.5"
          >
            <FileText size={13} />
            <span>Read Resume</span>
          </button>
        </div>
      </nav>

      {/* Toggle Sidebar Button for Mobile */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed lg:hidden bottom-4 right-4 z-50 w-11 h-11 bg-neutral-900 text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-neutral-800 active:scale-95 transition"
        title="Menu"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Main Content Area */}
      <div className="flex-1 bg-neutral-100 lg:pl-2 lg:pt-2 h-screen overflow-hidden flex flex-col">
        <div className="flex-1 bg-white lg:rounded-tl-2xl border-l lg:border-t border-neutral-250/20 overflow-y-auto flex flex-col justify-between">
          <main className="max-w-3xl w-full mx-auto py-10 md:py-16 px-6 md:px-12 flex-1">
            {activeSection === 'home' && renderHome()}
            {activeSection === 'about' && renderAbout()}
            {activeSection === 'projects' && renderProjects()}
            {activeSection === 'contact' && renderContact()}
          </main>

          {/* Footer */}
          <footer className="w-full border-t border-neutral-100 py-6 px-6 md:px-12 text-xs text-neutral-400 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-3xl mx-auto">
            <span>
              © {new Date().getFullYear()} {personalInfo.name || 'Developer'}. All rights reserved.
            </span>
            <div className="flex gap-4">
              {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-700 transition">GitHub</a>}
              {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-700 transition">LinkedIn</a>}
              {personalInfo.twitter && <a href={personalInfo.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-700 transition">Twitter</a>}
            </div>
          </footer>
        </div>
      </div>

    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";

@layer base {
  body {
    background-color: #f5f5f5;
    color: #404040;
  }
}

body {
  font-family: 'Inter', sans-serif;
}

.font-display {
  font-family: 'Outfit', sans-serif;
}

/* Page transitions */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Custom Scrollbars */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #e5e5e5;
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background: #d4d4d4;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-sidefolio'),
    'vite.config.js': getViteConfig(),
    'index.html': getIndexHtml(personalInfo.name || 'Your Name', FONTS),
    'src/main.jsx': getMainJsx(),
    'src/index.css': indexCss,
    'src/App.jsx': appJsx,
  };
};

export const LivePreview = ({ data }) => {
  const { personalInfo = {}, experience = [], education = [], skills = [], projects = [] } = data;

  const [activeSection, setActiveSection] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const getInitials = (nameStr) => {
    if (!nameStr) return 'P';
    const parts = nameStr.trim().split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return nameStr.substring(0, 2).toUpperCase();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  // Tech tags style mapper
  const getTechColor = (tech) => {
    const t = tech.toLowerCase();
    if (t.includes('react')) return 'text-cyan-600 bg-cyan-50 border-cyan-150';
    if (t.includes('javascript') || t.includes('js')) return 'text-amber-600 bg-amber-50 border-amber-150';
    if (t.includes('node')) return 'text-green-600 bg-green-50 border-green-150';
    if (t.includes('tailwind')) return 'text-sky-600 bg-sky-50 border-sky-150';
    if (t.includes('python')) return 'text-blue-600 bg-blue-50 border-blue-150';
    if (t.includes('typescript') || t.includes('ts')) return 'text-indigo-600 bg-indigo-50 border-indigo-150';
    return 'text-neutral-600 bg-neutral-50 border-neutral-200';
  };

  const mockImages = [
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80"
  ];

  return (
    <div className="flex antialiased h-full w-full bg-neutral-100 text-neutral-600 font-sans relative">
      
      {/* Sidebar Drawer Backdrop */}
      {sidebarOpen && (
        <div 
          className="absolute inset-0 z-30 bg-black/20 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <nav className={`absolute lg:sticky top-0 left-0 z-40 w-48 h-full bg-[#f5f5f5] border-r border-neutral-200/80 px-4 py-8 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 shrink-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex-1 overflow-y-auto pr-1">
          
          {/* Header */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 border border-neutral-200/80 flex items-center justify-center font-bold text-neutral-700 font-display select-none text-xs">
              {getInitials(personalInfo.name)}
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="font-bold text-[12px] text-neutral-850 truncate leading-tight">
                {personalInfo.name || 'Your Name'}
              </h2>
              <span className="text-[9px] text-neutral-450 truncate">
                {personalInfo.title || 'Developer'}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-0.5 my-8">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Projects' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveSection(link.id);
                    setSidebarOpen(false);
                  }}
                  className={`flex items-center py-1.5 px-2.5 rounded-lg text-[11px] font-semibold transition cursor-pointer text-left ${
                    isActive 
                      ? 'bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-neutral-850 border border-neutral-200/50' 
                      : 'text-neutral-500 hover:text-neutral-850 hover:bg-neutral-200/20'
                  }`}
                >
                  <span>{link.label}</span>
                </button>
              );
            })}

            <div className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest pt-6 pb-1.5 px-2.5">
              Socials
            </div>

            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center py-1.5 px-2.5 rounded-lg text-[11px] font-semibold text-neutral-500 hover:text-neutral-850 hover:bg-neutral-200/20 transition"
              >
                <span>GitHub</span>
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center py-1.5 px-2.5 rounded-lg text-[11px] font-semibold text-neutral-500 hover:text-neutral-850 hover:bg-neutral-200/20 transition"
              >
                <span>LinkedIn</span>
              </a>
            )}
            {personalInfo.twitter && (
              <a
                href={personalInfo.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center py-1.5 px-2.5 rounded-lg text-[11px] font-semibold text-neutral-500 hover:text-neutral-850 hover:bg-neutral-200/20 transition"
              >
                <span>Twitter / X</span>
              </a>
            )}
          </div>
        </div>

        {/* Read Resume button */}
        <div className="pt-3 border-t border-neutral-200/80">
          <button
            onClick={() => {
              window.open(personalInfo.resumeUrl || ('mailto:' + personalInfo.email), '_blank');
            }}
            className="w-full bg-neutral-900 text-white py-1.5 px-3 rounded-full text-[10px] font-bold shadow hover:bg-neutral-800 transition active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1"
          >
            <span>Read Resume</span>
          </button>
        </div>
      </nav>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute lg:hidden bottom-3 right-3 z-50 w-9 h-9 bg-neutral-900 text-white rounded-full flex items-center justify-center shadow-md cursor-pointer hover:bg-neutral-800 transition text-xs font-semibold"
      >
        {sidebarOpen ? 'X' : 'Menu'}
      </button>

      {/* Right Content Shell */}
      <div className="flex-1 bg-neutral-100 lg:pl-1.5 lg:pt-1.5 h-full overflow-hidden flex flex-col">
        <div className="flex-1 bg-white lg:rounded-tl-xl border-l lg:border-t border-neutral-200/80 overflow-y-auto flex flex-col justify-between relative scrollbar-none">
          <main className="max-w-xl w-full mx-auto py-8 px-4 sm:px-8 flex-1">
            
            {/* View renders */}
            {activeSection === 'home' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <span className="text-2xl">👋</span>
                  <h1 className="font-display font-bold text-2xl md:text-3xl mt-2 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
                    Hello there! I'm {personalInfo.name || 'Your Name'}
                  </h1>
                  <p className="text-neutral-500 text-xs md:text-sm mt-3 leading-relaxed">
                    Passionate <span className="bg-neutral-100 px-1 py-0.5 rounded text-neutral-800 font-medium">{personalInfo.title || 'Developer'}</span> who loves bringing ideas to life through code.
                  </p>
                </div>

                {projects && projects.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-display font-semibold text-sm md:text-base text-neutral-800 border-b border-neutral-100 pb-1.5">
                      Check out my latest work
                    </h2>
                    <div className="space-y-3">
                      {projects.slice(0, 2).map((project, idx) => (
                        <a
                          key={idx}
                          href={project.link || '#'}
                          target={project.link ? '_blank' : '_self'}
                          rel="noopener noreferrer"
                          className="group flex gap-4 hover:bg-neutral-50/50 p-2 -mx-2 rounded-xl transition duration-250 border border-transparent hover:border-neutral-200/30 cursor-pointer"
                        >
                          <div className="w-20 h-14 rounded-lg bg-gradient-to-br from-neutral-50 to-neutral-100 border border-neutral-200 flex-shrink-0 flex items-center justify-center text-xs font-bold font-display text-neutral-400 select-none uppercase tracking-wide">
                            {project.name ? project.name.substring(0, 2) : 'PR'}
                          </div>
                          <div className="flex flex-col justify-between flex-1 min-w-0">
                            <div>
                              <h3 className="font-display font-semibold text-xs text-neutral-850 group-hover:text-emerald-600 transition-colors truncate flex items-center gap-1.5">
                                <span>{project.name}</span>
                              </h3>
                              <p className="text-[10px] text-neutral-450 line-clamp-2 leading-relaxed mt-0.5">
                                {project.description}
                              </p>
                            </div>
                            {project.technologies && project.technologies.length > 0 && (
                              <div className="flex gap-1 flex-wrap mt-1">
                                {project.technologies.slice(0, 3).map((tech, ti) => (
                                  <span key={ti} className="text-[8px] px-1.5 py-0.2 rounded-full border border-neutral-200/60 bg-neutral-50 text-neutral-500 font-medium">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {skills && skills.length > 0 && (
                  <div className="space-y-4">
                    <h2 className="font-display font-semibold text-sm md:text-base text-neutral-800 border-b border-neutral-100 pb-1.5">
                      Tech Stack
                    </h2>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.reduce((acc, cat) => acc.concat(cat.items || []), []).map((skill, sIdx) => (
                        <span 
                          key={sIdx}
                          className={`px-2 py-0.5 rounded-lg border text-[9px] font-semibold uppercase tracking-wider font-mono ${getTechColor(skill)}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSection === 'about' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <span className="text-2xl">💬</span>
                  <h1 className="font-display font-bold text-2xl md:text-3xl mt-2 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
                    About Me
                  </h1>
                </div>

                {/* Rotated Gallery */}
                <div className="grid grid-cols-4 gap-2 my-4">
                  {mockImages.map((img, idx) => (
                    <div
                      key={idx}
                      className={`transform transition-all duration-300 hover:rotate-0 hover:scale-105 shadow-sm rounded-lg overflow-hidden h-20 border border-neutral-250/20 ${
                        idx % 2 === 0 ? 'rotate-2 translate-y-0.5' : '-rotate-2 -translate-y-0.5'
                      }`}
                    >
                      <img
                        src={img}
                        alt="gallery"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                <div className="prose text-neutral-500 text-xs md:text-sm leading-relaxed space-y-3">
                  <p>
                    {personalInfo.summary || 'I am a software engineer focused on building clean, modular frontends and robust, secure backends. I enjoy designing elegant solutions, writing tested and maintainable code, and creating pleasant user experiences.'}
                  </p>
                </div>

                {experience && experience.length > 0 && (
                  <div className="pt-4">
                    <h2 className="font-display font-semibold text-sm md:text-base text-neutral-800 border-b border-neutral-100 pb-1.5 mb-6">
                      Work History
                    </h2>
                    <div className="relative border-l border-neutral-200 ml-1.5 pl-4 space-y-6">
                      {experience.map((job, idx) => (
                        <div key={idx} className="relative group text-[11px]">
                          <span className="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full border-2 border-emerald-500 bg-white" />
                          <div className="flex items-center justify-between text-[10px] text-neutral-450">
                            <span>{job.startDate} — {job.endDate || (job.current ? 'Present' : '')}</span>
                            {job.location && <span>{job.location}</span>}
                          </div>
                          <h3 className="font-display font-semibold text-[13px] text-emerald-600 mt-0.5 leading-tight">
                            {job.company}
                          </h3>
                          <span className="text-neutral-700 font-semibold">{job.position}</span>
                          <p className="text-[11px] text-neutral-500 mt-1 leading-relaxed line-clamp-3">
                            {Array.isArray(job.description) ? job.description.join(' ') : job.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeSection === 'projects' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <span className="text-2xl">⚡</span>
                  <h1 className="font-display font-bold text-2xl md:text-3xl mt-2 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
                    Projects
                  </h1>
                </div>

                <div className="space-y-3">
                  {projects && projects.map((project, idx) => (
                    <a
                      key={idx}
                      href={project.link || '#'}
                      target={project.link ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="group flex gap-4 hover:bg-neutral-50/50 p-2 -mx-2 rounded-xl transition duration-250 border border-transparent hover:border-neutral-200/30 cursor-pointer"
                    >
                      <div className="w-20 h-14 rounded-lg bg-gradient-to-br from-neutral-50 to-neutral-100 border border-neutral-200 flex-shrink-0 flex items-center justify-center text-xs font-bold font-display text-neutral-400 select-none uppercase tracking-wide">
                        {project.name ? project.name.substring(0, 2) : 'PR'}
                      </div>
                      <div className="flex flex-col justify-between flex-1 min-w-0">
                        <div>
                          <h3 className="font-display font-semibold text-xs text-neutral-850 group-hover:text-emerald-600 transition-colors truncate flex items-center gap-1.5">
                            <span>{project.name}</span>
                          </h3>
                          <p className="text-[10px] text-neutral-450 leading-relaxed mt-0.5 line-clamp-2">
                            {project.description}
                          </p>
                        </div>
                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex gap-1 flex-wrap mt-1">
                            {project.technologies.map((tech, ti) => (
                              <span key={ti} className="text-[8px] px-1.5 py-0.2 rounded-full border border-neutral-200/60 bg-neutral-50 text-neutral-500 font-medium">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'contact' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <span className="text-2xl">✉️</span>
                  <h1 className="font-display font-bold text-2xl md:text-3xl mt-2 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-800 to-neutral-500">
                    Contact
                  </h1>
                </div>

                <div className="max-w-sm">
                  {formSubmitted ? (
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-250 text-emerald-800 text-[11px]">
                      Message sent successfully!
                    </div>
                  ) : (
                    <form className="space-y-3" onSubmit={handleFormSubmit}>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-neutral-100/80 focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-250 px-3 py-2 rounded-lg text-xs text-neutral-800 w-full border border-transparent transition"
                      />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-neutral-100/80 focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-250 px-3 py-2 rounded-lg text-xs text-neutral-800 w-full border border-transparent transition"
                      />
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="bg-neutral-100/80 focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-250 px-3 py-2 rounded-lg text-xs text-neutral-800 w-full border border-transparent transition"
                      />
                      <button
                        type="submit"
                        className="w-full py-2 rounded-lg font-bold bg-neutral-900 text-white hover:bg-neutral-800 text-[11px] shadow transition cursor-pointer"
                      >
                        Send
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

          </main>

          {/* Footer */}
          <footer className="w-full border-t border-neutral-100 py-4 px-4 sm:px-8 text-[10px] text-neutral-400 flex items-center justify-between">
            <span>© {new Date().getFullYear()} {personalInfo.name || 'Developer'}</span>
            <div className="flex gap-3">
              {personalInfo.github && <span className="hover:underline">GitHub</span>}
              {personalInfo.linkedin && <span className="hover:underline">LinkedIn</span>}
            </div>
          </footer>

        </div>
      </div>
      
    </div>
  );
};
