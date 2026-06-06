import { useDispatch } from 'react-redux';
import { setStep } from '../store/uiSlice';
import { motion } from 'framer-motion';
import Button from '../components/UI/Button';
import PlaygroundSandbox from '../components/UI/PlaygroundSandbox';
import { ArrowRight, FileText, Palette, Download, Zap, Shield, Code2 } from 'lucide-react';

/**
 * Landing page — clean, Clerk-inspired hero with bento feature grid.
 */
const LandingPage = () => {
  const dispatch = useDispatch();

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };

  const item = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } }
  };

  const features = [
    {
      icon: FileText,
      title: 'Client-side parsing',
      desc: 'Your resume never leaves the browser. PDF.js extracts text entirely locally — zero network requests.'
    },
    {
      icon: Palette,
      title: 'Premium templates',
      desc: 'Choose from 4 hand-crafted portfolio designs. From minimal editorial to vibrant gradients.'
    },
    {
      icon: Download,
      title: 'Download source code',
      desc: 'Export a complete React + Tailwind project as a ZIP. Ready to install, customize, and deploy.'
    }
  ];

  const techBadges = ['React 19', 'Tailwind CSS v4', 'PDF.js', 'Redux Toolkit', 'Framer Motion'];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex-1 flex flex-col items-center relative z-10 w-full"
    >
      {/* Hero Section with Grid Backdrop */}
      <div className="w-full relative py-12 md:py-24 border-b border-[#E8E8EC]/80 bg-[#FAFAFA]/30">
        
        {/* Soft layout grid grid lines overlay */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none select-none opacity-[0.22]" 
          style={{
            backgroundImage: 'linear-gradient(to right, #E8E8EC 1px, transparent 1px), linear-gradient(to bottom, #E8E8EC 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse 65% 55% at 50% 50%, #000 60%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 55% at 50% 50%, #000 60%, transparent 100%)'
          }} 
        />

        <div className="max-w-6xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-5 flex flex-col items-start text-left gap-5">
            <motion.div variants={item}>
              <span className="pill pill-accent text-[12px] font-semibold flex items-center gap-1.5 py-1 px-3">
                <Zap size={12} className="text-[#6C47FF] fill-[#6C47FF]/20" />
                <span>100% client-side · No database setups</span>
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-[clamp(2.25rem,4.5vw,3.25rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#131316]"
            >
              Resume to portfolio, <br />
              <span className="text-[#6C47FF] bg-gradient-to-r from-[#6C47FF] to-[#9175FF] bg-clip-text text-transparent">in seconds.</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-[#5E5F6E] text-[14px] md:text-[15.5px] leading-relaxed font-normal max-w-md"
            >
              Upload your PDF resume, extract details instantly inside your browser, choose a tailored layout, and export clean React and Tailwind CSS source code.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex gap-3 pt-2">
              <Button
                variant="primary"
                onClick={() => dispatch(setStep('upload'))}
                icon={<ArrowRight size={14} />}
                className="px-5 py-2.5 text-[13px] font-semibold"
              >
                Get started
              </Button>
              <Button
                variant="secondary"
                onClick={() => dispatch(setStep('template'))}
                className="px-5 py-2.5 text-[13px]"
              >
                View templates
              </Button>
            </motion.div>

            {/* Features checkmark grid */}
            <motion.div 
              variants={item} 
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-4 text-[12px] text-[#5E5F6E] font-medium border-t border-[#E8E8EC] pt-5 w-full"
            >
              <div className="flex items-center gap-2">
                <span className="text-[#17B169] font-bold text-sm">✓</span>
                <span>Zero data sent to servers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#17B169] font-bold text-sm">✓</span>
                <span>Client-side parsing</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#17B169] font-bold text-sm">✓</span>
                <span>Download full ZIP package</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#17B169] font-bold text-sm">✓</span>
                <span>Clean Tailwind CSS v4 code</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Sandbox Widget */}
          <motion.div 
            variants={item} 
            className="lg:col-span-7 w-full flex justify-center"
          >
            <div className="w-full max-w-[540px]">
              <PlaygroundSandbox />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Feature Bento Grid Section */}
      <div className="w-full bg-[#FAFAFA] border-b border-[#E8E8EC]/85 py-16">
        <motion.div
          variants={container}
          className="max-w-5xl mx-auto w-full px-6"
        >
          <div className="text-center mb-10">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#8E8EA0] mb-2">Technical Capabilities</h2>
            <p className="text-[20px] font-semibold tracking-tight text-[#131316]">Why convert with Portfoliify?</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={i}
                  variants={item}
                  className="bg-white border-[0.5px] border-[#E8E8EC] rounded-xl p-6 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[#D9D9E0] transition-all duration-200 text-left flex flex-col items-start"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F7F7F8] border border-[#E8E8EC] flex items-center justify-center mb-4">
                    <Icon size={16} className="text-[#5E5F6E]" />
                  </div>
                  <h3 className="text-[14px] font-semibold text-[#131316] mb-1.5">{feat.title}</h3>
                  <p className="text-[13px] text-[#5E5F6E] leading-relaxed">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Technology trust badges */}
      <div className="py-12 flex flex-col items-center gap-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[#B5B5BD]">Built with modern standards</span>
        <motion.div variants={item} className="flex flex-wrap justify-center gap-2 px-6">
          {techBadges.map((badge) => (
            <span
              key={badge}
              className="pill pill-muted text-[11px] px-3.5 py-1"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom privacy layout section */}
      <motion.div
        variants={item}
        className="w-full border-t border-[#E8E8EC] py-8 px-6 bg-white"
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-center text-center">
          <div className="flex items-center gap-2 text-[13px] text-[#8E8EA0]">
            <Shield size={14} className="text-[#17B169]" />
            <span>Your data stays in your browser</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-[#E8E8EC]" />
          <div className="flex items-center gap-2 text-[13px] text-[#8E8EA0]">
            <Code2 size={14} className="text-[#6C47FF]" />
            <span>Clean, production-ready React output</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LandingPage;
