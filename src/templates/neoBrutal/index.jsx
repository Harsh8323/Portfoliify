import React, { useState } from 'react';
import { getPackageJson, getViteConfig, getIndexHtml, getMainJsx } from '../shared';

const FONTS = [
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700;800&display=swap"
];

export const generateFiles = (resume) => {
  const { personalInfo, experience, education, skills, projects, certifications } = resume;

  const appJsx = `import React, { useState } from 'react';
import { 
  Sparkles, User, Briefcase, Mail, Github, Linkedin, Twitter, 
  ExternalLink, FileText, ChevronRight, Check, Sun, Moon, GraduationCap
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const personalInfo = ${JSON.stringify(personalInfo, null, 2)};
  const experience = ${JSON.stringify(experience, null, 2)};
  const education = ${JSON.stringify(education, null, 2)};
  const skills = ${JSON.stringify(skills, null, 2)};
  const projects = ${JSON.stringify(projects, null, 2)};
  const certifications = ${JSON.stringify(certifications, null, 2)};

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

  // Helper for color categories in neo-brutalist styling
  const getColorCategory = (idx) => {
    const colors = [
      'bg-[#FFDE4D] text-black', // Cyber Yellow
      'bg-[#4DF0FF] text-black', // Electric Cyan
      'bg-[#FF4D8A] text-white dark:text-black', // Hot Pink
      'bg-[#4DFF8A] text-black', // Neon Green
      'bg-[#BD93F9] text-black', // Pastel Purple
    ];
    return colors[idx % colors.length];
  };

  const getBadgeBorder = (idx) => {
    return 'border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff]';
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#FAF9F5] text-black dark:bg-[#121214] dark:text-neutral-100 font-sans transition-colors duration-250 pb-20">
        
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 bg-white dark:bg-[#1C1C1E] border-b-3 border-black dark:border-white px-6 py-4 flex items-center justify-between select-none">
          <div className="flex items-center gap-3">
            <span className="font-display font-extrabold text-xl tracking-tight uppercase bg-[#FFDE4D] text-black border-2 border-black px-2.5 py-1 shadow-[3px_3px_0px_#000]">
              {personalInfo.name ? personalInfo.name.split(' ').map(n => n[0]).join('') : 'ME'}
            </span>
            <span className="font-display font-bold text-sm tracking-wide hidden sm:inline text-black dark:text-white">
              {personalInfo.name || 'Your Name'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 border-2 border-black dark:border-white bg-[#4DF0FF] dark:bg-[#BD93F9] text-black shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000] active:translate-y-0 cursor-pointer transition-all rounded-none"
              title="Toggle Theme"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            
            {personalInfo.email && (
              <a
                href={'mailto:' + personalInfo.email}
                className="hidden sm:inline-block font-display font-bold text-xs uppercase px-4 py-2 border-2 border-black dark:border-white bg-[#FF4D8A] text-white dark:text-black shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#fff] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000] dark:hover:shadow-[5px_5px_0px_#fff] active:translate-x-0 transition-all"
              >
                Hire Me
              </a>
            )}
          </div>
        </header>

        {/* Main Grid Wrapper */}
        <main className="max-w-5xl mx-auto px-6 pt-12 space-y-12">
          
          {/* Hero Section */}
          <section className="border-3 border-black dark:border-white bg-white dark:bg-[#1C1C1E] shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#fff] overflow-hidden">
            {/* Folder Header */}
            <div className="bg-[#4DF0FF] dark:bg-[#BD93F9] border-b-3 border-black dark:border-white px-4 py-2 flex items-center justify-between font-mono font-bold text-xs text-black uppercase">
              <span>welcome_intro.exe</span>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-black bg-black" />
                <span className="w-2.5 h-2.5 rounded-full border border-black bg-black" />
                <span className="w-2.5 h-2.5 rounded-full border border-black bg-black" />
              </div>
            </div>
            
            <div className="p-6 md:p-10 space-y-6">
              <span className="inline-block text-4xl animate-bounce">👋</span>
              <h1 className="font-display font-black uppercase text-3xl md:text-6xl tracking-tight leading-none text-black dark:text-white">
                HELLO, I'M <span className="bg-[#FFDE4D] text-black px-3 py-1 border-2 border-black shadow-[4px_4px_0px_#000] inline-block mt-2">{personalInfo.name || 'Your Name'}</span>
              </h1>
              
              <h2 className="font-display font-bold text-lg md:text-2xl text-neutral-600 dark:text-neutral-350">
                {personalInfo.title || 'Developer'}
              </h2>

              <p className="text-sm md:text-base leading-relaxed max-w-2xl text-neutral-800 dark:text-neutral-200">
                {personalInfo.summary || 'A software developer specializing in modern frontend tools and secure, performant backend logic. Designing high-contrast layouts and writing highly clean, functional code.'}
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                {personalInfo.resumeUrl && (
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-bold text-sm uppercase px-5 py-3 border-3 border-black dark:border-white bg-[#4DFF8A] text-black shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-0 transition-all flex items-center gap-2"
                  >
                    <FileText size={16} />
                    <span>Download CV</span>
                  </a>
                )}
                {personalInfo.github && (
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-bold text-sm uppercase px-5 py-3 border-3 border-black dark:border-white bg-white dark:bg-zinc-800 text-black dark:text-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-0 transition-all"
                  >
                    GitHub
                  </a>
                )}
                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-bold text-sm uppercase px-5 py-3 border-3 border-black dark:border-white bg-white dark:bg-zinc-800 text-black dark:text-white shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-0 transition-all"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* Core Skills Section */}
          {skills && skills.length > 0 && (
            <section className="space-y-6">
              <h2 className="font-display font-black uppercase text-2xl tracking-wide border-b-4 border-black dark:border-white pb-2 text-black dark:text-white inline-block">
                Technologies
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {skills.map((category, idx) => (
                  <div key={idx} className="border-3 border-black dark:border-white bg-white dark:bg-[#1C1C1E] shadow-[5px_5px_0px_#000] dark:shadow-[5px_5px_0px_#fff] p-6">
                    <h3 className="font-display font-bold text-base uppercase text-black dark:text-white mb-4 flex items-center gap-2">
                      <span className="w-3 h-3 bg-[#FF4D8A] border-2 border-black inline-block" />
                      <span>{category.category}</span>
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {category.items.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className={'px-3 py-1.5 text-xs font-semibold uppercase tracking-wider font-mono border-2 border-black dark:border-white shadow-[2px_2px_0px_#000] dark:shadow-[2px_2px_0px_#fff] ' + getColorCategory(sIdx)}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects Masonry Showcase */}
          {projects && projects.length > 0 && (
            <section className="space-y-6">
              <h2 className="font-display font-black uppercase text-2xl tracking-wide border-b-4 border-black dark:border-white pb-2 text-black dark:text-white inline-block">
                Projects
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, idx) => (
                  <div 
                    key={idx} 
                    className="border-3 border-black dark:border-white bg-white dark:bg-[#1C1C1E] shadow-[6px_6px_0px_#000] dark:shadow-[6px_6px_0px_#fff] overflow-hidden flex flex-col justify-between h-full hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000] dark:hover:shadow-[10px_10px_0px_#fff] transition-all"
                  >
                    {/* Window header */}
                    <div className="bg-[#FAF9F5] dark:bg-[#252528] border-b-3 border-black dark:border-white px-4 py-2 flex items-center justify-between font-mono font-bold text-[10px] text-neutral-600 dark:text-neutral-350 uppercase">
                      <span>project_showcase_{idx+1}.md</span>
                      <div className="w-2.5 h-2.5 border-2 border-black dark:border-white bg-[#FF4D8A] shrink-0" />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h3 className="font-display font-bold text-lg uppercase text-black dark:text-white hover:text-[#FF4D8A] transition flex items-center gap-1.5">
                          <span>{project.name}</span>
                        </h3>
                        <p className="text-xs md:text-sm text-neutral-650 dark:text-neutral-300 mt-2 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="space-y-4 pt-2">
                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {project.technologies.map((tech, ti) => (
                              <span key={ti} className="text-[9px] px-2 py-0.5 border border-black dark:border-white bg-neutral-50 dark:bg-neutral-850 font-bold uppercase text-neutral-650 dark:text-neutral-300">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-display font-bold text-xs uppercase px-4 py-2 border-2 border-black dark:border-white bg-[#FFDE4D] text-black shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000] active:translate-x-0 transition-all w-fit"
                          >
                            <span>Live Preview</span>
                            <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Two-Column About: Experience vs Education */}
          <div className="grid md:grid-cols-2 gap-12 pt-6">
            
            {/* Experience Block */}
            {experience && experience.length > 0 && (
              <section className="space-y-6">
                <h2 className="font-display font-black uppercase text-2xl tracking-wide border-b-4 border-black dark:border-white pb-2 text-black dark:text-white inline-block">
                  Experience
                </h2>
                <div className="relative border-l-3 border-black dark:border-white ml-2 pl-6 space-y-8">
                  {experience.map((job, idx) => (
                    <div key={idx} className="relative group">
                      {/* Flag box */}
                      <span className="absolute -left-[32px] top-1.5 w-3 h-3 bg-[#4DFF8A] border-2 border-black dark:border-white group-hover:bg-[#FF4D8A] transition-colors" />
                      
                      <div className="bg-white dark:bg-[#1C1C1E] border-2 border-black dark:border-white p-4 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff]">
                        <div className="text-[10px] font-mono text-neutral-450 dark:text-neutral-500 font-bold">
                          {job.startDate} — {job.endDate || (job.current ? 'Present' : '')}
                        </div>
                        <h3 className="font-display font-bold text-base uppercase text-emerald-600 dark:text-emerald-400 mt-1">
                          {job.company}
                        </h3>
                        <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 mt-0.5">
                          {job.position}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
                          {Array.isArray(job.description) ? job.description.join(' ') : job.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education Block */}
            {education && education.length > 0 && (
              <section className="space-y-6">
                <h2 className="font-display font-black uppercase text-2xl tracking-wide border-b-4 border-black dark:border-white pb-2 text-black dark:text-white inline-block">
                  Education
                </h2>
                <div className="relative border-l-3 border-black dark:border-white ml-2 pl-6 space-y-8">
                  {education.map((edu, idx) => (
                    <div key={idx} className="relative group">
                      <span className="absolute -left-[32px] top-1.5 w-3 h-3 bg-[#4DF0FF] border-2 border-black dark:border-white group-hover:bg-[#FFDE4D] transition-colors" />
                      
                      <div className="bg-white dark:bg-[#1C1C1E] border-2 border-black dark:border-white p-4 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#fff] space-y-2">
                        <div className="text-[10px] font-mono text-neutral-450 dark:text-neutral-500 font-bold">
                          {edu.startDate} — {edu.endDate || 'Ongoing'}
                        </div>
                        <h3 className="font-display font-bold text-base uppercase text-neutral-850 dark:text-white">
                          {edu.degree || 'Degree'}
                        </h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-350 font-semibold">{edu.field || 'Field'}</p>
                        <p className="text-[11px] text-neutral-500">{edu.institution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Interactive Get in Touch Terminal */}
          <section className="border-3 border-black dark:border-white bg-white dark:bg-[#1C1C1E] shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#fff] overflow-hidden max-w-xl mx-auto">
            {/* Terminal Header */}
            <div className="bg-neutral-900 border-b-3 border-black dark:border-white px-4 py-2.5 flex items-center justify-between font-mono font-bold text-xs text-[#4DFF8A] uppercase select-none">
              <span>contact_terminal.sh</span>
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D8A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFDE4D]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#4DFF8A]" />
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs font-mono text-neutral-450 dark:text-neutral-400">
                $ contact --message "Send me a note and I'll respond ASAP."
              </p>

              {formSubmitted ? (
                <div className="p-4 bg-[#4DFF8A]/10 border-2 border-black text-[#4DFF8A] dark:text-green-400 font-mono text-xs shadow-[3px_3px_0px_#000] flex items-center gap-2">
                  <Check size={14} />
                  <span>[SUCCESS] Message successfully queued for dispatch.</span>
                </div>
              ) : (
                <form className="space-y-4 font-mono text-xs" onSubmit={handleFormSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="NAME: user_real"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="bg-neutral-50 dark:bg-[#121214] border-2 border-black dark:border-white px-3 py-2 text-neutral-800 dark:text-white focus:outline-none focus:bg-[#FAF9F5] transition"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="EMAIL: user@internet.org"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-neutral-50 dark:bg-[#121214] border-2 border-black dark:border-white px-3 py-2 text-neutral-800 dark:text-white focus:outline-none focus:bg-[#FAF9F5] transition"
                    />
                  </div>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="MESSAGE: write_your_note_here"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="bg-neutral-50 dark:bg-[#121214] border-2 border-black dark:border-white px-3 py-2 text-neutral-800 dark:text-white focus:outline-none w-full focus:bg-[#FAF9F5] transition"
                  />
                  
                  <button
                    type="submit"
                    className="w-full py-2.5 border-3 border-black dark:border-white bg-[#4DFF8A] text-black font-bold uppercase hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000] active:translate-y-0 active:shadow-[1px_1px_0px_#000] cursor-pointer transition-all"
                  >
                    $ run mail_send
                  </button>
                </form>
              )}
            </div>
          </section>

        </main>

        {/* Thick footer bar */}
        <footer className="w-full border-t-3 border-black dark:border-white bg-white dark:bg-[#1C1C1E] mt-24 py-6 px-6 text-xs font-mono font-bold text-center select-none">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>
              © {new Date().getFullYear()} {personalInfo.name || 'Developer'}. ALL RIGHTS RESERVED.
            </span>
            <div className="flex gap-4">
              {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GITHUB</a>}
              {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LINKEDIN</a>}
              {personalInfo.twitter && <a href={personalInfo.twitter} target="_blank" rel="noopener noreferrer" className="hover:underline">TWITTER</a>}
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}`;

  const indexCss = `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@layer base {
  body {
    background-color: #FAF9F5;
    color: #000000;
  }
}

body {
  font-family: 'Inter', sans-serif;
}

.font-display {
  font-family: 'Space Grotesk', sans-serif;
}

/* Page transitions */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.3s cubic-bezier(0.19, 1, 0.22, 1) forwards;
}

/* Custom Scrollbars */
::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #000000;
  border: 2px solid #FAF9F5;
}
.dark ::-webkit-scrollbar-thumb {
  background: #ffffff;
  border: 2px solid #121214;
}
`;

  return {
    'package.json': getPackageJson(personalInfo.name || 'portfolio-neobrutal'),
    'vite.config.js': getViteConfig(),
    'index.html': getIndexHtml(personalInfo.name || 'Your Name', FONTS),
    'src/main.jsx': getMainJsx(),
    'src/index.css': indexCss,
    'src/App.jsx': appJsx,
  };
};

