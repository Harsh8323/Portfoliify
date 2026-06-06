import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedTemplate, nextStep, prevStep } from '../store/uiSlice';
import { motion } from 'framer-motion';
import Button from '../components/UI/Button';
import { ArrowLeft, ArrowRight, Check, Feather, Sparkles, PanelLeft, Flame } from 'lucide-react';

const TEMPLATES_INFO = [
  {
    id: 'minimalLuxe',
    name: 'Minimal Luxe',
    tagline: 'Refined editorial with gold accents',
    desc: 'An off-white minimalist canvas with classic structures, elegant serif typography, generous whitespace, and delicate gold highlights.',
    icon: Feather,
    gradient: 'from-[#C5A880] to-[#E5C9A3]',
    tag: 'Classic'
  },
  {
    id: 'instrumentMinimal',
    name: 'Instrument Minimal',
    tagline: 'Refined serif dev journal',
    desc: 'A stunning minimalist layout inspired by karnashutosh.tech. Features side pattern borders, elegant serif typography, expandable experience accordions, interactive projects showcase, and dual light/dark mode.',
    icon: Sparkles,
    gradient: 'from-[#171717] to-neutral-900',
    tag: 'Refined'
  },
  {
    id: 'sidefolio',
    name: 'Sidefolio',
    tagline: 'Clean left sidebar journal style',
    desc: 'A gorgeous layout adapted from Harsh Kumar\'s personal portfolio. Features a persistent responsive sidebar with avatar and initials, sub-page navigation, tilted image gallery with hover straightening, and emerald timelines.',
    icon: PanelLeft,
    gradient: 'from-gray-100 to-gray-300',
    tag: 'Sidebar'
  },
  {
    id: 'neoBrutal',
    name: 'Neo Brutalist',
    tagline: 'Bold shapes & high contrast outlines',
    desc: 'A retro-modern layout using space-grotesk typography, thick black borders, solid offset shadows, high-saturation color tags, cyber terminal logs, and light/dark theme toggles.',
    icon: Flame,
    gradient: 'from-[#FFDE4D] to-[#FF4D8A]',
    tag: 'Cyberpunk'
  }
];

/**
 * Template selection page — 2x2 grid of template cards.
 */
const TemplatePage = () => {
  const dispatch = useDispatch();
  const selectedTemplate = useSelector((state) => state.ui.selectedTemplate);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
  };

  const card = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] } }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-6 flex flex-col gap-6 relative z-10 select-none">

      {/* Header */}
      <div className="pb-4 border-b border-[#E8E8EC]">
        <h2 className="text-[20px] font-semibold text-[#131316] tracking-[-0.01em]">Choose a template</h2>
        <p className="text-[13px] text-[#5E5F6E] mt-1">
          Select a portfolio design. You can switch templates at any time.
        </p>
      </div>

      {/* Template Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-4"
      >
        {TEMPLATES_INFO.map(temp => {
          const Icon = temp.icon;
          const isSelected = selectedTemplate === temp.id;

          return (
            <motion.div
              key={temp.id}
              variants={card}
              onClick={() => dispatch(setSelectedTemplate(temp.id))}
              className={`bg-white rounded-xl cursor-pointer transition-all duration-200 overflow-hidden flex flex-col ${
                isSelected
                  ? 'border-2 border-[#6C47FF] shadow-[0_0_0_3px_rgba(108,71,255,0.12)]'
                  : 'border border-[#E8E8EC] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[#D9D9E0]'
              }`}
            >
              {/* Gradient preview strip */}
              <div className={`h-20 bg-gradient-to-r ${temp.gradient} relative border-b border-[#E8E8EC]`}>
                {/* Tag badge */}
                <span className="absolute top-3 right-3 text-[10px] font-semibold text-white bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
                  {temp.tag}
                </span>
              </div>

              {/* Card body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-[#F0ECFF] text-[#6C47FF]' : 'bg-[#F7F7F8] text-[#8E8EA0] border border-[#E8E8EC]'
                    }`}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-semibold text-[#131316] leading-tight">{temp.name}</h3>
                      <span className="text-[11px] text-[#8E8EA0]">{temp.tagline}</span>
                    </div>
                  </div>
                  <p className="text-[13px] text-[#5E5F6E] leading-relaxed mt-2">{temp.desc}</p>
                </div>

                {/* Selection indicator */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F0F0F2]">
                  <span className={`text-[12px] font-medium ${isSelected ? 'text-[#6C47FF]' : 'text-[#B5B5BD]'}`}>
                    {isSelected ? 'Selected' : 'Click to select'}
                  </span>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-[#6C47FF] text-white'
                      : 'border-2 border-[#D9D9E0] bg-white'
                  }`}>
                    {isSelected && <Check size={12} strokeWidth={3} />}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-[#E8E8EC] pt-5 mt-2">
        <Button variant="secondary" onClick={() => dispatch(prevStep())} icon={<ArrowLeft size={14} />} iconPosition="left">
          Back
        </Button>
        <Button variant="primary" onClick={() => dispatch(nextStep())} icon={<ArrowRight size={14} />} iconPosition="right">
          Preview
        </Button>
      </div>
    </div>
  );
};

export default TemplatePage;
