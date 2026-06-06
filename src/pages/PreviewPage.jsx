import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setPreviewDevice, nextStep, prevStep } from '../store/uiSlice';
import { motion } from 'framer-motion';
import Button from '../components/UI/Button';
import { LivePreview as MinimalLuxe } from '../templates/minimalLuxe/index.jsx';
import { LivePreview as InstrumentMinimal } from '../templates/instrumentMinimal/index.jsx';
import { LivePreview as Sidefolio } from '../templates/sidefolio/index.jsx';
import { LivePreview as NeoBrutal } from '../templates/neoBrutal/index.jsx';
import { Monitor, Tablet, Smartphone, ArrowLeft, ArrowRight } from 'lucide-react';

const PREVIEW_COMPONENTS = {
  minimalLuxe: MinimalLuxe,
  instrumentMinimal: InstrumentMinimal,
  sidefolio: Sidefolio,
  neoBrutal: NeoBrutal,
};

// Iframe component to isolate the preview and correctly trigger CSS media queries based on the iframe's width
const PreviewIframe = ({ children, title }) => {
  const [iframeRef, setIframeRef] = useState(null);
  const mountNode = iframeRef?.contentWindow?.document?.body;

  useEffect(() => {
    if (!iframeRef || !iframeRef.contentWindow) return;
    const doc = iframeRef.contentWindow.document;
    
    const syncStyles = () => {
      doc.head.innerHTML = '';
      const styles = document.head.querySelectorAll('style, link[rel="stylesheet"]');
      styles.forEach(style => {
        doc.head.appendChild(style.cloneNode(true));
      });
    };
    
    syncStyles();
    
    // Watch for dynamic Tailwind classes being added by Vite in dev mode
    const observer = new MutationObserver(syncStyles);
    observer.observe(document.head, { childList: true, subtree: true });
    
    return () => observer.disconnect();
  }, [iframeRef]);

  return (
    <iframe
      ref={setIframeRef}
      title={title}
      className="w-full h-full border-none"
    >
      {mountNode && createPortal(children, mountNode)}
    </iframe>
  );
};

/**
 * Preview page — simulated browser frame with device responsive controls.
 */
const PreviewPage = () => {
  const dispatch = useDispatch();

  const resumeData = useSelector((state) => state.resume);
  const selectedTemplate = useSelector((state) => state.ui.selectedTemplate);
  const previewDevice = useSelector((state) => state.ui.previewDevice);

  const PreviewComponent = PREVIEW_COMPONENTS[selectedTemplate] || MinimalLuxe;

  const viewportWidth = {
    mobile: 'max-w-[375px]',
    tablet: 'max-w-[768px]',
    desktop: 'max-w-full',
  }[previewDevice] || 'max-w-full';

  const devices = [
    { key: 'desktop', icon: Monitor },
    { key: 'tablet', icon: Tablet },
    { key: 'mobile', icon: Smartphone },
  ];

  return (
    <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-6 flex flex-col gap-5 relative z-10 select-none">

      {/* Header bar */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E8E8EC]">
        <div>
          <h2 className="text-[20px] font-semibold text-[#131316] tracking-[-0.01em]">Preview</h2>
          <p className="text-[13px] text-[#5E5F6E] mt-0.5">Test your portfolio across different screen sizes.</p>
        </div>

        {/* Device toggle */}
        <div className="flex items-center gap-0.5 p-1 rounded-lg bg-[#F7F7F8] border border-[#E8E8EC]">
          {devices.map(({ key, icon: Icon }) => (
            <button
              key={key}
              onClick={() => dispatch(setPreviewDevice(key))}
              className={`p-1.5 rounded-md cursor-pointer transition-all ${
                previewDevice === key
                  ? 'bg-white text-[#131316] shadow-[var(--shadow-sm)] border border-[#E8E8EC]'
                  : 'text-[#8E8EA0] hover:text-[#5E5F6E] border border-transparent'
              }`}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>
      </div>

      {/* Browser Frame */}
      <div className="flex-1 flex justify-center items-start bg-[#F7F7F8] rounded-2xl border border-[#E8E8EC] p-4 min-h-[480px]">
        <motion.div
          layout
          className={`w-full h-[64vh] rounded-xl overflow-hidden bg-white shadow-[var(--shadow-lg)] border border-[#E8E8EC] relative flex flex-col ${viewportWidth} transition-all duration-300`}
        >
          {/* Browser chrome */}
          <div className="h-9 bg-[#F7F7F8] border-b border-[#E8E8EC] flex items-center px-4 justify-between shrink-0">
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
            </div>
            {/* URL bar */}
            <div className="text-[11px] text-[#8E8EA0] bg-white px-4 py-1 rounded-md border border-[#E8E8EC] max-w-[280px] truncate select-all font-mono">
              {resumeData.personalInfo.name
                ? `${resumeData.personalInfo.name.toLowerCase().replace(/\s+/g, '-')}.dev`
                : 'portfolio.dev'
              }
            </div>
            <div className="w-14" />
          </div>

          {/* Preview viewport */}
          <div className="flex-1 overflow-hidden bg-[#09090b] relative">
            <PreviewIframe title="Live Preview">
              <PreviewComponent data={resumeData} device={previewDevice} />
            </PreviewIframe>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between border-t border-[#E8E8EC] pt-5">
        <Button variant="secondary" onClick={() => dispatch(prevStep())} icon={<ArrowLeft size={14} />} iconPosition="left">
          Back
        </Button>
        <Button variant="primary" onClick={() => dispatch(nextStep())} icon={<ArrowRight size={14} />} iconPosition="right">
          Export code
        </Button>
      </div>
    </div>
  );
};

export default PreviewPage;
