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
    desc: 'An asymmetric editorial with expressive serif type, warm ivory, and an offset project gallery.',
    icon: Feather,
    sample: 'bg-[#eee7d7] text-[#53432d] font-serif',
    tag: 'Classic'
  },
  {
    id: 'instrumentMinimal',
    name: 'Instrument Minimal',
    tagline: 'Refined serif dev journal',
    desc: 'An ink-and-sage developer journal with a focused reading column, project index, and expandable experience.',
    icon: Sparkles,
    sample: 'bg-neutral-900 text-white font-serif',
    tag: 'Refined'
  },
  {
    id: 'sidefolio',
    name: 'Sidefolio',
    tagline: 'Clean left sidebar journal style',
    desc: 'A calm project gallery with persistent profile navigation, forest accents, and spacious typography.',
    icon: PanelLeft,
    sample: 'bg-emerald-50 text-emerald-900 font-sans',
    tag: 'Sidebar'
  },
  {
    id: 'neoBrutal',
    name: 'Neo Brutalist',
    tagline: 'Bold shapes & high contrast outlines',
    desc: 'Graphic display type, acid-green accents, and sharply outlined project covers with hard shadows.',
    icon: Flame,
    sample: 'bg-yellow-300 text-black font-mono font-semibold',
    tag: 'Graphic'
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-6 flex flex-col gap-6 relative z-10 select-none">

      {/* Header */}
      <div className="pb-4 border-b border-[#D9D1C7]">
        <h2 className="page-title">Choose a template</h2>
        <p className="text-[13px] text-[#524A42] mt-1">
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
            <motion.button
              type="button"
              aria-pressed={isSelected}
              key={temp.id}
              variants={card}
              onClick={() => dispatch(setSelectedTemplate(temp.id))}
              className={`text-left bg-white rounded-xl cursor-pointer transition-colors duration-200 overflow-hidden flex flex-col ${
                isSelected
                  ? 'border-2 border-[#322C26]'
                  : 'border border-[#D9D1C7] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[#BFB2A5]'
              }`}
            >
              <img src={'/proof-' + temp.id + '.webp'} alt={temp.name + ' portfolio sample'} className="w-full border-b border-[#D9D1C7]" />

              {/* Card body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-[#F6E3D6] text-[#322C26]' : 'bg-[#F2EEE7] text-[#685F55] border border-[#D9D1C7]'
                    }`}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-semibold text-[#292620] leading-tight">{temp.name}</h3>
                      <span className="text-xs text-[#685F55]">{temp.tagline}</span>
                    </div>
                  </div>
                  <p className="text-[13px] text-[#524A42] leading-relaxed mt-2">{temp.desc}</p>
                </div>

                {/* Selection indicator */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#EBE5DC]">
                  <span className={`text-[12px] font-medium ${isSelected ? 'text-[#322C26]' : 'text-[#685F55]'}`}>
                    {isSelected ? 'Selected' : 'Click to select'}
                  </span>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#322C26] text-white'
                      : 'border-2 border-[#BFB2A5] bg-white'
                  }`}>
                    {isSelected && <Check size={16} strokeWidth={3} />}
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-[#D9D1C7] pt-5 mt-2">
        <Button variant="secondary" onClick={() => dispatch(prevStep())} icon={<ArrowLeft size={16} />} iconPosition="left">
          Back
        </Button>
        <Button variant="primary" onClick={() => dispatch(nextStep())} icon={<ArrowRight size={16} />} iconPosition="right">
          Preview
        </Button>
      </div>
    </div>
  );
};

export default TemplatePage;
