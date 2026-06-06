import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { prevStep } from '../store/uiSlice';
import { getTemplateFiles, downloadPortfolioZip } from '../utils/codeGenerator';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Button from '../components/UI/Button';
import GlassCard from '../components/UI/GlassCard';
import { ArrowLeft, Download, Copy, Check, FileCode, CheckCircle, Info } from 'lucide-react';

/**
 * Export page — file explorer + code viewer + download ZIP.
 */
const ExportPage = () => {
  const dispatch = useDispatch();
  const resume = useSelector((state) => state.resume);
  const selectedTemplate = useSelector((state) => state.ui.selectedTemplate);

  const [activeFile, setActiveFile] = useState('src/App.jsx');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const files = getTemplateFiles(selectedTemplate, resume);
  const fileKeys = Object.keys(files);

  const handleCopy = () => {
    navigator.clipboard.writeText(files[activeFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadPortfolioZip(selectedTemplate, resume);
    } catch (err) {
      alert('Failed to create ZIP download.');
    } finally {
      setDownloading(false);
    }
  };

  const getLanguage = (filepath) => {
    if (filepath.endsWith('.jsx') || filepath.endsWith('.js')) return 'javascript';
    if (filepath.endsWith('.css')) return 'css';
    if (filepath.endsWith('.html')) return 'html';
    if (filepath.endsWith('.json')) return 'json';
    return 'javascript';
  };

  return (
    <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-6 flex flex-col gap-5 relative z-10 select-none">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8E8EC]">
        <div>
          <h2 className="text-[20px] font-semibold text-[#131316] tracking-[-0.01em]">Export your portfolio</h2>
          <p className="text-[13px] text-[#5E5F6E] mt-0.5">
            Download the complete React + Tailwind source code as a ZIP package.
          </p>
        </div>
        <Button
          variant="primary"
          onClick={handleDownload}
          disabled={downloading}
          icon={<Download size={14} className={downloading ? 'animate-bounce' : ''} />}
          iconPosition="left"
          className="px-5 py-2.5 font-semibold"
        >
          {downloading ? 'Creating ZIP...' : 'Download ZIP'}
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-5">

        {/* File explorer */}
        <div className="md:col-span-1 flex flex-col gap-3">
          <span className="text-[12px] font-medium text-[#8E8EA0] pl-1">Files</span>

          <div className="flex md:flex-col overflow-x-auto gap-0.5 pb-2 md:pb-0">
            {fileKeys.map(filepath => {
              const isActive = filepath === activeFile;
              const basename = filepath.split('/').pop();

              return (
                <button
                  key={filepath}
                  onClick={() => setActiveFile(filepath)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium cursor-pointer transition-all md:w-full text-left whitespace-nowrap ${
                    isActive
                      ? 'bg-[#F0ECFF] text-[#6C47FF]'
                      : 'bg-transparent text-[#5E5F6E] hover:text-[#131316] hover:bg-[#F7F7F8]'
                  }`}
                >
                  <FileCode size={13} className={isActive ? 'text-[#6C47FF]' : 'text-[#B5B5BD]'} />
                  <span>{basename}</span>
                </button>
              );
            })}
          </div>

          {/* Quick start guide */}
          <GlassCard hoverEffect={false} className="p-4 mt-2 hidden md:flex flex-col gap-3">
            <h4 className="text-[12px] font-semibold text-[#131316] flex items-center gap-1.5">
              <Info size={12} className="text-[#6C47FF]" />
              Quick start
            </h4>
            <ol className="text-[12px] text-[#5E5F6E] leading-relaxed list-decimal pl-4 flex flex-col gap-2">
              <li>Unzip the downloaded file</li>
              <li>Open terminal in that folder</li>
              <li>Run <code className="bg-[#F7F7F8] border border-[#E8E8EC] px-1.5 py-0.5 rounded text-[#6C47FF] font-mono text-[11px]">npm install</code></li>
              <li>Run <code className="bg-[#F7F7F8] border border-[#E8E8EC] px-1.5 py-0.5 rounded text-[#6C47FF] font-mono text-[11px]">npm run dev</code></li>
            </ol>
          </GlassCard>
        </div>

        {/* Code viewer */}
        <div className="md:col-span-3 flex flex-col gap-2">
          <div className="flex justify-between items-center px-1">
            <span className="text-[12px] font-mono text-[#8E8EA0]">{activeFile}</span>
            <button
              onClick={handleCopy}
              className="text-[12px] text-[#6C47FF] hover:text-[#5A38DB] font-medium flex items-center gap-1.5 cursor-pointer bg-[#F0ECFF] hover:bg-[#E0D8FF] px-2.5 py-1.5 rounded-md transition-all"
            >
              {copied ? <Check size={12} strokeWidth={3} className="text-[#17B169]" /> : <Copy size={12} />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

          <div className="border border-[#E8E8EC] rounded-xl overflow-hidden text-[13px] max-h-[50vh] md:max-h-[58vh] overflow-y-auto shadow-[var(--shadow-sm)]">
            <SyntaxHighlighter
              language={getLanguage(activeFile)}
              style={oneLight}
              customStyle={{
                margin: 0,
                padding: '1.25rem',
                background: '#FFFFFF',
                fontSize: '12px',
                lineHeight: '1.7'
              }}
            >
              {files[activeFile]}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-between border-t border-[#E8E8EC] pt-5 mt-2">
        <Button variant="secondary" onClick={() => dispatch(prevStep())} icon={<ArrowLeft size={14} />} iconPosition="left">
          Back
        </Button>
        <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#17B169]">
          <CheckCircle size={14} />
          <span>Ready to download</span>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;
