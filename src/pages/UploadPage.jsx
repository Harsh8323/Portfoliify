import { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { setResumeData } from '../store/resumeSlice';
import { nextStep } from '../store/uiSlice';
import GlassCard from '../components/UI/GlassCard';
import Button from '../components/UI/Button';
import { extractTextFromPdf } from '../utils/pdfParser';
import { parseResumeText } from '../utils/resumeParser';
import { Upload, FileText, Loader2, AlertCircle, CheckCircle2, ArrowRight, AlertTriangle } from 'lucide-react';

const PARSING_STEPS = [
  "Reading PDF document...",
  "Extracting text content...",
  "Identifying contact information...",
  "Parsing work experience...",
  "Categorizing skills...",
  "Structuring education data...",
  "Building portfolio data...",
];

/**
 * Upload page — clean centered card with drag-and-drop zone.
 */
const UploadPage = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const [isDragActive, setIsDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [logProgress, setLogProgress] = useState([]);
  const [error, setError] = useState(null);
  const [warnings, setWarnings] = useState([]);

  const runParsingAnimation = (onComplete) => {
    let stepIdx = 0;
    setLogProgress([{ text: PARSING_STEPS[0], status: 'running' }]);

    const interval = setInterval(() => {
      setLogProgress(prev => {
        const next = [...prev];
        next[next.length - 1].status = 'done';
        stepIdx++;
        if (stepIdx < PARSING_STEPS.length) {
          next.push({ text: PARSING_STEPS[stepIdx], status: 'running' });
        }
        return next;
      });

      if (stepIdx >= PARSING_STEPS.length) {
        clearInterval(interval);
        setTimeout(() => onComplete(), 400);
      }
    }, 350);

    return interval;
  };

  const processFile = async (file) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setWarnings([]);
    setLogProgress([]);

    try {
      const reader = new FileReader();

      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target.result;
          const rawText = await extractTextFromPdf(arrayBuffer);
          console.log("[1. UploadPage] Raw Extracted Text Length:", rawText?.length);
          console.log("[1. UploadPage] Raw Extracted Text First 500 chars:", rawText?.substring(0, 500));

          if (!rawText.trim()) {
            throw new Error('No readable text found. Make sure the PDF isn\'t a scanned image.');
          }

          const parsedResume = parseResumeText(rawText);
          console.log("[3. UploadPage] parseResumeText returned. projects:", parsedResume.projects?.length, JSON.stringify(parsedResume.projects));
          const parseWarnings = parsedResume._meta?.warnings || [];

          runParsingAnimation(() => {
            const cleanData = { ...parsedResume };
            delete cleanData._meta;
            console.log("[2. UploadPage] cleanData before dispatch. projects:", cleanData.projects?.length);
            dispatch(setResumeData(cleanData));
            setWarnings(parseWarnings);
            setIsProcessing(false);
            if (parseWarnings.length === 0) {
              dispatch(nextStep());
            }
          });
        } catch (err) {
          console.error(err);
          setError(err.message || 'Failed to parse the PDF. Please try again.');
          setIsProcessing(false);
        }
      };

      reader.onerror = () => {
        setError('Failed to read file. Please try another.');
        setIsProcessing(false);
      };

      reader.readAsArrayBuffer(file);
    } catch (err) {
      console.error(err);
      setError('An unexpected error occurred.');
      setIsProcessing(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex-1 flex justify-center items-center py-12 md:py-24 px-6 relative z-10">
      <GlassCard className="w-full max-w-md p-8 flex flex-col gap-6" hoverEffect={false}>

        {/* Header */}
        <div>
          <h2 className="text-[20px] font-semibold text-[#131316] tracking-[-0.01em]">Upload your resume</h2>
          <p className="text-[13px] text-[#5E5F6E] mt-1 leading-relaxed">
            Provide a PDF resume. Everything is processed locally in your browser.
          </p>
        </div>

        {isProcessing ? (
          /* Progress state */
          <div className="w-full bg-[#F7F7F8] rounded-lg p-5 flex flex-col gap-3 border border-[#E8E8EC]">
            <div className="flex items-center justify-between pb-2 mb-1 border-b border-[#E8E8EC]">
              <span className="text-[12px] font-medium text-[#5E5F6E]">Processing</span>
              <Loader2 className="animate-spin text-[#6C47FF]" size={14} />
            </div>

            <div className="flex flex-col gap-2.5">
              {logProgress.map((log, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-[13px]">
                  {log.status === 'running' ? (
                    <div className="w-4 h-4 rounded-full border-2 border-[#6C47FF] border-t-transparent animate-spin flex-shrink-0" />
                  ) : (
                    <CheckCircle2 size={16} className="text-[#17B169] flex-shrink-0" />
                  )}
                  <span className={log.status === 'running' ? 'text-[#131316] font-medium' : 'text-[#8E8EA0]'}>
                    {log.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Drop zone */
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => !isProcessing && fileInputRef.current.click()}
            className={`w-full min-h-[180px] border-2 border-dashed rounded-xl flex flex-col justify-center items-center gap-4 cursor-pointer py-10 px-4 transition-all duration-200 ${
              isDragActive
                ? 'border-[#6C47FF] bg-[#F0ECFF]'
                : 'border-[#D9D9E0] bg-[#F7F7F8] hover:bg-[#F0F0F2] hover:border-[#B5B5BD]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
              isDragActive ? 'bg-[#6C47FF] text-white' : 'bg-white border border-[#E8E8EC] text-[#8E8EA0] shadow-[var(--shadow-xs)]'
            }`}>
              {isDragActive ? <FileText size={20} /> : <Upload size={20} />}
            </div>

            <div className="text-center flex flex-col gap-1">
              <span className="text-[14px] font-medium text-[#131316]">
                {isDragActive ? 'Drop to upload' : 'Drop your PDF here'}
              </span>
              <span className="text-[12px] text-[#8E8EA0]">
                or click to browse · PDF up to 10MB
              </span>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-start gap-2.5 p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#EF4444] rounded-lg">
            <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <span className="font-semibold block mb-0.5">Upload failed</span>
              {error}
            </div>
          </div>
        )}

        {/* Warnings */}
        {warnings.length > 0 && (
          <div className="flex flex-col gap-3 p-3.5 bg-[#FFFBEB] border border-[#FDE68A] text-[13px] text-[#92400E] rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <span className="font-semibold block mb-0.5">Low confidence</span>
                {warnings.map((w, i) => <p key={i}>{w}</p>)}
              </div>
            </div>
            <Button
              variant="secondary"
              onClick={() => { setWarnings([]); dispatch(nextStep()); }}
              icon={<ArrowRight size={14} />}
              iconPosition="right"
              className="self-end text-[12px] px-3 py-1.5"
            >
              Continue anyway
            </Button>
          </div>
        )}

        {/* Privacy note */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#B5B5BD] font-medium">
          <span>🔒</span>
          <span>Processed entirely in your browser</span>
        </div>

      </GlassCard>
    </div>
  );
};

export default UploadPage;
