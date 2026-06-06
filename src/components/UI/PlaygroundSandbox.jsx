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
  const [activeTab, setActiveTab] = useState('pdf'); // 'pdf' | 'json' | 'live'
  const [selectedTemplate, setSelectedTemplate] = useState('minimalLuxe'); // 'minimalLuxe' | 'instrumentMinimal' | 'sidefolio'
  const [hoveredField, setHoveredField] = useState(null); // track hovered item in mock PDF

  const tabs = [
    { id: 'pdf', label: 'Resume (PDF)', icon: FileText },
    { id: 'json', label: 'Extracted (JSON)', icon: Code },
    { id: 'live', label: 'Live Portfolio', icon: Globe }
  ];

  const templates = [
    { id: 'minimalLuxe', name: 'Minimal Luxe' },
    { id: 'instrumentMinimal', name: 'Instrument Minimal' },
    { id: 'sidefolio', name: 'Sidefolio' },
    { id: 'neoBrutal', name: 'Neo Brutalist' }
  ];

  return (
    <div className="w-full card-elevated overflow-hidden border border-[#E8E8EC] bg-white rounded-xl shadow-[var(--shadow-lg)] flex flex-col min-h-[460px] font-sans">
      
      {/* Browser Chrome Header */}
      <div className="bg-[#F7F7F8] border-b border-[#E8E8EC] px-4 py-3 flex items-center justify-between select-none">
        {/* Left window controls */}
        <div className="flex items-center gap-1.5 w-16">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57] block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E] block" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840] block" />
        </div>

        {/* Center URL Address Bar */}
        <div className="bg-white border border-[#E8E8EC] rounded px-3 py-0.5 text-[11px] font-mono text-[#8E8EA0] max-w-[200px] truncate">
          portfoliify.dev/playground
        </div>

        {/* Right side status badge */}
        <div className="flex items-center gap-1 text-[10px] font-medium text-[#17B169] bg-[#EDFCF2] px-2 py-0.5 rounded border border-[#A7F3D0]/30">
          <ShieldCheck size={11} />
          <span>secure_sandbox</span>
        </div>
      </div>

      {/* Tabs Row */}
      <div className="flex border-b border-[#E8E8EC] bg-[#FAFAFA] p-1.5 gap-1 select-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer relative transition-all ${
                isActive 
                  ? 'text-[#6C47FF] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] border border-[#E8E8EC]/60' 
                  : 'text-[#5E5F6E] hover:text-[#131316] hover:bg-[#F0F0F2]'
              }`}
            >
              <Icon size={13} className={isActive ? 'text-[#6C47FF]' : 'text-[#8E8EA0]'} />
              <span>{tab.label}</span>
              {isActive && (
                <motion.span 
                  layoutId="activePlaygroundTab" 
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-[#6C47FF] rounded-full hidden"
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
              <div className="text-[11px] font-semibold text-[#8E8EA0] uppercase tracking-wider mb-1 flex items-center justify-between border-b border-[#F0F0F2] pb-1.5">
                <span>Simulated PDF Resume</span>
                <span className="text-[10px] font-normal lowercase italic text-[#B5B5BD]">Hover highlights to see parsing bindings</span>
              </div>

              {/* Mock Resume Sheet */}
              <div className="border border-[#E8E8EC] p-5 rounded-lg bg-zinc-50/40 relative font-sans text-xs flex flex-col gap-3.5 shadow-inner">
                {/* Overlay Tooltip */}
                {hoveredField && (
                  <div className="absolute top-2 right-2 bg-[#6C47FF] text-white font-mono text-[9px] px-2 py-0.5 rounded shadow-md z-20 flex items-center gap-1 animate-fade-in">
                    <Sparkles size={9} />
                    <span>parsed to {hoveredField}</span>
                  </div>
                )}

                {/* Header (Name & Title) */}
                <div className="flex flex-col gap-1.5 pb-3 border-b border-dashed border-[#E8E8EC]">
                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.name')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`w-max px-1.5 py-0.5 rounded transition-all cursor-help border ${
                      hoveredField === 'personalInfo.name' 
                        ? 'bg-[#F0ECFF] border-[#6C47FF] text-[#6C47FF] font-medium' 
                        : 'border-transparent text-[#131316] font-bold text-base'
                    }`}
                  >
                    {MOCK_DATA.name}
                  </div>
                  
                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.title')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`w-max px-1.5 py-0.5 rounded text-xs transition-all cursor-help border ${
                      hoveredField === 'personalInfo.title' 
                        ? 'bg-[#F0ECFF] border-[#6C47FF] text-[#6C47FF] font-medium' 
                        : 'border-transparent text-[#5E5F6E]'
                    }`}
                  >
                    {MOCK_DATA.title}
                  </div>

                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.location')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`w-max px-1.5 py-0.5 rounded text-[10px] transition-all cursor-help border flex items-center gap-1 ${
                      hoveredField === 'personalInfo.location' 
                        ? 'bg-[#F0ECFF] border-[#6C47FF] text-[#6C47FF]' 
                        : 'border-transparent text-[#8E8EA0]'
                    }`}
                  >
                    <MapPin size={10} />
                    <span>{MOCK_DATA.location}</span>
                  </div>
                </div>

                {/* Summary Section */}
                <div className="flex flex-col gap-1">
                  <div className="font-bold text-[10px] uppercase text-[#8E8EA0] tracking-wider">Summary</div>
                  <div 
                    onMouseEnter={() => setHoveredField('personalInfo.summary')}
                    onMouseLeave={() => setHoveredField(null)}
                    className={`px-1.5 py-0.5 rounded text-[11px] leading-relaxed transition-all cursor-help border ${
                      hoveredField === 'personalInfo.summary' 
                        ? 'bg-[#F0ECFF] border-[#6C47FF] text-[#6C47FF]' 
                        : 'border-transparent text-[#5E5F6E]'
                    }`}
                  >
                    {MOCK_DATA.summary}
                  </div>
                </div>

                {/* Projects Section */}
                <div className="flex flex-col gap-1.5">
                  <div className="font-bold text-[10px] uppercase text-[#8E8EA0] tracking-wider">Projects</div>
                  <div className="flex flex-col gap-2">
                    {MOCK_DATA.projects.map((proj, idx) => (
                      <div 
                        key={idx}
                        onMouseEnter={() => setHoveredField(`projects[${idx}]`)}
                        onMouseLeave={() => setHoveredField(null)}
                        className={`p-2 rounded border transition-all cursor-help flex flex-col gap-0.5 ${
                          hoveredField === `projects[${idx}]` 
                            ? 'bg-[#F0ECFF] border-[#6C47FF] text-[#6C47FF]' 
                            : 'border-[#E8E8EC] bg-white text-[#5E5F6E]'
                        }`}
                      >
                        <span className={`font-semibold text-xs ${hoveredField === `projects[${idx}]` ? 'text-[#6C47FF]' : 'text-[#131316]'}`}>{proj.name}</span>
                        <span className="text-[10px] leading-relaxed">{proj.description}</span>
                        <div className="flex gap-1.5 mt-1.5">
                          {proj.tech.map((t, ti) => (
                            <span key={ti} className="text-[9px] px-1 bg-[#FAFAFA] border border-[#E8E8EC] rounded text-[#8E8EA0]">{t}</span>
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
              <div className="text-[10px] text-zinc-550 border-b border-zinc-800 pb-2 mb-2 uppercase tracking-wider flex items-center justify-between">
                <span>Extracted Resume State</span>
                <span className="text-[#6C47FF] font-semibold">Ready for compilation</span>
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
              <div className="flex border border-[#E8E8EC] rounded-lg p-1 bg-[#FAFAFA] gap-1 self-center w-full select-none">
                {templates.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl.id)}
                    className={`flex-1 py-1 px-2.5 rounded-md text-[10px] font-bold cursor-pointer uppercase tracking-wider transition-all duration-150 ${
                      selectedTemplate === tpl.id
                        ? 'bg-[#131316] text-white shadow-sm'
                        : 'text-[#8E8EA0] hover:text-[#131316]'
                    }`}
                  >
                    {tpl.name}
                  </button>
                ))}
              </div>

              {/* Dynamic Live Sub-Preview Box */}
              <div className="flex-1 min-h-[220px] rounded-lg border border-[#E8E8EC] p-4 bg-zinc-50/50 flex flex-col overflow-auto relative">
                
                {/* 1. Minimal Luxe Preview */}
                {selectedTemplate === 'minimalLuxe' && (
                  <div className="flex flex-col gap-4 text-center items-center w-full h-full animate-fade-in font-serif py-2">
                    <div className="flex flex-col gap-1 items-center border-b border-zinc-200 pb-3 w-full">
                      <h4 className="text-base font-semibold tracking-wide text-zinc-950 font-sans uppercase">{MOCK_DATA.name}</h4>
                      <p className="text-[9px] italic text-zinc-500 font-sans uppercase tracking-widest">{MOCK_DATA.title} · {MOCK_DATA.location}</p>
                    </div>

                    <div className="text-left w-full flex flex-col gap-2">
                      <span className="text-[8px] font-sans uppercase tracking-widest font-bold text-zinc-400">Selected Works</span>
                      <div className="flex flex-col gap-3 font-sans">
                        {MOCK_DATA.projects.map((p, idx) => (
                          <div key={idx} className="flex items-start justify-between border-b border-zinc-100 pb-1.5 last:border-0 last:pb-0">
                            <div>
                              <h5 className="text-[10px] font-semibold text-zinc-900">{p.name}</h5>
                              <p className="text-[9px] text-zinc-500 font-light leading-relaxed">{p.description}</p>
                            </div>
                            <ArrowRight size={10} className="text-zinc-300 mt-1" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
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
                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-serif text-sm font-bold text-white">
                          AM
                        </div>
                        <div>
                          <h4 className="text-xs font-bold font-serif leading-tight">{MOCK_DATA.name}</h4>
                          <span className="text-[9px] text-zinc-550 block">{MOCK_DATA.title}</span>
                        </div>
                      </div>

                      {/* Timeline mock */}
                      <div className="flex flex-col gap-1 border-t border-zinc-850 pt-2">
                        <span className="text-[7px] text-zinc-550 font-bold uppercase tracking-wider">Experience</span>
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
                          <div className="w-4 h-4 rounded-full bg-neutral-300 flex items-center justify-center font-bold text-[7px] text-neutral-700">
                            AM
                          </div>
                          <span className="font-bold text-[6px] text-neutral-800 truncate max-w-[24px]">Alex</span>
                        </div>
                        <div className="flex flex-col gap-1 text-[6px] font-bold text-neutral-500">
                          <span className="bg-white p-1 rounded shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-neutral-200/40 text-neutral-800">Home</span>
                          <span className="p-1">About</span>
                          <span className="p-1">Projects</span>
                        </div>
                      </div>
                      <div className="bg-neutral-900 text-white rounded-full py-0.5 text-center text-[5px] font-bold">
                        Resume
                      </div>
                    </div>
                    <div className="flex-1 bg-white p-2.5 flex flex-col justify-between overflow-y-auto border-l border-neutral-200/30">
                      <div>
                        <span className="text-xs">👋</span>
                        <h4 className="font-bold text-[10px] leading-tight text-neutral-800 mt-1">Hello, I'm Alex</h4>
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
                      <div className="bg-[#4DF0FF] border-b border-black px-2 py-0.5 flex items-center justify-between text-[6px] font-bold">
                        <span>intro_sys.exe</span>
                        <div className="w-1.5 h-1.5 border border-black bg-black rounded-full" />
                      </div>
                      <div className="p-2.5 space-y-1 flex-1 flex flex-col justify-center">
                        <span className="text-sm">👋</span>
                        <h4 className="font-bold text-[10px] uppercase leading-none mt-1">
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
      <div className="bg-[#F7F7F8] border-t border-[#E8E8EC] p-3 flex items-center justify-between text-[11px] text-[#8E8EA0] select-none">
        <span>Parser core v1.0.3</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#17B169] block" />
          <span>No server requests made</span>
        </div>
      </div>

    </div>
  );
};

export default PlaygroundSandbox;
