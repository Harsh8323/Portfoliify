import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Code, Globe, Sparkles, MapPin, 
  Terminal, ExternalLink, ArrowRight, ShieldCheck 
} from 'lucide-react';

const MOCK_DATA = {
  name: "Alex Morgan",
  title: "Full Stack Developer",
  location: "San Francisco, USA",
  summary: "Building scalable web applications, designing elegant user interfaces, and optimizing developer workflows.",
  skills: [
    { category: "Frontend", items: ["React", "Tailwind CSS", "Redux"] },
    { category: "Backend", items: ["Node.js", "Express", "PostgreSQL"] }
  ],
  projects: [
    {
      name: "EcoSphere",
      description: "Real-time environmental monitoring dashboard with alerts.",
      tech: ["React", "Tailwind"]
    },
    {
      name: "TaskFlow",
      description: "Collaborative project management tool for remote teams.",
      tech: ["React", "Vite"]
    }
  ]
};

const PlaygroundSandbox = () => {
  const [activeTab, setActiveTab] = useState('live'); // 'pdf' | 'json' | 'live'
  const [selectedTemplate, setSelectedTemplate] = useState('minimalLuxe'); // 'minimalLuxe' | 'instrumentMinimal' | 'sidefolio'
  const [hoveredField, setHoveredField] = useState(null); // track hovered item in mock PDF

  const tabs = [
    { id: 'pdf', label: 'Resume', icon: FileText },
    { id: 'json', label: 'Data', icon: Code },
    { id: 'live', label: 'Portfolio', icon: Globe }
  ];

  const templates = [
    { id: 'minimalLuxe', name: 'Minimal Luxe' },
    { id: 'instrumentMinimal', name: 'Instrument Minimal' },
    { id: 'sidefolio', name: 'Sidefolio' },
    { id: 'neoBrutal', name: 'Neo Brutalist' }
  ];

  return (
    <div className="w-full card-elevated overflow-hidden border border-[#DCDDD2] bg-white rounded-xl shadow-[var(--shadow-lg)] flex flex-col min-h-[400px]">
      
      {/* Tabs Row */}
      <div className="flex border-b border-[#DCDDD2] bg-[#F9F7F0] p-1.5 gap-1 select-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer relative transition-colors ${
                isActive 
                  ? 'text-[#104743] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] border border-[#DCDDD2]/60' 
                  : 'text-[#455854] hover:text-[#103B38] hover:bg-[#E9EAE1]'
              }`}
            >
              <Icon size={13} className={isActive ? 'text-[#104743]' : 'text-[#5B6B64]'} />
              <span>{tab.label}</span>
              {isActive && (
                <motion.span 
                  layoutId="activePlaygroundTab" 
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-[#104743] rounded-full hidden"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content area */}
      <div className="flex-1 bg-white p-5 flex flex-col overflow-y-auto">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: PDF RESUME TAB */}
          {activeTab === 'pdf' && (
            <motion.div
              key="pdf"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col gap-4 text-left"
            >
              <div className="text-[11px] font-semibold text-[#5B6B64]  mb-1 flex items-center justify-between border-b border-[#E9EAE1] pb-1.5">
                <span>Simulated PDF Resume</span>
                <span className="text-[10px] font-normal lowercase italic text-[#5B6B64]">Hover highlights to see parsing bindings</span>
              </div>

              {/* Mock Resume Sheet */}
              <div className="border border-[#DCDDD2] p-5 rounded-lg bg-zinc-50/40 relative font-sans text-xs flex flex-col gap-3.5 shadow-inner">
                {/* Overlay Tooltip */}
                {hoveredField && (
                  <div className="absolute top-2 right-2 bg-[#104743] text-white font-mono text-[9px] px-2 py-0.5 rounded shadow-md z-20 flex items-center gap-1 animate-fade-in">
                    <Sparkles size={9} />
                    <span>parsed to {hoveredField}</span>
                  </div>
                )}

                {/* Header (Name & Title) */}
                <div className="flex flex-col gap-1.5 pb-3 border-b border-dashed border-[#DCDDD2]">
                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.name')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`w-max px-1.5 py-0.5 rounded transition-colors cursor-help border ${
                      hoveredField === 'personalInfo.name' 
                        ? 'bg-[#E7EFE9] border-[#104743] text-[#104743] font-medium' 
                        : 'border-transparent text-[#103B38] font-semibold text-base'
                    }`}
                  >
                    {MOCK_DATA.name}
                  </div>
                  
                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.title')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`w-max px-1.5 py-0.5 rounded text-xs transition-colors cursor-help border ${
                      hoveredField === 'personalInfo.title' 
                        ? 'bg-[#E7EFE9] border-[#104743] text-[#104743] font-medium' 
                        : 'border-transparent text-[#455854]'
                    }`}
                  >
                    {MOCK_DATA.title}
                  </div>

                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.location')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`w-max px-1.5 py-0.5 rounded text-[10px] transition-colors cursor-help border flex items-center gap-1 ${
                      hoveredField === 'personalInfo.location' 
                        ? 'bg-[#E7EFE9] border-[#104743] text-[#104743]' 
                        : 'border-transparent text-[#5B6B64]'
                    }`}
                  >
                    <MapPin size={10} />
                    <span>{MOCK_DATA.location}</span>
                  </div>
                </div>

                {/* Summary Section */}
                <div className="flex flex-col gap-1">
                  <div className="font-semibold text-[10px] uppercase text-[#5B6B64] tracking-wider">Summary</div>
                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.summary')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`px-1.5 py-0.5 rounded text-[11px] leading-relaxed transition-colors cursor-help border ${
                      hoveredField === 'personalInfo.summary' 
                        ? 'bg-[#E7EFE9] border-[#104743] text-[#104743]' 
                        : 'border-transparent text-[#455854]'
                    }`}
                  >
                    {MOCK_DATA.summary}
                  </div>
                </div>

                {/* Projects Section */}
                <div className="flex flex-col gap-1.5">
                  <div className="font-semibold text-[10px] uppercase text-[#5B6B64] tracking-wider">Projects</div>
                  <div className="flex flex-col gap-2">
                    {MOCK_DATA.projects.map((proj, idx) => (
                      <div 
                        key={idx}
                        onMouseEnter={() => setHoveredField(`projects[${idx}]`)}
                        onMouseLeave={() => setHoveredField(null)}
                        className={`p-2 rounded border transition-colors cursor-help flex flex-col gap-0.5 ${
                          hoveredField === `projects[${idx}]` 
                            ? 'bg-[#E7EFE9] border-[#104743] text-[#104743]' 
                            : 'border-[#DCDDD2] bg-white text-[#455854]'
                        }`}
                      >
                        <span className={`font-semibold text-xs ${hoveredField === `projects[${idx}]` ? 'text-[#104743]' : 'text-[#103B38]'}`}>{proj.name}</span>
                        <span className="text-[10px] leading-relaxed">{proj.description}</span>
                        <div className="flex gap-1.5 mt-1.5">
                          {proj.tech.map((t, ti) => (
                            <span key={ti} className="text-[9px] px-1 bg-[#F9F7F0] border border-[#DCDDD2] rounded text-[#5B6B64]">{t}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 2: PARSED JSON TAB */}
          {activeTab === 'json' && (
            <motion.div
              key="json"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="flex-1 flex flex-col text-left font-mono text-xs overflow-auto bg-[#09090b] text-[#f4f4f5] p-4 rounded-lg shadow-inner max-h-[300px]"
            >
              <div className="text-[10px] text-zinc-550 border-b border-zinc-800 pb-2 mb-2  flex items-center justify-between">
                <span>Extracted Resume State</span>
                <span className="text-[#104743] font-semibold">Ready for compilation</span>
              </div>
              <pre className="text-[11px] leading-relaxed text-[#F4F4F5]">
                <span className="text-zinc-500">{"{"}</span>
                {"\n  "}
                <span className="text-[#a5b4fc]">"personalInfo"</span>
                <span className="text-zinc-500">: {`{`}</span>
                {"\n    "}
                <span className="text-[#a5b4fc]">"name"</span>
                <span className="text-zinc-500">: </span>
                <span className="text-[#38bdf8]">"Alex Morgan"</span>
                <span className="text-zinc-500">,</span>
                {"\n    "}
                <span className="text-[#a5b4fc]">"title"</span>
                <span className="text-zinc-500">: </span>
                <span className="text-[#38bdf8]">"Full Stack Developer"</span>
                <span className="text-zinc-500">,</span>
                {"\n    "}
                <span className="text-[#a5b4fc]">"location"</span>
                <span className="text-zinc-500">: </span>
                <span className="text-[#38bdf8]">"San Francisco, USA"</span>
                {"\n  "}
                <span className="text-zinc-500">{"},"}</span>
                {"\n  "}
                <span className="text-[#a5b4fc]">"skills"</span>
                <span className="text-zinc-500">: [</span>
                {"\n    "}
                <span className="text-[#f472b6]">"React"</span>
                <span className="text-zinc-500">, </span>
                <span className="text-[#f472b6]">"Tailwind CSS"</span>
                <span className="text-zinc-500">, </span>
                <span className="text-[#f472b6]">"Node.js"</span>
                {"\n  "}
                <span className="text-zinc-500">],</span>
                {"\n  "}
                <span className="text-[#a5b4fc]">"projects"</span>
                <span className="text-zinc-500">: [</span>
                {"\n    "}
                <span className="text-zinc-500">{"{"}</span>
                {"\n      "}
                <span className="text-[#a5b4fc]">"name"</span>
                <span className="text-zinc-500">: </span>
                <span className="text-[#38bdf8]">"EcoSphere"</span>
                <span className="text-zinc-500">,</span>
                {"\n      "}
                <span className="text-[#a5b4fc]">"description"</span>
                <span className="text-zinc-500">: </span>
                <span className="text-[#38bdf8]">"Real-time environmental..."</span>
                {"\n    "}
                <span className="text-zinc-500">{"}"}</span>
                {"\n  ]"}
                {"\n"}
                <span className="text-zinc-500">{"}"}</span>
              </pre>
            </motion.div>
          )}

          {/* TAB 3: GENERATED LIVE PORTFOLIO PREVIEW */}
          {activeTab === 'live' && (
            <motion.div
              key="live"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="flex-1 flex flex-col gap-4"
            >
              {/* Template selector row */}
              <div className="flex border border-[#DCDDD2] rounded-lg p-1 bg-[#F9F7F0] gap-1 self-center w-full select-none">
                {templates.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl.id)}
                    aria-pressed={selectedTemplate === tpl.id}
                    className={`flex-1 py-2 px-1 rounded-md text-xs font-semibold cursor-pointer  transition-colors duration-150 ${
                      selectedTemplate === tpl.id
                        ? 'bg-[#103B38] text-white shadow-sm'
                        : 'text-[#5B6B64] hover:text-[#103B38]'
                    }`}
                  >
                    {tpl.name}
                  </button>
                ))}
              </div>

              {/* Dynamic Live Sub-Preview Box */}
              <div className="flex-1 min-h-[220px] rounded-lg border border-[#DCDDD2] p-4 bg-zinc-50/50 flex flex-col overflow-auto relative">
                
                {/* 1. Minimal Luxe Preview */}
                {selectedTemplate === 'minimalLuxe' && (
                  <article className="edition-sample">
                    <header><span>{MOCK_DATA.title}</span><span>{MOCK_DATA.location}</span></header>
                    <h3>{MOCK_DATA.name}</h3>
                    <h4>Selected projects</h4>
                    {MOCK_DATA.projects.map(project => (
                      <div className="edition-project" key={project.name}>
                        <h5>{project.name}</h5><p>{project.description}</p>
                      </div>
                    ))}
                  </article>
                )}

                {/* 7. Instrument Minimal Preview */}
                {selectedTemplate === 'instrumentMinimal' && (
                  <div className="flex flex-col gap-3 text-left w-full h-full animate-fade-in font-sans bg-[#0c0c0d] text-[#f5f5f5] p-4 rounded-xl border border-zinc-800 relative overflow-hidden">
                    {/* Simulated borders */}
                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-[repeating-linear-gradient(315deg,rgba(255,255,255,0.05)_0,rgba(255,255,255,0.05)_1px,transparent_0,transparent_50%)] bg-[size:4px_4px] border-r border-zinc-850" />
                    <div className="absolute right-0 top-0 bottom-0 w-2 bg-[repeating-linear-gradient(315deg,rgba(255,255,255,0.05)_0,rgba(255,255,255,0.05)_1px,transparent_0,transparent_50%)] bg-[size:4px_4px] border-l border-zinc-850" />
                    
                    <div className="pl-4 pr-4 flex flex-col gap-3">
                      {/* Title block */}
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-serif text-sm font-semibold text-white">
                          AM
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold font-serif leading-tight">{MOCK_DATA.name}</h4>
                          <span className="text-[9px] text-zinc-550 block">{MOCK_DATA.title}</span>
                        </div>
                      </div>

                      {/* Timeline mock */}
                      <div className="flex flex-col gap-1 border-t border-zinc-850 pt-2">
                        <span className="text-[7px] text-zinc-550 font-semibold ">Experience</span>
                        <div className="flex justify-between items-center text-[9px] mt-0.5 bg-zinc-950 p-1.5 rounded border border-zinc-850/50">
                          <span className="font-semibold text-white">{MOCK_DATA.projects[0].name}</span>
                          <span className="text-zinc-500">2025</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 8. Sidefolio Preview */}
                {selectedTemplate === 'sidefolio' && (
                  <div className="flex text-left w-full h-full animate-fade-in font-sans bg-neutral-100 text-neutral-600 p-2.5 rounded-xl border border-neutral-200 relative overflow-hidden text-[9px]">
                    <div className="w-16 bg-[#f5f5f5] border-r border-neutral-200/80 p-2 flex flex-col justify-between h-full shrink-0">
                      <div className="space-y-3">
                        <div className="flex items-center gap-1">
                          <div className="w-4 h-4 rounded-full bg-neutral-300 flex items-center justify-center font-semibold text-[7px] text-neutral-700">
                            AM
                          </div>
                          <span className="font-semibold text-[6px] text-neutral-800 truncate max-w-[24px]">Alex</span>
                        </div>
                        <div className="flex flex-col gap-1 text-[6px] font-semibold text-neutral-500">
                          <span className="bg-white p-1 rounded shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-neutral-200/40 text-neutral-800">Home</span>
                          <span className="p-1">About</span>
                          <span className="p-1">Projects</span>
                        </div>
                      </div>
                      <div className="bg-neutral-900 text-white rounded-full py-0.5 text-center text-[5px] font-semibold">
                        Resume
                      </div>
                    </div>
                    <div className="flex-1 bg-white p-2.5 flex flex-col justify-between overflow-y-auto border-l border-neutral-200/30">
                      <div>
                        
                        <h4 className="font-semibold text-[10px] leading-tight text-neutral-800 mt-1">Hello, I'm Alex</h4>
                        <p className="text-[8px] text-neutral-400 mt-0.5 leading-tight">Frontend developer. I build cool projects.</p>
                      </div>
                      <div className="border-t border-neutral-100 pt-1 mt-2 flex justify-between items-center text-[6px] text-neutral-450">
                        <span>© 2026 Alex Morgan</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 9. Neo Brutalist Preview */}
                {selectedTemplate === 'neoBrutal' && (
                  <div className="flex flex-col gap-2 text-left w-full h-full animate-fade-in font-sans bg-[#FAF9F5] text-black p-3.5 rounded-xl border-2 border-black relative overflow-hidden text-[9px] shadow-[4px_4px_0px_#000]">
                    {/* Mock Browser Header */}
                    <div className="border border-black bg-white rounded overflow-hidden shadow-[2px_2px_0px_#000] flex-1 flex flex-col justify-between">
                      <div className="bg-[#4DF0FF] border-b border-black px-2 py-0.5 flex items-center justify-between text-[6px] font-semibold">
                        <span>intro_sys.exe</span>
                        <div className="w-1.5 h-1.5 border border-black bg-black rounded-full" />
                      </div>
                      <div className="p-2.5 space-y-1 flex-1 flex flex-col justify-center">
                        
                        <h4 className="font-semibold text-[10px] uppercase leading-none mt-1">
                          HELLO, I'M <span className="bg-[#FFDE4D] px-1.5 border border-black inline-block mt-0.5">ALEX</span>
                        </h4>
                        <p className="text-[7.5px] text-neutral-600 leading-tight">I build high contrast layouts and clean code.</p>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Widget Footer */}
      

    </div>
  );
};

export default PlaygroundSandbox;
