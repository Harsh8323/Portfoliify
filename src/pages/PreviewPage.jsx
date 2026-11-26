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
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D9D1C7]">
        <div>
          <h2 className="page-title">Preview</h2>
          <p className="text-[13px] text-[#524A42] mt-0.5">Test your portfolio across different screen sizes.</p>
        </div>

        {/* Device toggle */}
        <div className="flex items-center gap-0.5 p-1 rounded-lg bg-[#F2EEE7] border border-[#D9D1C7]">
          {devices.map(({ key, icon: Icon }) => (
            <button
              key={key}
              aria-label={key + " viewport"} aria-pressed={previewDevice === key}
              onClick={() => dispatch(setPreviewDevice(key))}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                previewDevice === key
                  ? 'bg-white text-[#292620] shadow-[var(--shadow-sm)] border border-[#D9D1C7]'
                  : 'text-[#685F55] hover:text-[#524A42] border border-transparent'
              }`}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>

      {/* Browser Frame */}
      <div className="flex-1 flex justify-center items-start bg-[#F2EEE7] rounded-2xl border border-[#D9D1C7] p-4 min-h-[480px]">
        <motion.div
          layout
          className={`w-full h-[64vh] rounded-xl overflow-hidden bg-white shadow-[var(--shadow-lg)] border border-[#D9D1C7] relative flex flex-col ${viewportWidth} transition-colors duration-300`}
        >
          {/* Browser chrome */}
          <div className="h-9 bg-[#F2EEE7] border-b border-[#D9D1C7] flex items-center px-4 justify-between shrink-0">
            {/* URL bar */}
            <div className="text-xs text-[#685F55] bg-white px-4 py-1 rounded-md border border-[#D9D1C7] max-w-[280px] truncate select-all font-mono">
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
      <div className="flex items-center justify-between border-t border-[#D9D1C7] pt-5">
        <Button variant="secondary" onClick={() => dispatch(prevStep())} icon={<ArrowLeft size={16} />} iconPosition="left">
          Back
        </Button>
        <Button variant="primary" onClick={() => dispatch(nextStep())} icon={<ArrowRight size={16} />} iconPosition="right">
          Export code
        </Button>
      </div>
    </div>
  );
};

export default PreviewPage;
