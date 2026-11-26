import { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { setResumeData } from '../store/resumeSlice';
import { nextStep } from '../store/uiSlice';
import Button from '../components/UI/Button';
import { extractTextFromPdf } from '../utils/pdfParser';
import { parseResumeText } from '../utils/resumeParser';
import { LockKeyhole, Upload, FileText, Loader2, AlertCircle, CheckCircle2, ArrowRight, AlertTriangle } from 'lucide-react';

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
    <div className="intake-page">
      <header className="intake-heading">
        <h2 className="page-title">Upload your resume</h2>
        <p>Start with your PDF. You can edit the extracted details in the next step.</p>
      </header>
      <div className="intake-layout">
      <section className="intake-file" aria-label="Resume upload">
        {isProcessing ? (
          /* Progress state */
          <div className="w-full bg-[#F2EEE7] rounded-lg p-5 flex flex-col gap-3 border border-[#D9D1C7]">
            <div className="flex items-center justify-between pb-2 mb-1 border-b border-[#D9D1C7]">
              <span className="text-[12px] font-medium text-[#524A42]">Processing</span>
              <Loader2 className="animate-spin text-[#322C26]" size={16} />
            </div>

            <div className="flex flex-col gap-2.5">
              {logProgress.map((log, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-[13px]">
                  {log.status === 'running' ? (
                    <div className="w-4 h-4 rounded-full border-2 border-[#322C26] border-t-transparent animate-spin flex-shrink-0" />
                  ) : (
                    <CheckCircle2 size={16} className="text-[#217047] flex-shrink-0" />
                  )}
                  <span className={log.status === 'running' ? 'text-[#292620] font-medium' : 'text-[#685F55]'}>
                    {log.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Drop zone */
          <>
            <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileChange} hidden />
            <button type="button" className="intake-drop" data-dragging={isDragActive}
              onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}
              onClick={() => fileInputRef.current.click()}>
              <FileText size={36} />
              <strong>{isDragActive ? 'Release to upload' : 'Drop your PDF here'}</strong>
              <span className="intake-browse"><Upload size={16} /> Browse files</span>
            </button>
          </>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-start gap-2.5 p-3.5 bg-[#FEF2F2] border border-[#FECACA] text-[13px] text-[#B33137] rounded-lg">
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
              icon={<ArrowRight size={16} />}
              iconPosition="right"
              className="self-end text-[12px] px-3 py-1.5"
            >
              Continue anyway
            </Button>
          </div>
        )}

        <p className="intake-privacy"><LockKeyhole size={16} /> Your PDF stays in this browser</p>
      </section>
      <aside className="intake-specs">
        <div className="intake-art" aria-hidden="true" />
        <h3>File requirements</h3>
        <dl><div><dt>Format</dt><dd>PDF</dd></div>
          <div><dt>Maximum size</dt><dd>10 MB</dd></div>
          <div><dt>Contents</dt><dd>Selectable text</dd></div>
        </dl>
      </aside>
      </div>
    </div>
  );
};

export default UploadPage;