export const LivePreview = ({ data }) => {
  const { personalInfo = {}, experience = [], education = [], skills = [], projects = [] } = data;

  const [darkMode, setDarkMode] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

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
    }, 4500);
  };

  // Helper for color categories in neo-brutalist styling
  const getColorCategory = (idx) => {
    const colors = [
      'bg-[#FFDE4D] text-black', 
      'bg-[#4DF0FF] text-black', 
      'bg-[#FF4D8A] text-white dark:text-black', 
      'bg-[#4DFF8A] text-black', 
      'bg-[#BD93F9] text-black', 
    ];
    return colors[idx % colors.length];
  };

  return (
    <div className={darkMode ? 'dark text-[#f5f5f5] bg-[#121214] h-full transition-colors duration-250' : 'text-black bg-[#FAF9F5] h-full transition-colors duration-250'}>
      <div className="w-full h-full font-sans overflow-y-auto relative scrollbar-none pb-12">
        
        {/* Navigation Bar */}
        <header className={`sticky top-0 z-30 border-b-2 px-4 py-2.5 flex items-center justify-between select-none transition-colors ${darkMode ? 'bg-[#1C1C1E] border-white' : 'bg-white border-black'}`}>
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-sm uppercase bg-[#FFDE4D] text-black border-2 border-black px-1.5 py-0.5 shadow-[2px_2px_0px_#000]">
              {personalInfo.name ? personalInfo.name.split(' ').map(n => n[0]).join('') : 'ME'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-1.5 border-2 text-black cursor-pointer text-[10px] font-bold transition-all ${darkMode ? 'border-white bg-[#BD93F9] shadow-[2px_2px_0px_#fff]' : 'border-black bg-[#4DF0FF] shadow-[2px_2px_0px_#000]'}`}
            >
              {darkMode ? 'SUN' : 'DARK'}
            </button>
          </div>
        </header>

        {/* Container */}
        <main className="max-w-xl mx-auto px-4 py-6 space-y-8 text-left">
          
          {/* Hero Section */}
          <div className={`border-2 overflow-hidden transition-all ${darkMode ? 'border-white bg-[#1C1C1E] shadow-[5px_5px_0px_#fff]' : 'border-black bg-white shadow-[5px_5px_0px_#000]'}`}>
            <div className={`border-b-2 px-3 py-1 flex items-center justify-between font-mono font-bold text-[9px] text-black uppercase transition-all ${darkMode ? 'bg-[#BD93F9] border-white' : 'bg-[#4DF0FF] border-black'}`}>
              <span>intro_sys.exe</span>
              <div className="w-2 h-2 border border-black bg-black rounded-full" />
            </div>
            
            <div className="p-4 space-y-3">
              <span className="inline-block text-2xl">👋</span>
              <h1 className={`font-display font-black uppercase text-xl md:text-3xl tracking-tight leading-none ${darkMode ? 'text-white' : 'text-black'}`}>
                HI, I'M <span className="bg-[#FFDE4D] text-black px-2 py-0.5 border border-black shadow-[2.5px_2.5px_0px_#000] inline-block">{personalInfo.name || 'Your Name'}</span>
              </h1>
              <h2 className={`font-display font-bold text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
                {personalInfo.title || 'Developer'}
              </h2>
              <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-neutral-200' : 'text-neutral-800'}`}>
                {personalInfo.summary || 'A software developer specializing in modern frontend tools and secure, performant backend logic.'}
              </p>
            </div>
          </div>

          {/* Skills */}
          {skills && skills.length > 0 && (
            <div className="space-y-4">
              <h2 className={`font-display font-black uppercase text-sm border-b-2 pb-1 inline-block ${darkMode ? 'border-white text-white' : 'border-black text-black'}`}>
                Technologies
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((category, idx) => (
                  <div key={idx} className={`border-2 p-3 text-[10px] transition-all ${darkMode ? 'border-white bg-[#1C1C1E] shadow-[3px_3px_0px_#fff]' : 'border-black bg-white shadow-[3px_3px_0px_#000]'}`}>
                    <h3 className="font-display font-bold uppercase mb-2 flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-[#FF4D8A] border border-black inline-block" />
                      <span>{category.category}</span>
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {category.items.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className={`px-1.5 py-0.5 text-[9px] font-bold border shadow-[1px_1px_0px_#000] ${darkMode ? 'border-white shadow-[1px_1px_0px_#fff]' : 'border-black shadow-[1px_1px_0px_#000]'} ` + getColorCategory(sIdx)}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div className="space-y-4">
              <h2 className={`font-display font-black uppercase text-sm border-b-2 pb-1 inline-block ${darkMode ? 'border-white text-white' : 'border-black text-black'}`}>
                Projects
              </h2>
              <div className="grid gap-4">
                {projects.map((project, idx) => {
                  const CardContent = (
                    <>
                      <div className={`border-b-2 px-3 py-1 flex items-center justify-between font-mono font-bold text-[8px] text-neutral-500 uppercase transition-all ${darkMode ? 'bg-[#252528] border-white' : 'bg-[#FAF9F5] border-black'}`}>
                        <span>project_{idx+1}.md</span>
                      </div>

                      <div className="p-4 space-y-3">
                        <div>
                          <h3 className="font-display font-bold text-xs uppercase">
                            {project.name}
                          </h3>
                          <p className={`text-[10px] leading-relaxed mt-1 ${darkMode ? 'text-neutral-350' : 'text-neutral-650'}`}>
                            {project.description}
                          </p>
                        </div>

                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.slice(0, 3).map((tech, ti) => (
                              <span key={ti} className={`text-[8px] px-1 border font-bold uppercase text-neutral-500 ${darkMode ? 'border-white bg-neutral-850' : 'border-black bg-neutral-50'}`}>
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  );

                  const cardClass = `block border-2 overflow-hidden flex flex-col justify-between transition-all ${darkMode ? 'border-white bg-[#1C1C1E] shadow-[4px_4px_0px_#fff] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#fff]' : 'border-black bg-white shadow-[4px_4px_0px_#000] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000]'}`;

                  return project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" key={idx} className={cardClass}>
                      {CardContent}
                    </a>
                  ) : (
                    <div key={idx} className={cardClass}>
                      {CardContent}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Experience */}
          {experience && experience.length > 0 && (
            <div className="space-y-4">
              <h2 className={`font-display font-black uppercase text-sm border-b-2 pb-1 inline-block ${darkMode ? 'border-white text-white' : 'border-black text-black'}`}>
                Experience
              </h2>
              <div className={`relative border-l-2 ml-1.5 pl-4 space-y-4 ${darkMode ? 'border-white' : 'border-black'}`}>
                {experience.map((job, idx) => (
                  <div key={idx} className="relative group text-[10px]">
                    <span className={`absolute -left-[22px] top-1 w-2.5 h-2.5 bg-[#4DFF8A] border ${darkMode ? 'border-white' : 'border-black'}`} />
                    <div className={`p-3 border transition-all ${darkMode ? 'bg-[#1C1C1E] border-white shadow-[2.5px_2.5px_0px_#fff]' : 'bg-white border-black shadow-[2.5px_2.5px_0px_#000]'}`}>
                      <div className="text-[8px] font-mono text-neutral-450 font-bold">{job.startDate} — {job.endDate || 'Present'}</div>
                      <h3 className={`font-display font-bold text-xs uppercase mt-0.5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>{job.company}</h3>
                      <p className={`font-semibold ${darkMode ? 'text-neutral-250' : 'text-neutral-750'}`}>{job.position}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact Terminal */}
          <div className={`border-2 overflow-hidden max-w-sm mx-auto transition-all ${darkMode ? 'border-white bg-[#1C1C1E] shadow-[5px_5px_0px_#fff]' : 'border-black bg-white shadow-[5px_5px_0px_#000]'}`}>
            <div className={`bg-neutral-900 border-b-2 px-3 py-1.5 flex items-center justify-between font-mono font-bold text-[9px] text-[#4DFF8A] uppercase ${darkMode ? 'border-white' : 'border-black'}`}>
              <span>contact.sh</span>
            </div>

            <div className="p-4 space-y-3">
              {formSubmitted ? (
                <div className="p-2.5 bg-[#4DFF8A]/10 border border-black text-[#4DFF8A] font-mono text-[9px]">
                  [SUCCESS] message sent!
                </div>
              ) : (
                <form className="space-y-2.5 font-mono text-[9px]" onSubmit={handleFormSubmit}>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="NAME: user"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`px-2 py-1.5 w-full focus:outline-none border ${darkMode ? 'bg-[#121214] border-white text-white' : 'bg-neutral-50 border-black text-neutral-800'}`}
                  />
                  <textarea
                    name="message"
                    required
                    rows={3}
                    placeholder="MESSAGE: hello"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`px-2 py-1.5 w-full focus:outline-none border ${darkMode ? 'bg-[#121214] border-white text-white' : 'bg-neutral-50 border-black text-neutral-800'}`}
                  />
                  <button
                    type="submit"
                    className={`w-full py-1.5 border bg-[#4DFF8A] text-black font-bold uppercase cursor-pointer ${darkMode ? 'border-white' : 'border-black'}`}
                  >
                    $ send
                  </button>
                </form>
              )}
            </div>
          </div>

        </main>

        {/* Footer */}
        <footer className={`w-full border-t-2 py-4 text-[9px] font-mono font-bold text-center transition-all ${darkMode ? 'border-white bg-[#1C1C1E]' : 'border-black bg-white'}`}>
          <span>© {new Date().getFullYear()} {personalInfo.name || 'Developer'}</span>
        </footer>

      </div>
    </div>
  );
};
